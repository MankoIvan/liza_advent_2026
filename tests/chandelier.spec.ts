import { expect, test } from '@playwright/test'
import { generate, lamp, powered, rotate } from '../src/games/chandelier/game'

function winningTurn(board: number[]) {
  return board.findIndex((mask, i) => i > 0 && i < lamp && powered(board.with(i, rotate(mask))).has(lamp))
}

test('обе сложности решаемы, только лёгкая проходится за одно нажатие', () => {
  for (const mode of ['easy', 'normal'] as const) {
    for (let attempt = 0; attempt < 100; attempt++) {
      const { board, solution } = generate(mode)
      expect(board).toHaveLength(36)
      expect(powered(board).has(lamp)).toBe(false)
      expect(winningTurn(board) >= 0).toBe(mode === 'easy')
      const solved = board.map((mask, index) => {
        for (let i = 0; i < 4 && solution[index] && mask !== solution[index]; i++) mask = rotate(mask)
        return mask
      })
      expect(powered(solved).has(lamp)).toBe(true)
    }
  }
})

test('люстра загорается за один ход, пауза не входит в рекорд', async ({ page }) => {
  await page.clock.install()
  await page.goto('?password=test-admin&day=11#game-11')
  await page.getByText('К календарю').click()
  await page.getByRole('button', { name: 'Понятно' }).click()
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  await expect(page.getByRole('checkbox')).toBeChecked()
  await button('Начать игру').click()
  const tiles = page.locator('[data-mask]')
  await expect(tiles).toHaveCount(36)
  const board = await tiles.evaluateAll(nodes => nodes.map(node => Number(node.getAttribute('data-mask'))))
  await page.clock.fastForward(1200)
  await page.keyboard.press('Escape')
  const timer = page.getByLabel('Время', { exact: true })
  await expect(page.locator('header dt')).toHaveText(['Рекорд', 'Время'])
  await expect(timer).toHaveText(/^\d+:\d{2}$/)
  const before = await timer.innerText()
  await page.clock.fastForward(30000)
  await expect(timer).toHaveText(before)
  await button('Продолжить').click()
  await tiles.nth(winningTurn(board)).click()
  await expect(page.getByLabel(/^Люстра горит/)).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Ты победила!' })).toBeVisible()
  const record = await page.evaluate(() => localStorage.getItem('advent-record-chandelier-admin'))
  expect(Number(record)).toBeGreaterThanOrEqual(12)
  expect(Number(record)).toBeLessThan(300)
  expect(await page.evaluate(() => localStorage.getItem('advent-record-chandelier'))).toBeNull()
  await button('Открыть открытку').click()
  await expect(page.getByAltText(/Лиза любуется зажжённой люстрой/)).toBeVisible()
  await button('К игре').click()
  await button('Сыграть ещё').click()
  await expect(page.getByLabel(/^Люстра погашена/)).toBeVisible()
})

test('Лиза соединяет цепь в обычном режиме и получает открытку', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 })
  // Первый доступный сосед ведёт вдоль верхнего ряда и правого края.
  await page.addInitScript(() => { Math.random = () => 0 })
  await page.goto('?password=test-user&day=11#game-11')
  await page.getByText('К календарю').click()
  await page.getByRole('button', { name: 'Понятно' }).click()
  await expect(page.getByRole('checkbox')).toHaveCount(0)
  await expect(page.getByText('Открыть открытку')).toBeDisabled()
  await page.getByText('Начать игру').click()
  const tiles = page.locator('[data-mask]')
  await expect(tiles.last()).toBeInViewport({ ratio: 1 })
  await tiles.nth(1).click()
  await expect(page.getByLabel(/^Люстра погашена/)).toBeVisible()
  await tiles.nth(29).click()
  await expect(page.getByLabel(/^Люстра горит/)).toBeVisible()
  await expect(page.getByText('Открыть открытку')).toBeEnabled()
  expect(await page.evaluate(() => localStorage.getItem('advent-preview-day-11'))).toBe('won')
  expect(await page.evaluate(() => localStorage.getItem('advent-record-chandelier'))).not.toBeNull()
})
