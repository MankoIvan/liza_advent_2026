import { expect, test } from '@playwright/test'
import { advance, dishes, newRound, replyDuration } from '../src/games/food/game'

test('пропуск любимого блюда стоит полсердечка один раз, нелюбимого — ничего', () => {
  for (const [kind, [name]] of dishes.entries()) {
    const bad = ['fish', 'zucchini', 'tom-yum'].includes(name)
    const round = { ...newRound(3), drops: [{ id: 1, kind, x: 50, y: 75 }] }
    expect(advance(round, 50, 50)).toMatchObject({ score: bad ? 0 : 10, lives: bad ? 2 : 3, sad: bad ? 700 : 0 })
    const missed = advance(round, 50, 10)
    expect(missed).toMatchObject({ score: 0, lives: 3, sad: 0, replyLeft: 0 })
    const falling = advance(missed, 460, 50)
    expect(falling).toMatchObject({ score: 0, lives: 3, sad: 0, replyLeft: 0 })
    const landed = advance(falling, 10, 50)
    expect(landed).toMatchObject({
      score: 0, lives: bad ? 3 : 2.5, sad: bad ? 0 : 700,
      misses: bad ? 0 : 1, replyLeft: bad ? 0 : replyDuration,
    })
    expect(advance(landed, 50, 50).lives).toBe(landed.lives)
  }
})

test('нелюбимое блюдо снимает последние полсердечка без отрицательных жизней', () => {
  const round = { ...newRound(.5), drops: [{ id: 1, kind: 9, x: 50, y: 75 }] }
  expect(advance(round, 50, 50).lives).toBe(0)
})

test('скорость растёт с очками до прибавки в 25%', () => {
  const distance = (score: number) => advance({
    ...newRound(3), score, drops: [{ id: 1, kind: 0, x: 50, y: 0 }],
  }, 50, 50).drops[0].y
  expect(distance(0)).toBeCloseTo(1.65)
  expect(distance(10)).toBeCloseTo(distance(0) * 1.01)
  expect(distance(150)).toBeCloseTo(distance(0) * 1.15)
  expect(distance(250)).toBeCloseTo(distance(0) * 1.25)
  expect(distance(1000)).toBe(distance(250))
})

test('два пропуска в лёгком режиме заканчивают игру, пауза сохраняет половинку', async ({ page }) => {
  await page.addInitScript(() => { Math.random = () => .1 })
  await page.goto('?password=test-admin#game-5')
  await page.getByRole('button', { name: 'К календарю' }).click()
  await page.getByRole('button', { name: 'Понятно' }).click()
  await page.clock.install()
  await page.clock.pauseAt(new Date(Date.now() + 1500))
  await page.getByRole('button', { name: 'Начать игру' }).dispatchEvent('click')
  await page.clock.runFor(2300)
  const dish = page.getByAltText('Паста').first()
  await expect(dish).toHaveCSS('opacity', '1')
  await page.clock.runFor(400)
  await expect(dish).toHaveCSS('opacity', '0.7')
  const hero = page.getByAltText('Персонаж')
  await expect(page.getByLabel('Жизни: 1')).toBeVisible()
  await expect(hero).toHaveAttribute('src', /idle.png/)
  await expect(page.getByText('Ой-ой!')).toHaveCount(0)
  await page.clock.runFor(350)
  await expect(hero).toHaveAttribute('src', /sad.png/)
  await expect(page.getByText('Ой-ой!')).toHaveCSS('color', 'rgb(220, 22, 22)')
  const half = page.getByLabel('Жизни: 0,5')
  await expect(half.locator('[data-fill="half"]')).toBeVisible()
  await page.keyboard.press('Escape')
  await page.clock.runFor(2000)
  await expect(half.locator('[data-fill="half"]')).toBeVisible()
  await page.getByRole('button', { name: 'Продолжить' }).dispatchEvent('click')
  await expect(page.getByText('Ой-ой!')).toBeVisible()
  await page.clock.runFor(1000)
  await expect(page.getByText('Мой обед!')).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Игра окончена' })).toHaveCount(0)
  await page.clock.runFor(replyDuration)
  await expect(page.getByLabel('Жизни: 0').locator('[data-fill="empty"]')).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Игра окончена' })).toBeVisible()
})

test('в «Кууушать» работают управление, пауза, открытие открытки и возврат в партию', async ({ page }) => {
  await page.addInitScript(() => { Math.random = () => .5 })
  await page.goto('?password=test-user&day=5#game-5')
  await page.getByRole('button', { name: 'К календарю' }).click()
  await page.getByRole('button', { name: 'Понятно' }).click()
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  await expect(button('Открыть открытку')).toBeDisabled()
  await page.clock.install()
  await page.clock.pauseAt(new Date(Date.now() + 1500))
  await button('Начать игру').dispatchEvent('click')
  const hero = page.getByAltText('Персонаж')
  const origin = (await hero.boundingBox())!
  await page.keyboard.down('ArrowLeft')
  await page.clock.runFor(270)
  await page.keyboard.up('ArrowLeft')
  expect((await hero.boundingBox())!.x).toBeLessThan(origin.x)
  const moved = (await hero.boundingBox())!
  await page.mouse.move(moved.x + moved.width / 2, moved.y + moved.height / 2)
  await page.mouse.down()
  await page.mouse.move(origin.x + origin.width / 2, moved.y + moved.height / 2)
  await page.mouse.up()
  await page.clock.runFor(100)
  expect(Math.abs((await hero.boundingBox())!.x - origin.x)).toBeLessThan(2)
  await page.clock.runFor(17400)
  await expect(page.getByText('Открытка твоя!')).toBeVisible()
  await page.clock.runFor(1900)
  await expect(page.getByText('Открытка твоя!')).toHaveCount(0)
  await expect(button('Открыть открытку')).toHaveCount(0)
  await page.keyboard.press('Escape')
  const score = await page.getByLabel('Очки').textContent()
  await button('Открыть открытку').dispatchEvent('click')
  await page.clock.runFor(4000)
  await button('К игре').dispatchEvent('click')
  await expect(button('Продолжить')).toBeVisible()
  await expect(page.getByLabel('Очки')).toHaveText(score!)
})

for (const role of ['admin', 'user']) {
  test(`нелюбимые блюда заканчивают партию после потери всех жизней (${role})`, async ({ page }) => {
    const lives = role === 'admin' ? 1 : 3
    await page.goto(`?password=test-${role}&day=5#game-5`)
    await page.getByRole('button', { name: 'К календарю' }).click()
    await page.getByRole('button', { name: 'Понятно' }).click()
    await page.clock.install()
    await page.clock.pauseAt(new Date(Date.now() + 1500))
    await page.evaluate(() => {
      let pickDish = false
      Math.random = () => {
        pickDish = !pickDish
        return pickDish ? .8 : .5
      }
    })
    await page.getByRole('button', { name: 'Начать игру' }).dispatchEvent('click')
    await page.clock.runFor(500)
    await expect(page.getByAltText('Рыба').first()).toHaveCSS('filter', /drop-shadow/)
    await page.clock.runFor(1800 + (lives - 1) * 1050)
    await expect(page.getByLabel('Жизни: 1')).toBeVisible()
    await page.clock.runFor(400)
    await expect(page.getByLabel('Жизни: 0').locator('[data-fill="empty"]')).toHaveCount(lives)
    await expect(page.getByAltText('Сытый и довольный после обеда')).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Игра окончена' })).toBeVisible()
    await page.getByRole('button', { name: 'Сыграть ещё' }).dispatchEvent('click')
    await expect(page.getByAltText('Персонаж')).toBeVisible()
    await expect(page.getByLabel(`Жизни: ${lives}`).locator('[data-fill="full"]')).toHaveCount(lives)
  })
}

test('повторная партия скрывает цель и ненадолго отмечает новый рекорд', async ({ page }) => {
  await page.addInitScript(() => {
    Math.random = () => .5
    localStorage.setItem('advent-preview-day-5', 'won')
    localStorage.setItem('advent-record-food', '150')
  })
  await page.goto('?password=test-user&day=5#game-5')
  await page.getByRole('button', { name: 'К календарю' }).click()
  await expect(page.getByLabel('Очки')).toHaveText('✓ 0')
  await expect(page.getByText(/150 очков/)).toHaveCount(0)
  await page.clock.install()
  await page.clock.pauseAt(new Date(Date.now() + 1500))
  await page.getByRole('button', { name: 'Начать игру' }).dispatchEvent('click')
  await page.clock.runFor(18500)
  await expect(page.getByText('Новый рекорд!')).toBeVisible()
  await page.clock.runFor(1900)
  await expect(page.getByText('Новый рекорд!')).toHaveCount(0)
})

test('администратору хватает одного любимого блюда для победы', async ({ page }) => {
  await page.addInitScript(() => { Math.random = () => .5 })
  await page.goto('?password=test-admin#game-5')
  await page.getByRole('button', { name: 'К календарю' }).click()
  await page.getByRole('button', { name: 'Понятно' }).click()
  await expect(page.getByLabel('Очки')).toHaveText('0 / 10')
  await page.clock.install()
  await page.clock.pauseAt(new Date(Date.now() + 1500))
  await page.getByRole('button', { name: 'Начать игру' }).dispatchEvent('click')
  await page.clock.runFor(2800)
  await expect(page.getByLabel('Очки')).toHaveText('✓ 10')
  await expect(page.getByText('Открытка твоя!')).toBeVisible()
})

test('подсказка пятого дня доступна сразу после победы даже ночью', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-12-21T00:01:00+03:00'))
  await page.addInitScript(() => {
    localStorage.setItem('advent-preview-day-5', 'won')
  })
  await page.goto('?password=test-user&day=5#postcard-5')
  await page.getByRole('button', { name: 'К календарю' }).click()
  await page.getByRole('button', { name: 'Показать подсказку к подарку' }).click()
  await expect(page.getByText(/ланчбокс на работу/)).toBeVisible()
})
