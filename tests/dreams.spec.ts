import { expect, test, type Page } from '@playwright/test'
import { advance, createRound, sheepX, springHeight } from '../src/games/dreams/game'

test('после достижения дробной координаты Лиза перестаёт поворачиваться', () => {
  const round = createRound('normal')
  const input = { direction: 0, destination: 180.1 }
  advance(round, input, round.crouch)
  advance(round, input, 1 / 120)
  advance(round, input, 1 / 120)
  expect(round.x).toBe(input.destination)
  expect(round.facing).toBe(0)
})

test('до следующей овечки можно добраться обычным прыжком или с пружинки', () => {
  const round = createRound('normal')
  for (let i = 0; i < 100; i++) {
    const level = round.landingLevel + (round.boosted ? 3 : 1)
    const next = round.platforms.find(p => p.level === level)!
    for (let frame = 0; frame < 200 && round.landingLevel !== level; frame++) {
      const destination = sheepX(next, round.elapsed)
      advance(round, { direction: 0, destination }, 1 / 120)
    }
    if (level < 7) expect(next.kind).toBe('still')
    if (level === 7 || level === 19) expect(next.kind).toBe('moving')
    if (level < 14) expect(next.kind).not.toBe('spring')
    if (level === 14) expect(next.kind).toBe('spring')
    if (level <= 19) expect(next.singleUse).toBe(level === 10 || level === 19)
    expect(round.score).toBe(level * 10)
    expect(round.boosted).toBe(next.kind === 'spring')
    expect(round.fallen).toBe(false)
  }
})

test('повторная посадка на ту же высоту не добавляет очков', () => {
  const round = createRound('normal')
  const first = round.platforms[1]
  const input = { direction: 0, destination: first.x }
  for (let i = 0; i < 240; i++) advance(round, input, 1 / 120)
  expect(round.landingLevel).toBe(1)
  expect(round.score).toBe(10)
})

test('пружинка срабатывает только в центре, край овечки даёт обычный прыжок', () => {
  for (const offset of [0, 30]) {
    const round = createRound('normal')
    const p = round.platforms[2]
    p.kind = 'spring'
    round.x = p.x + offset
    round.y = p.y + springHeight + 1
    round.crouch = 0
    round.vy = -100
    const input = { direction: 0, destination: null }
    for (let i = 0; i < 100 && round.landingLevel !== p.level; i++) advance(round, input, 1 / 120)
    expect(round.y).toBe(p.y + (offset ? 0 : springHeight))
    while (round.crouch > 0) advance(round, input, 1 / 120)
    expect(round.vy).toBe(offset ? 600 : 885)
  }
})

test('одноразовая овечка даёт один прыжок и исчезает только при отталкивании', () => {
  const round = createRound('normal')
  const p = round.platforms[2]
  p.singleUse = true
  const input = { direction: 0, destination: p.x }
  const platform = () => round.platforms.find(item => item.level === p.level)
  round.x = p.x
  round.y = p.y + 1
  round.vy = -300
  round.crouch = 0
  advance(round, input, .005)
  expect(round.landingLevel).toBe(p.level)
  expect(platform()?.vanishedAt).toBeUndefined()
  while (round.crouch > 0) advance(round, input, .005)
  expect(round.vy).toBe(600)
  expect(platform()?.vanishedAt).toBe(round.elapsed)
  for (let i = 0; i < 185; i++) advance(round, input, .005)
  expect(round.y).toBeLessThan(p.y)
  expect(round.vy).toBeLessThan(0)
  expect(round.score).toBe(p.level * 10)
})

test('движущаяся овечка несёт Лизу при посадке и не выходит за границы', () => {
  const round = createRound('normal')
  const p = round.platforms[2]
  p.kind = 'moving'
  round.x = sheepX(p, 0)
  round.y = p.y + 1
  round.vy = -300
  round.crouch = 0
  const input = { direction: 0, destination: null }
  advance(round, input, .005)
  expect(round.landingLevel).toBe(p.level)
  const start = round.x
  const offset = start - sheepX(p, round.elapsed)
  advance(round, input, .05)
  expect(round.x).not.toBe(start)
  expect(round.x - sheepX(p, round.elapsed)).toBeCloseTo(offset)
  for (let t = 0; t < 4; t += .1) {
    expect(sheepX(p, t)).toBeGreaterThanOrEqual(round.size / 2)
    expect(sheepX(p, t)).toBeLessThanOrEqual(360 - round.size / 2)
  }
})

async function start(page: Page, role: string) {
  await page.clock.install()
  await page.goto(`?password=test-${role}&day=12#game-12`)
  await page.getByText('К календарю').click()
  await page.getByText('Понятно').click()
  await page.clock.pauseAt(new Date(Date.now() + 3000))
  await page.getByText('Начать игру').click()
  await expect(page.getByText(/Веди пальцем по полю/)).toHaveCount(0)
  return page.getByRole('img', { name: /Лиза прыгает/ })
}

test('лёгкая игра сохраняет победу до падения и останавливается на паузе', async ({ page }) => {
  await page.addInitScript(() => { Math.random = () => .8 })
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  const field = await start(page, 'admin')
  await expect(field.locator('[data-kind]:not([data-kind="still"]), [data-clouds]')).toHaveCount(0)
  await page.clock.runFor(500)
  await page.keyboard.press('Escape')
  const frozen = await field.innerHTML()
  await page.clock.runFor(2000)
  expect(await field.innerHTML()).toBe(frozen)
  await page.getByText('Продолжить').click()
  await page.clock.runFor(1450)
  await expect(page.getByLabel('Очки')).toHaveText('20 / 20')
  await expect(page.getByText('Открытка твоя!')).toHaveCount(0)
  await expect(page.getByText('Открыть открытку')).toHaveCount(0)
  expect(await page.evaluate(() => localStorage.getItem('advent-preview-day-12'))).toBe('won')
  expect(await page.evaluate(() => localStorage.getItem('advent-record-dreams-admin'))).toBe('20')
  expect(await page.evaluate(() => localStorage.getItem('advent-record-dreams'))).toBeNull()
  const box = (await field.boundingBox())!
  await page.mouse.click(box.x + 1, box.y + 100)
  await page.clock.runFor(1800)
  await expect(page.getByText('Ты победила!')).toBeVisible()
  await page.getByText('Открыть открытку').click()
  await expect(page.getByText(/ты добралась до звёзд/)).toBeVisible()
})

test('падение в обычной игре оставляет открытку закрытой', async ({ page }) => {
  await page.addInitScript(() => { Math.random = () => .1 })
  await start(page, 'user')
  await page.keyboard.down('ArrowRight')
  await page.clock.runFor(440)
  await page.keyboard.up('ArrowRight')
  await page.clock.runFor(1600)
  await expect(page.getByText('Игра окончена')).toBeVisible()
  await expect(page.getByText('Открыть открытку')).toBeDisabled()
})

test('Лиза проходит игру касаниями, после победы сумерки переходят в ночь', async ({ browser }) => {
  const page = await browser.newPage({ hasTouch: true, viewport: { width: 320, height: 568 } })
  await page.addInitScript(() => { Math.random = () => .1 })
  const field = await start(page, 'user')
  const box = (await field.boundingBox())!
  expect(box.y + box.height).toBeLessThanOrEqual(568)
  for (let level = 1; level <= 105; level += level >= 14 && level % 8 === 6 ? 3 : 1) {
    const x = level % 2 ? 103 : 180
    await page.touchscreen.tap(box.x + box.width * x / 360, box.y + box.height * .85)
    await page.clock.runFor(level === 1 ? 830 : 750)
    const score = page.getByLabel('Очки', { exact: true })
    for (let i = 0; i < 16 && await score.textContent() !== `${level * 10} / 200`; i++) await page.clock.runFor(40)
    expect(await score.textContent()).toBe(`${level * 10} / 200`)
    if (level === 10 || level === 19) {
      const kind = level === 10 ? 'still' : 'moving'
      await expect(field.locator(`g[data-kind="${kind}"] > [data-clouds]`)).toHaveCount(1)
    }
    if (level === 11 || level === 20) await expect(field.locator('[data-clouds]')).toHaveCount(0)
    if (level === 100) {
      await expect(field.locator('line[stroke-dasharray]')).toHaveCount(1)
      await expect(field.locator('text')).toHaveText('1000')
    }
    const sky = field.locator('g').first()
    if (level === 20) {
      const night = Number(await sky.getAttribute('opacity'))
      expect(night).toBeGreaterThan(0)
      expect(night).toBeLessThan(1)
      expect(await page.evaluate(() => localStorage.getItem('advent-preview-day-12'))).toBe('won')
    }
    if (level >= 29) {
      await expect(sky).toHaveAttribute('opacity', '1')
      await expect(page.getByText('Открытка твоя!')).toHaveCount(0)
    }
  }
  await expect(field.locator('line[stroke-dasharray]')).toHaveCount(0)
  expect(await page.evaluate(() => localStorage.getItem('advent-record-dreams'))).toBe('1050')
  await page.close()
})

test('овечка проседает вместе с Лизой и расправляется после прыжка', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  const field = await start(page, 'admin')
  const positions = () => field.evaluate(svg => {
    const groups = svg.querySelectorAll<SVGGElement>(':scope > g[transform]')
    const base = groups[0].transform.baseVal
    return {
      sheepY: base[0].matrix.f,
      scale: groups[0].querySelector('g')!.transform.baseVal[0].matrix.d,
      nextScale: groups[1].querySelector('g')!.transform.baseVal[0].matrix.d,
      footY: groups[groups.length - 2].transform.baseVal[0].matrix.f,
    }
  })
  await page.clock.runFor(64)
  const pressed = await positions()
  expect(pressed.scale).toBeLessThan(.85)
  expect(pressed.nextScale).toBe(1)
  expect(pressed.footY).toBe(pressed.sheepY)
  await page.clock.runFor(128)
  expect((await positions()).scale).toBeGreaterThan(1)
  await page.clock.runFor(240)
  expect((await positions()).scale).toBe(1)
})
