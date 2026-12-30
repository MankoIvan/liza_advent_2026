import { expect, test } from '@playwright/test'

test('фильм доступен Лизе с открытки 31 декабря только после победы', async ({ page }) => {
  await page.goto('?password=test-user&day=15#postcard-15')
  await page.getByText('К календарю').click()
  const play = page.getByRole('button', { name: 'Смотреть финал' })
  await expect(page.getByRole('button', { name: 'Открыть открытку' })).toBeDisabled()
  await expect(play).toHaveCount(0)
  await page.evaluate(() => localStorage.setItem('advent-preview-day-15', 'won'))
  await page.goto('?day=14#postcard-15')
  await expect(page.getByRole('button', { name: 'Список дней' })).toBeVisible()
  await expect(play).toHaveCount(0)
  await page.goto('?day=15#postcard-15')
  await expect(play).toBeInViewport()
})

test('финал загружается по нажатию и возвращает к открытой подсказке', async ({ page }) => {
  let downloads = 0
  page.on('request', (request) => {
    if (request.url().endsWith('/outro/star.mp4')) downloads++
  })
  await page.goto('?password=test-admin#postcard-15')
  await page.getByText('К календарю').click()
  await page.getByRole('button', { name: 'Показать подсказку к подарку' }).click()
  const play = page.getByRole('button', { name: 'Смотреть финал' })
  await expect(play).toBeInViewport({ ratio: 1 })
  expect(downloads).toBe(0)
  await play.click()
  const video = page.locator('video')
  await expect.poll(() => video.evaluate((v) => v.currentTime)).toBeGreaterThan(0)
  expect(await video.evaluate((v) => [v.videoWidth, v.videoHeight, v.duration, v.muted])).toEqual([
    1080,
    1920,
    32,
    false,
  ])
  await expect(video).toBeInViewport({ ratio: 1 })
  await video.evaluate((v) => {
    v.currentTime = 29.4
  })
  await expect.poll(() => video.evaluate((v) => v.currentTime)).toBeGreaterThan(29.5)
  await page.setViewportSize({ width: 844, height: 390 })
  await expect(video).toBeInViewport({ ratio: 1 })
  await page.keyboard.press('Escape')
  await expect(video).toBeHidden()
  await expect.poll(() => video.evaluate((v) => v.paused)).toBe(true)
  await expect(page.locator('[data-tour="revealed"]')).toBeVisible()
  await play.click()
  await expect.poll(() => video.evaluate((v) => v.paused)).toBe(false)
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { value: true, configurable: true })
    document.dispatchEvent(new Event('visibilitychange'))
    Reflect.deleteProperty(document, 'hidden')
    document.dispatchEvent(new Event('visibilitychange'))
  })
  await expect.poll(() => video.evaluate((v) => v.paused)).toBe(true)
  await page.getByRole('button', { name: 'К открытке', exact: true }).click()
  await expect(video).toBeHidden()
  expect(await page.evaluate(() => localStorage.getItem('advent-preview-day-15'))).toBeNull()
})
