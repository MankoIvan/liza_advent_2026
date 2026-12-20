import { expect, test } from '@playwright/test'
import { advance, dishes, newRound } from '../src/games/food/game'

test('девять любимых блюд дают очки, три нелюбимых снимают жизнь, пропуск безопасен', () => {
  for (const [kind, [name]] of dishes.entries()) {
    const bad = ['fish', 'zucchini', 'tom-yum'].includes(name)
    const round = { ...newRound(3), drops: [{ id: 1, kind, x: 50, y: 75 }] }
    expect(advance(round, 50, 50)).toMatchObject({ score: bad ? 0 : 10, lives: bad ? 2 : 3, sad: bad ? 700 : 0 })
    expect(advance(round, 50, 10)).toMatchObject({ score: 0, lives: 3 })
  }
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
    await expect(page.getByLabel('Жизни: 0')).toHaveText('♡'.repeat(lives))
    await expect(page.getByAltText('Сытый и довольный после обеда')).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Игра окончена' })).toBeVisible()
    await page.getByRole('button', { name: 'Сыграть ещё' }).dispatchEvent('click')
    await expect(page.getByAltText('Персонаж')).toBeVisible()
    await expect(page.getByLabel(`Жизни: ${lives}`)).toHaveText('♥'.repeat(lives))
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

test('подсказка пятого дня меняется в 7:00 по Москве и остаётся на следующий день', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-12-21T03:59:00Z') })
  await page.clock.pauseAt(new Date('2026-12-21T03:59:59Z'))
  await page.addInitScript(() => {
    localStorage.setItem('advent-preview-day-5', 'won')
  })
  await page.goto('?password=test-user&day=5#postcard-5')
  await page.getByRole('button', { name: 'К календарю' }).click()
  await page.getByRole('button', { name: 'Показать подсказку к подарку' }).click()
  await expect(page.getByText('Подсказка появится после 7:00')).toBeVisible()
  await expect(page.getByText(/ланчбокс/)).toHaveCount(0)
  await page.clock.fastForward(1000)
  await expect(page.getByText(/ланчбокс на работу/)).toBeVisible()
  await page.clock.fastForward(24 * 60 * 60 * 1000)
  await page.reload()
  await page.getByRole('button', { name: 'Показать подсказку к подарку' }).click()
  await expect(page.getByText(/ланчбокс на работу/)).toBeVisible()
})
