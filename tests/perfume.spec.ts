import { expect, test, type Page } from '@playwright/test'
import { perfumes } from '../src/games/perfume/game'

async function round(page: Page, count: number, correct: number) {
  const seen = new Set<string>()
  const quote = page.locator('blockquote')
  const options = page.getByRole('group', { name: 'Варианты ответа' }).getByRole('button')
  await expect(quote).toHaveCSS('font-style', 'italic')
  for (let i = 0; i < count; i++) {
    await expect(page.getByLabel('Вопрос', { exact: true })).toHaveText(`${i + 1} из ${count}`)
    const text = await quote.innerText()
    const perfume = perfumes.find(item => text === `«${item.review}»`)!
    if (count === 2) expect(perfume).toBe(perfumes[i])
    seen.add(text)
    const names = await options.locator('strong').allTextContents()
    expect(new Set(names).size).toBe(4)
    expect(names).toContain(perfume.name)
    await expect.poll(() => options.locator('img').evaluateAll(images =>
      images.filter(image => (image as HTMLImageElement).naturalWidth > 0).length)).toBe(4)
    await expect(options.last()).toBeInViewport({ ratio: 1 })
    if (i === 1) {
      await page.keyboard.press('Escape')
      await expect(options.first()).toBeDisabled()
      await page.getByText('Продолжить').click()
      await expect(options.locator('strong')).toHaveText(names)
      await expect(quote).toHaveText(text)
    }
    const index = names.indexOf(perfume.name)
    await options.nth(i < correct ? index : (index + 1) % 4).click()
  }
  expect(seen.size).toBe(count)
  await expect(page.getByText(`Верных ответов — ${correct} из ${count}`)).toBeVisible()
}

test('Рахат лукум — шести ответов мало, семь открывают открытку', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 })
  await page.goto('?password=test-user&day=9#day-9')
  await page.getByText('К календарю').click()
  await expect(page.getByRole('dialog').locator('img').first()).toHaveAttribute('src', /perfume\/assets\/preview.jpg/)
  await page.getByRole('button', { name: 'Играть', exact: true }).click()
  await page.getByRole('button', { name: 'Понятно' }).click()
  await page.getByText('Начать игру').click()
  await round(page, 10, 6)
  await expect(page.getByRole('heading', { name: 'Игра окончена' })).toBeVisible()
  const postcard = page.getByRole('button', { name: 'Открыть открытку' })
  await expect(postcard).toBeDisabled()
  await page.getByText('Сыграть ещё').click()
  await round(page, 10, 7)
  await expect(page.getByRole('heading', { name: 'Ты победила!' })).toBeVisible()
  await postcard.click()
  await expect(page.getByRole('dialog').locator('figure img')).toHaveAttribute('src', /perfume\/assets\/postcard.jpg/)
  expect(await page.evaluate(() => localStorage.getItem('advent-record-perfume'))).toBe('7')
})

test('Рахат лукум — два постоянных вопроса и отдельный рекорд', async ({ page }) => {
  await page.goto('?password=test-admin#game-9')
  await page.getByText('К календарю').click()
  await page.getByRole('button', { name: 'Понятно' }).click()
  await page.getByText('Начать игру').click()
  await round(page, 2, 1)
  await expect(page.getByRole('heading', { name: 'Ты победила!' })).toBeVisible()
  await page.getByText('Сыграть ещё').click()
  await round(page, 2, 0)
  await expect(page.getByRole('heading', { name: 'Игра окончена' })).toBeVisible()
  expect(await page.evaluate(() => localStorage.getItem('advent-record-perfume-admin'))).toBe('1')
  expect(await page.evaluate(() => localStorage.getItem('advent-record-perfume'))).toBeNull()
})
