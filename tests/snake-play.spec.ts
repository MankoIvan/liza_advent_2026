import { test, expect } from '@playwright/test'
import type { Page } from '@playwright/test'

async function openGame(page: Page, role: 'user' | 'admin' = 'user', replay = false) {
  await page.goto(`?password=test-${role}&day=1#game-1`)
  await page.getByRole('button', { name: 'К календарю' }).click()
  if (!replay) await page.getByRole('button', { name: 'Понятно' }).click()
  const board = page.getByLabel('Игровое поле')
  await expect(board.getByRole('button', { name: 'Начать игру' })).toBeVisible()
  await page.clock.install()
  await page.clock.pauseAt(new Date(Date.now() + 2000))
  await board.getByRole('button', { name: 'Начать игру' }).dispatchEvent('click')
  return board
}

test('движение между клетками, пауза и возврат из открытки в ту же попытку', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  const board = await openGame(page, 'admin')
  await expect(page.getByLabel('Очки')).toHaveText('0 / 10')
  const head = board.getByRole('img', { name: 'Голова змейки' })
  const x = async () => (await head.boundingBox())!.x
  await expect(page.getByRole('button', { name: 'Открыть открытку' })).toHaveCount(0)
  const startX = await x()
  await page.clock.runFor(128)
  const middleX = await x()
  expect(middleX).toBeGreaterThan(startX)
  expect(middleX - startX).toBeLessThan((await board.boundingBox())!.width / 12)
  await page.clock.runFor(800)
  await expect(board.getByText('+10', { exact: true })).toBeVisible()
  await expect(page.getByLabel('Очки')).toHaveText('✓ 10')
  await expect(board.getByText('Открытка твоя!')).toBeVisible()
  await page.getByRole('button', { name: 'Пауза' }).dispatchEvent('click')
  const pausedX = await x()
  const remaining = await board.getByRole('timer').getAttribute('aria-label')
  await board.getByRole('button', { name: 'Открыть открытку' }).dispatchEvent('click')
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.clock.runFor(6000)
  await page.getByRole('button', { name: 'К игре' }).dispatchEvent('click')
  await expect(board.getByRole('button', { name: 'Продолжить' })).toBeVisible()
  expect(await x()).toBe(pausedX)
  await expect(page.getByLabel('Очки')).toContainText('10')
  await expect(board.getByRole('timer')).toHaveAttribute('aria-label', remaining!)
  await board.getByRole('button', { name: 'Продолжить' }).dispatchEvent('click')
  await page.clock.runFor(80)
  expect(await x()).toBeGreaterThan(pausedX)
})

test('свайп с изгибом до отпускания пальца и автоматическая пауза', async ({ page }) => {
  const board = await openGame(page)
  const box = (await board.boundingBox())!
  const x = box.x + box.width / 2
  const y = box.y + box.height / 2
  await page.mouse.move(x, y)
  await page.mouse.down()
  await page.mouse.move(x, y - 25)
  await page.mouse.move(x - 25, y - 25)
  const head = board.getByRole('img', { name: 'Голова змейки' })
  await page.clock.runFor(310)
  await expect(head).toHaveAttribute('data-direction', 'up')
  await page.clock.runFor(285)
  await expect(head).toHaveAttribute('data-direction', 'left')
  await page.mouse.up()
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { value: true, configurable: true })
    document.dispatchEvent(new Event('visibilitychange'))
  })
  await expect(board.getByRole('button', { name: 'Продолжить' })).toBeVisible()
})

test('после столкновения видны причина и кнопка новой партии', async ({ page }) => {
  // Put the second chocolate directly beyond the first one.
  await page.addInitScript(() => { Math.random = () => 75.5 / 139 })
  const board = await openGame(page)
  await page.clock.runFor(950)
  await page.keyboard.press('ArrowUp')
  await page.keyboard.press('ArrowLeft')
  await page.clock.runFor(250)
  await page.keyboard.press('ArrowDown')
  await page.clock.runFor(900)
  await expect(board.getByRole('heading', { name: 'Игра окончена' })).toBeVisible()
  await expect(board.getByText('Змейка врезалась в хвост.')).toBeVisible()
  await expect(board.getByLabel('Место столкновения')).toHaveCount(0)
  await board.getByRole('button', { name: 'Сыграть ещё' }).dispatchEvent('click')
  await expect(board.getByRole('heading', { name: 'Игра окончена' })).toHaveCount(0)
  await expect(page.getByLabel('Очки')).toHaveText('0 / 100')
})

for (const [replay, score, title] of [
  [false, 100, 'Ты победила!'],
  [false, 110, 'Ты победила!'],
  [true, 100, 'Игра окончена'],
  [true, 110, 'Новый рекорд!'],
] as const) {
  test(`Змейка — ${replay ? 'повторная' : 'первая'} партия, столкновение после ${score} очков — «${title}»`, async ({ page }) => {
    await page.addInitScript(({ replay, score }) => {
      if (replay) localStorage.setItem('advent-preview-day-1', 'won')
      // Feed along the row, then down the last column before the soap moves.
      const foods = [79, 80, 81, 82, 83, 95, 107, 119, 131, 143, score === 100 ? 30 : 11]
      const body = [78, 77, 76]
      const rolls = foods.map((cell, index) => {
        body.unshift(cell)
        const free = Array.from({ length: 144 }, (_, i) => i).filter(i => i !== 44 && !body.includes(i))
        return (free.indexOf(foods[index + 1]) + .5) / free.length
      })
      Math.random = () => {
        const score = document.querySelector('output')?.textContent?.match(/\d+/)?.[0]
        return Math.max(0, rolls[Number(score ?? 0) / 10] ?? .5)
      }
    }, { replay, score })
    const board = await openGame(page, 'user', replay)
    await page.clock.runFor(1750)
    await page.keyboard.press('ArrowDown')
    await page.clock.runFor(1710)
    await expect(page.getByLabel('Очки')).toHaveText('✓ 100')
    await expect(board.getByText('Новый рекорд!')).toHaveCount(0)
    if (!replay) await expect(board.getByText('Открытка твоя!')).toBeVisible()
    if (score > 100) {
      await page.clock.runFor(285)
      await expect(page.getByLabel('Очки')).toHaveText('✓ 110')
      if (replay) await expect(board.getByText('Новый рекорд!')).toBeVisible()
      else await expect(board.getByText('Новый рекорд!')).toHaveCount(0)
    }
    await expect(page.getByRole('button', { name: 'Открыть открытку' })).toHaveCount(0)
    await page.keyboard.press('Escape')
    await board.getByRole('button', { name: 'Продолжить' }).dispatchEvent('click')
    await page.keyboard.press('ArrowLeft')
    await page.keyboard.press('ArrowUp')
    await page.clock.runFor(300)
    await page.keyboard.press('ArrowRight')
    await page.clock.runFor(900)
    await expect(page.getByLabel('Очки')).toHaveText(`✓ ${score}`)
    await expect(board.getByRole('heading', { name: title })).toBeVisible()
  })
}
