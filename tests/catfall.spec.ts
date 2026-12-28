import { expect, test } from '@playwright/test'
import { Box, cat, floor, mergeDelay, step } from '../src/games/catfall/game'

function advance(game: Box, seconds: number) {
  for (let i = 0; i < Math.round(seconds / step); i++) game.tick()
}

test('каждое звено цепочки видно до следующего слияния', () => {
  const box = new Box(false)
  box.cats = [cat(0, 100, floor - 14), cat(0, 128, floor - 14), cat(1, 114, floor - 44)]
  advance(box, mergeDelay / 2)
  expect(box.score).toBe(0)
  advance(box, mergeDelay)
  expect(box.cats.map((c) => c.level)).toEqual([1, 1])
  expect(box.score).toBe(2)
  advance(box, mergeDelay)
  expect(box.cats.map((c) => c.level)).toEqual([2])
  expect(box.score).toBe(12)
})

test('до первого слияния в очереди только Крошка', () => {
  const box = new Box(false)
  for (const x of [40, 110, 180, 250]) {
    box.move(x)
    box.drop()
    advance(box, 1.6)
    expect([box.current, box.next, box.highest]).toEqual([0, 0, 0])
  }
})

test('удар упругий, форма восстанавливается без выравнивания угла', () => {
  const box = new Box(false)
  const c = cat(3, 80, floor - 31)
  c.angle = Math.PI
  c.vy = 500
  box.cats.push(c)
  box.tick()
  expect(c.vy).toBeLessThan(-200)
  advance(box, 0.04)
  expect(c.squish).toBeGreaterThan(0.05)
  advance(box, 2)
  expect(c.squish).toBeCloseTo(0)
  expect(c.angle).toBeCloseTo(Math.PI)
})

test('переполнение требует трёх секунд подряд', () => {
  const box = new Box(false)
  box.cats = [cat(8, 170, 386), cat(8, 170, 222), cat(8, 170, 58)]
  advance(box, 2.9)
  expect(box.danger).toBeLessThan(3)
  advance(box, 0.2)
  expect(box.danger).toBeGreaterThan(3)
  box.cats.pop()
  box.tick()
  expect(box.danger).toBe(0)
})

test('30 декабря победа открывает открытку, счёт сохраняется при выходе на паузу', async ({ page }) => {
  await page.addInitScript(() => {
    Math.random = () => 0.99
  })
  await page.goto('?password=test-user&day=14#game-14')
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  await button('К календарю').click()
  await expect(page.getByRole('dialog')).toContainText('Пельмень')
  await button('Понятно').click()
  await expect(button('Открыть открытку')).toBeDisabled()
  await expect(page.getByRole('checkbox')).toHaveCount(0)
  await button('Начать игру').click()
  await expect(page.locator('footer button:enabled')).toHaveCount(1)
  await page.clock.install()
  const board = page.locator('canvas')
  const bounds = (await board.boundingBox())!
  const drop = () => board.click({ position: { x: bounds.width / 2, y: 40 } })
  for (let i = 0; i < 2; i++) {
    await drop()
    await page.clock.runFor(1600)
    await expect(page.locator('header img')).toHaveAttribute('alt', 'Крошка')
  }
  await expect(page.locator('footer button:enabled')).toHaveCount(2)
  await board.click({ position: { x: bounds.width / 2, y: bounds.height - 18 } })
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await page.clock.runFor(1600)
  await expect(page.locator('header img')).toHaveAttribute('alt', 'Персик')
  await button('Досье — Персик').click()
  const dialog = page.getByRole('dialog', { name: 'Персик' })
  await expect(dialog).toContainText('Весь день передвигается вслед за солнечным пятном')
  await expect(dialog).not.toContainText(/он[а]? же|Лиз/i)
  await expect(dialog.getByRole('img')).toBeVisible()
  await dialog.getByRole('img').evaluate(async node => {
    const img = new Image()
    img.src = getComputedStyle(node).backgroundImage.slice(5, -2)
    await img.decode()
  })
  await page.clock.runFor(2000)
  await button('К игре').click()
  await expect(page.locator('footer button:enabled')).toHaveCount(2)
  await button('Досье — Персик').click()
  await expect(dialog).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
  for (let i = 3; i < 15; i++) {
    await drop()
    await page.clock.runFor(1800)
  }
  await expect.poll(() => page.evaluate(() => localStorage.getItem('advent-preview-day-14'))).toBe('won')
  await expect(button('Открыть открытку')).toHaveCount(0)
  await button('Пауза').click()
  const record = await page.evaluate(() => localStorage.getItem('advent-record-catfall'))
  expect(Number(record)).toBeGreaterThan(0)
  await button('Открыть открытку').click()
  await expect(page.getByRole('dialog').locator('img').first()).toHaveAttribute(
    'src',
    /catfall\/assets\/postcard.jpg/,
  )
  await expect(button('Открыть купоны')).toHaveCount(0)
  await button('Показать подсказку к подарку').click()
  await button('Открыть купоны').click()
  const coupons = page.getByRole('dialog', { name: 'Купоны' })
  await expect(coupons.getByRole('article')).toContainText('День 14 · 30 декабря')
  await expect(coupons.getByRole('article')).toContainText('на косметику')
  await coupons.getByRole('button', { name: 'Закрыть' }).click()
  await button('К игре').click()
  await button('Завершить игру').click()
  await expect(page.getByText('Ты победила!')).toBeVisible()
})

test('администратор выбирает сложность до начала игры', async ({ page }) => {
  await page.goto('?password=test-admin#game-14')
  await page.getByText('К календарю').click()
  await expect(page.getByRole('dialog')).toContainText('Батон')
  await page.getByText('Понятно').click()
  await page.getByRole('checkbox').uncheck()
  await page.getByText('Правила').click()
  await expect(page.getByRole('dialog')).toContainText('Пельмень')
})

test('свайп от кота сбрасывает следующего, чтение досье замораживает слияние', async ({ page }) => {
  await page.goto('?password=test-user&day=14#game-14')
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  await button('К календарю').click()
  await button('Понятно').click()
  await page.clock.install()
  await button('Начать игру').click()
  const board = page.locator('canvas')
  await board.click()
  await page.clock.runFor(2000)
  const { x, y, width, height } = (await board.boundingBox())!
  await page.mouse.move(x + width / 2, y + height - 14)
  await page.mouse.down()
  await page.mouse.move(x + width / 2, y + 40, { steps: 4 })
  await page.mouse.up()
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await button('Досье — Крошка').click()
  await page.clock.runFor(3000)
  await expect(page.locator('footer button:enabled')).toHaveCount(1)
  await button('К игре').click()
  await page.clock.runFor(1800)
  await expect(button('Досье — Персик')).toBeEnabled()
})

test('у всех девяти портретов прозрачный фон и непрозрачная мордочка', async ({ page }) => {
  await page.goto('?password=test-user&day=14#game-14')
  await page.getByText('К календарю').click()
  const portraits = page.locator('footer img')
  await expect(portraits).toHaveCount(9)
  const valid = await portraits.evaluateAll(async images => {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 100
    const ctx = canvas.getContext('2d')!
    return Promise.all(images.map(async image => {
      const portrait = image as HTMLImageElement
      await portrait.decode()
      ctx.clearRect(0, 0, 100, 100)
      ctx.drawImage(portrait, 0, 0, 100, 100)
      const pixels = ctx.getImageData(0, 0, 100, 100).data
      const opaque = (x: number, y: number) => pixels[(y * 100 + x) * 4 + 3] > 200
      for (let i = 0; i < 100; i++) {
        if (opaque(i, 0) || opaque(i, 99) || opaque(0, i) || opaque(99, i)) return false
      }
      return !opaque(14, 14) && opaque(50, 50) && opaque(22, 50) && opaque(78, 50)
    }))
  })
  expect(valid).toEqual(Array(9).fill(true))
})
