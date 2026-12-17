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
  await page.goto(`?password=test-${role}&day=2#game-2`)
  await page.getByText('К календарю').click()
  const legend = page.getByRole('dialog').locator('dl')
  await expect(legend.getByRole('img')).toHaveCount(5)
  await page.getByText('Понятно').click()
  await page.clock.pauseAt(new Date(Date.now() + 3000))
  await page.getByText('Начать игру').click()
}

test('две задачи останавливают часы, следующие отскакивают, победа зависит от подарков', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await enter(page, 'user')
  await expect(page.getByText('40 с', { exact: true })).toBeVisible()
  let score = 0
  let tasks = 0
  let elapsed = 0
  for (let i = 0; i < 28; i++) {
    const due = Math.round((2000 + i * 1000) * 4 / 3)
    await page.clock.runFor(due - 300 - elapsed)
    const item = page.locator('img[data-task]').first()
    const box = (await item.boundingBox())!
    const gift = await item.getAttribute('data-task') === 'false'
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2)
    if (gift) score++
    else tasks++
    await page.clock.runFor(450)
    elapsed = due + 150
    await expect(page.getByLabel('Задачи')).toHaveText(`${Math.min(2, tasks)} / 7`)
    await expect(page.getByLabel('Подарки')).toHaveText(`${score} / 7`)
    if (!gift && tasks === 2) {
      const dialog = page.getByRole('dialog', { name: 'Лиза, ты чего?' })
      await expect(dialog).toBeVisible()
      const clock = page.getByText('Время').locator('+ dd')
      const frozen = await clock.textContent()
      await page.clock.runFor(41000)
      await expect(clock).toHaveText(frozen!)
      await dialog.getByText('Ловить подарки').click()
      elapsed = due
      await page.keyboard.press('Escape')
      await page.getByText('Правила').click()
      await expect(page.getByRole('dialog')).toContainText('Задачи подождут до января')
      await page.getByText('Понятно').click()
      await page.getByText('Продолжить').click()
    }
    if (!gift && tasks === 3) {
      await expect(page.getByText('На январь!')).toBeVisible()
    }
    if (gift && score === 6) {
      expect(await page.evaluate(() => localStorage.getItem('advent-preview-day-2'))).toBeNull()
    }
    if (gift && score === 7) {
      await page.keyboard.press('Escape')
      await page.clock.runFor(41000)
      await expect(page.getByText('Открыть открытку')).toBeEnabled()
      await page.getByText('Продолжить').click()
    }
  }
  await page.clock.runFor(39900 - elapsed)
  await expect(page.getByText('1 с', { exact: true })).toBeVisible()
  await page.clock.runFor(200)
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
  expect(await page.evaluate(() => localStorage.getItem('advent-preview-day-2'))).toBeNull()
})

test('семь подарков открывают открытку даже без единой задачи', async ({ page }) => {
  // With the original shuffle order both gifts use the top shelves.
  await page.addInitScript(() => { Math.random = () => 0.9999 })
  await enter(page, 'user')
  await page.getByRole('button', { name: 'Слева сверху' }).click()
  await page.clock.runFor(35000)
  await expect(page.getByLabel('Подарки')).toHaveText('7 / 7')
  await expect(page.getByLabel('Задачи').locator('s')).toHaveText('0 / 7')
  await expect(page.getByText('Ловить подарки')).toHaveCount(0)
  await page.keyboard.press('Escape')
  await expect(page.getByText('Открыть открытку')).toBeEnabled()
})

test('в лёгком режиме хватает одной задачи для перерыва, повтор сбрасывает цель', async ({ page }) => {
  await page.addInitScript(() => { Math.random = () => 0.9999 })
  await enter(page, 'admin')
  await page.getByRole('button', { name: 'Слева снизу' }).click()
  await page.clock.runFor(3500)
  await expect(page.getByLabel('Задачи').locator('s')).toHaveText('1 / 1')
  await page.getByText('Ловить подарки').click()
  await page.clock.runFor(1700)
  await expect(page.getByText('Игра окончена')).toBeVisible()
  await page.getByText('Сыграть ещё').click()
  await expect(page.getByLabel('Задачи')).toHaveText('0 / 1')
  await expect(page.getByLabel('Задачи').locator('s')).toHaveCount(0)
})
