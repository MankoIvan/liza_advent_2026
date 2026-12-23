import { expect, test, type Page } from '@playwright/test'
import { days } from '../src/calendar/days'

const cities = ['Москва', 'Санкт-Петербург', 'Липецк', 'Оренбург', 'Токио', 'Шанхай',
  'Стамбул', 'Дубай', 'Нижний Новгород', 'Деревня Скрытого Листа']

async function round(page: Page, count: number, missFirst = false) {
  const seen = new Set<string>()
  const answers = page.getByRole('group', { name: 'Варианты ответа' }).getByRole('button')
  const image = page.locator('main img')
  for (let i = 1; i <= count; i++) {
    await expect(page.getByLabel('Вопрос', { exact: true })).toHaveText(`${i} из ${count}`)
    await expect(page.getByText(/Верных ответов/)).toHaveCount(0)
    await expect.poll(() => image.evaluate(img => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0)
    const id = (await image.getAttribute('src'))!.match(/(\d+)\.jpg/)![1]
    const city = cities[Number(id) - 1]
    const options = await answers.allTextContents()
    expect(new Set(options).size).toBe(4)
    expect(options).toContain(city)
    seen.add(city)
    if (city === 'Деревня Скрытого Листа') {
      await expect(answers.last()).toBeInViewport({ ratio: 1 })
      expect(await answers.evaluateAll(buttons => buttons.every(b => b.scrollWidth <= b.clientWidth))).toBe(true)
    }
    if (missFirst && i === 2) {
      await page.keyboard.press('Escape')
      await expect(answers.first()).toBeDisabled()
      await page.getByRole('button', { name: 'Продолжить' }).click()
      await expect(answers).toHaveText(options)
      await expect(image).toHaveAttribute('src', new RegExp(id + '.jpg'))
    }
    await answers.nth(missFirst && i === 1 ? options.findIndex(o => o !== city) : options.indexOf(city)).click()
  }
  expect(seen.size).toBe(count)
}

test('Где я..? — ошибка не прерывает игру, повторная попытка открывает открытку', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 })
  await page.goto('?password=test-user&day=8#day-8')
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  await button('К календарю').click()
  await expect(page.getByRole('dialog').locator('img').first()).toHaveAttribute('src', /cities\/assets\/preview.jpg/)
  await button('Играть').click()
  await page.getByRole('button', { name: 'Понятно' }).click()
  await expect(button('Открыть открытку')).toBeDisabled()
  await button('Начать игру').click()
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await round(page, 10, true)
  await expect(page.getByRole('heading', { name: 'Игра окончена' })).toBeVisible()
  await expect(page.locator('.plane')).toHaveCount(0)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(page.getByText('Верных ответов — 9 из 10')).toBeVisible()
  await expect(button('Открыть открытку')).toBeDisabled()
  await button('Сыграть ещё').click()
  await round(page, 10)
  await expect(page.getByRole('heading', { name: 'Ты победила!' })).toBeVisible()
  await expect(page.locator('.plane')).toBeHidden()
  await expect(page.getByText('Верных ответов — 10 из 10')).toBeVisible()
  await button('Открыть открытку').click()
  await expect(page.getByRole('dialog').locator('figure img')).toHaveAttribute('src', /cities\/assets\/postcard.jpg/)
  const map = page.getByRole('link', { name: 'Открыть в Яндекс Картах' })
  await expect(map).toHaveCount(0)
  await button('Показать подсказку к подарку').click()
  await expect(page.getByText(/ещё одна географическая задачка/)).toBeVisible()
  await expect(map).toHaveAttribute('href', days[8].postcard.mapUrl)
  await expect(map).toBeInViewport({ ratio: 1 })
  await button('К игре').click()
  await expect(button('Сыграть ещё')).toBeVisible()
  expect(await page.evaluate(() => localStorage.getItem('advent-record-cities'))).toBe('10')
})

test('Где я..? — администратор отвечает на один вопрос', async ({ page }) => {
  await page.goto('?password=test-admin#game-8')
  await page.getByRole('button', { name: 'К календарю' }).click()
  await page.getByRole('button', { name: 'Понятно' }).click()
  await expect(page.getByRole('button', { name: 'Открыть открытку' })).toBeEnabled()
  await page.getByRole('button', { name: 'Начать игру' }).click()
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await round(page, 1)
  await expect(page.locator('.plane')).toBeVisible()
  const replay = page.getByRole('button', { name: 'Сыграть ещё' })
  await expect(replay).toBeHidden()
  await expect(replay).toBeVisible()
  await expect(page.getByText('Верных ответов — 1 из 1')).toBeVisible()
  expect(await page.evaluate(() => localStorage.getItem('advent-preview-day-8'))).toBe('won')
})

test('рекорд без localStorage сохраняется при повторном входе в игру', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(window, 'localStorage', {
    get() { throw new Error('Storage unavailable') },
  }))
  await page.goto('?password=test-admin#game-8')
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  await button('К календарю').click()
  await page.getByRole('button', { name: 'Понятно' }).click()
  await button('Начать игру').click()
  await round(page, 1)
  await expect(page.getByText('Рекорд', { exact: true }).locator('+ dd')).toHaveText('1')
  await button('В гостиную').click()
  await page.evaluate(() => { location.hash = 'game-8' })
  await expect(button('Начать игру')).toBeVisible()
  await expect(page.getByText('Рекорд', { exact: true }).locator('+ dd')).toHaveText('1')
})
