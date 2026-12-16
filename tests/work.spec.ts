import { expect, test, type Page } from '@playwright/test'
import { schedule } from '../src/games/work/game'

test('каждая четвёрка содержит два подарка и задействует все полки', () => {
  const drops = schedule('normal')
  expect(drops).toHaveLength(28)
  expect(new Set(drops.filter(d => d.gift).map(d => d.variant))).toEqual(new Set(['red', 'green', 'purple']))
  for (let i = 0; i < drops.length; i += 4) {
    const group = drops.slice(i, i + 4)
    expect(group.map(d => d.lane).sort()).toEqual([0, 1, 2, 3])
    expect(group.filter(d => !d.gift).map(d => d.variant).sort()).toEqual(['confluence', 'jira'])
  }
})

async function enter(page: Page, role: string) {
  await page.clock.install()
  await page.goto(`?password=test-${role}&day=11#game-11`)
  await page.getByText('К календарю').click()
  const legend = page.getByRole('dialog').locator('dl')
  await expect(legend.getByRole('img')).toHaveCount(5)
  await page.getByText('Понятно').click()
  await page.clock.pauseAt(new Date(Date.now() + 3000))
  await page.getByText('Начать игру').click()
}

test('Лиза ловит подарки, задачи падают, пауза сохраняет попытку', async ({ page }) => {
  await enter(page, 'user')
  await page.clock.runFor(1700)
  let score = 0
  for (let i = 0; i < 28; i++) {
    const item = page.locator('img[data-task]').first()
    const box = (await item.boundingBox())!
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2)
    const gift = await item.getAttribute('data-task') === 'false'
    if (gift) score++
    await page.clock.runFor(400)
    await expect(page.getByLabel('Задачи')).toHaveText('0 / 7')
    await expect(page.getByLabel('Подарки')).toHaveText(`${score} / 7`)
    if (gift && score === 6) {
      expect(await page.evaluate(() => localStorage.getItem('advent-preview-day-11'))).toBeNull()
    }
    if (gift && score === 7) {
      await page.keyboard.press('Escape')
      await page.clock.runFor(31000)
      await expect(page.getByText('Открыть открытку')).toBeEnabled()
      await page.getByText('Продолжить').click()
    }
    await page.clock.runFor(600)
    await expect(page.getByText(/^(Блин|Ой|Упс|Ай|Эх|Ой-ой)!$/)).toHaveCount(gift ? 0 : 1)
  }
  await page.clock.runFor(400)
  await expect(page.getByText('Ты победила!')).toBeVisible()
  expect(await page.evaluate(() => localStorage.getItem('advent-record-work'))).toBe('14')
  await page.getByText('Открыть открытку').click()
  await expect(page.getByAltText('Улыбающаяся Лиза держит четыре подарка')).toBeVisible()
})

test('лёгкий режим без нажатий заканчивается без победы', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 })
  await enter(page, 'admin')
  await expect(page.getByLabel('Подарки')).toHaveText('0 / 1')
  await page.clock.runFor(2250)
  await expect(page.getByText(/^(Блин|Ой|Упс|Ай|Эх|Ой-ой)!$/)).toBeVisible()
  await page.clock.runFor(2850)
  await expect(page.getByText('Игра окончена')).toBeVisible()
  expect(await page.evaluate(() => localStorage.getItem('advent-preview-day-11'))).toBeNull()
})
