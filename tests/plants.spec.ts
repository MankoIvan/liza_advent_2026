import { expect, test, type Page } from '@playwright/test'
import { levels, sizes, movePiece } from '../src/games/plants/game'

async function play(page: Page, role: string) {
  await page.goto(`?password=test-${role}&day=14#game-14`)
  for (const name of ['К календарю', 'Понятно', 'Начать игру']) {
    await page.getByRole('button', { name, exact: true }).click()
  }
}

test('полка допускает обе лесенки и разные порядки пар', () => {
  for (const level of levels) expect(level.solved(level.example)).toBe(true)
  const reversed = sizes.toReversed()
  expect(levels[0].solved({ pots: reversed, plants: reversed })).toBe(true)
  expect(levels[0].solved({ pots: sizes, plants: reversed })).toBe(false)
  expect(levels[1].solved({ pots: sizes, plants: reversed })).toBe(true)
  const mirror = { pots: [1, 0, 2, 3, 6, 4, 5], plants: [0, 2, 3, 1, 5, 6, 4] }
  expect(levels[2].solved(mirror)).toBe(true)
  expect(levels[2].solved(movePiece(mirror, { kind: 'pots', index: 1 }, 2))).toBe(false)
})

async function arrange(page: Page, kind: string, order: number[], touch = false) {
  const stars = page.getByLabel('Звёзды')
  const before = await stars.textContent()
  for (const [i, size] of order.entries()) {
    const source = page.getByRole('button', { name: new RegExp(`^${kind} .*рост ${size+1}$`) })
    const target = page.getByRole('button', { name: new RegExp(`^${kind} ${i+1},`) })
    if (await stars.textContent() !== before) break
    await expect(source).toBeEnabled()
    if (await source.getAttribute('aria-label') === await target.getAttribute('aria-label')) continue
    if (touch) {
      await source.tap()
      await target.tap()
    } else {
      await source.click()
      await target.click()
    }
  }
}

test('сначала ровный ряд, повтор решения после паузы не даёт звезду', async ({ page }) => {
  await play(page, 'user')
  const stars = page.getByLabel('Звёзды')
  await expect(page.getByText('Лесенка')).toHaveCount(0)
  await arrange(page, 'Горшок', sizes)
  await arrange(page, 'Цветок', sizes.toReversed())
  await expect(stars).toHaveText('★☆☆')
  await page.keyboard.press('Escape')
  await page.getByText('Продолжить').click()
  await arrange(page, 'Горшок', sizes)
  await arrange(page, 'Цветок', sizes.toReversed())
  await expect(stars).toHaveText('★☆☆')
  const pot = (i: number) => page.getByRole('button', { name: new RegExp('^Горшок ' + i + ',') })
  await pot(1).dragTo(pot(7))
  await expect(stars).toHaveText('★☆☆')
  await page.getByText('Подсказки', { exact: true }).click()
  await expect(page.getByRole('tab')).toHaveText(['1', '★', '3'])
  await page.getByRole('tab').nth(2).click()
  await page.getByRole('button', {name: 'Показать подсказку 3'}).click()
  await page.getByRole('button', { name: 'Закрыть' }).click()
  await expect(pot(7)).toHaveAccessibleName(/рост 1$/)
  await pot(7).dragTo(pot(1))
  await arrange(page, 'Цветок', sizes)
  await expect(stars).toHaveText('★★☆')
  await arrange(page, 'Горшок', [0, 1, 2, 3, 6, 5, 4])
  await arrange(page, 'Цветок', [2, 0, 3, 1, 5, 4, 6])
  await expect(page.getByText('Ты победила!')).toBeVisible()
})

test.describe('мобильная полка', () => {
  test.use({ hasTouch: true, viewport: { width: 320, height: 568 } })
  test('перемещение касаниями и победа только после всех композиций', async ({ page }) => {
    await play(page, 'user')
    const progress = () => page.evaluate(() => localStorage.getItem('advent-preview-day-14'))
    const pieces = page.getByRole('button', { name: /^(Горшок|Цветок) / })
    const positions = () => pieces.evaluateAll(items => items.map(item => item.getAttribute('aria-label')))
    const initial = await positions()
    for (const [i, order] of [sizes, sizes.toReversed()].entries()) {
      await arrange(page, 'Горшок', sizes, true)
      await arrange(page, 'Цветок', order, true)
      await expect(page.getByLabel('Звёзды')).toHaveText(i === 0 ? '★☆☆' : '★★☆')
      await expect.poll(positions).toEqual(initial)
    }
    await arrange(page, 'Горшок', [0, 1, 2, 3, 6, 5, 4], true)
    expect(await progress()).toBeNull()
    await arrange(page, 'Цветок', [2, 0, 3, 1, 5, 4, 6], true)
    await expect(page.getByText('Ты победила!')).toBeVisible()
    expect(await progress()).toBe('won')
    await expect(page.getByText('Открыть открытку')).toBeEnabled()
  })
})

test('при наведении горшки с цветами сдвигаются, при отмене возвращаются', async ({ page }) => {
  await play(page, 'admin')
  const item = (name: string) => page.getByRole('button', { name: new RegExp('^' + name + ',') })
  const box = async (name: string) => (await item(name).boundingBox())!
  const first = await box('Горшок 1')
  const fourth = await box('Горшок 4')
  const y = first.y + first.height / 2
  await page.mouse.move(first.x + first.width / 2, y)
  await page.mouse.down()
  await page.mouse.move(fourth.x + fourth.width / 2, y)
  for (const kind of ['Горшок', 'Цветок']) {
    expect((await box(kind + ' 1')).x).toBeCloseTo(fourth.x, 0)
    expect((await box(kind + ' 2')).x).toBeCloseTo(first.x, 0)
    expect((await box(kind + ' 4')).x).toBeCloseTo(fourth.x - first.width, 0)
  }
  await page.mouse.move(0, y)
  await page.mouse.up()
  await expect(item('Горшок 1')).toHaveAccessibleName(/рост 1$/)
  await expect(item('Цветок 1')).toHaveAccessibleName(/рост 1$/)
  await item('Горшок 4').dragTo(item('Горшок 1'))
  await expect(item('Горшок 1')).toHaveAccessibleName(/рост 4$/)
  await expect(item('Цветок 1')).toHaveAccessibleName(/рост 5$/)
  await expect(item('Горшок 2')).toHaveAccessibleName(/рост 1$/)
  await expect(item('Цветок 2')).toHaveAccessibleName(/рост 1$/)
})

test.describe('анимации полки', () => {
  test.use({ reducedMotion: 'no-preference' })
  test('корень при пересадке и волна после первой звезды', async ({ page }) => {
    await play(page, 'admin')
    const plant = page.getByRole('button', { name: /^Цветок 4,/ })
    const root = page.getByRole('button', { name: /^Цветок .*рост 5$/ }).locator('svg')
    await expect(root).toHaveCSS('opacity', '0')
    const box = (await plant.boundingBox())!
    const y = box.y + box.height / 2
    await page.mouse.move(box.x + box.width / 2, y)
    await page.mouse.down()
    await page.mouse.move(box.x + box.width * 1.5, y)
    await expect(root).toHaveCSS('opacity', '1')
    await page.mouse.up()
    await expect(page.getByLabel('Звёзды')).toHaveText('★')
    await expect(plant).not.toHaveCSS('animation-name', 'none')
    await expect(page.getByText('Ты победила!')).toBeVisible()
    await expect(page.getByText('Звёзд собрано — 1 из 1')).toBeVisible()
    await expect(plant).toHaveAccessibleName(/рост 4$/)
    await expect(root).toHaveCSS('opacity', '0')
  })
})

test('комнатные растения — три композиции и смена режима перед повтором', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 })
  await page.goto('?password=test-user&day=14#game-14')
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  await button('К календарю').click()
  await button('Понятно').click()
  await page.getByText('Растения', { exact: true }).click()
  await expect(page.getByRole('radio', { name: 'Растения' })).toBeChecked()
  await button('Начать игру').click()
  await button('Пауза').click()
  await expect(page.getByRole('radio')).toHaveCount(0)
  await button('Продолжить').click()
  const piece = (name: string) => page.getByRole('button', { name: new RegExp('^' + name + ',') })
  await button('Подсказки').click()
  const dialog = page.getByRole('dialog')
  const tabs = dialog.getByRole('tab')
  await expect(tabs).toHaveText(['1', '2', '3'])
  await expect(dialog.getByRole('img')).toHaveCount(0)
  await tabs.nth(2).click()
  await button('Показать подсказку 3').click()
  await expect(dialog.getByRole('img', { name: 'Эскиз композиции 3' })).toBeVisible()
  await tabs.first().click()
  await expect(dialog.getByRole('img')).toHaveCount(0)
  await tabs.first().press('ArrowLeft')
  await expect(tabs.nth(2)).toBeFocused()
  await expect(dialog.getByRole('img')).toHaveCount(1)
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
  await button('Подсказки').click()
  await tabs.nth(2).click()
  await expect(button('Показать подсказку 3')).toBeVisible()
  await button('Закрыть').click()
  await arrange(page, 'Горшок', [0, 1, 2, 3, 6, 5, 4])
  await arrange(page, 'Растение', [2, 0, 3, 1, 5, 4, 6])
  await expect(page.getByLabel('Звёзды')).toHaveText('★☆☆')
  await button('Подсказки').click()
  await expect(tabs).toHaveText(['1', '2', '★'])
  await button('Показать подсказку 1').click()
  await button('Закрыть').click()
  await arrange(page, 'Горшок', sizes)
  await arrange(page, 'Растение', sizes)
  await expect(page.getByLabel('Звёзды')).toHaveText('★★☆')
  await arrange(page, 'Горшок', sizes)
  await arrange(page, 'Растение', sizes.toReversed())
  await expect(page.getByText('Ты победила!')).toBeVisible()
  await expect(page.getByLabel('Звёзды')).toHaveText('★★★')
  await page.getByText('Цветы', { exact: true }).click()
  await button('Сыграть ещё').click()
  await expect(piece('Цветок 1')).toBeVisible()
  await expect(page.getByLabel('Звёзды')).toHaveText('☆☆☆')
})

test('после отключения лёгкого режима администратору нужны все три звезды', async ({ page }) => {
  await page.goto('?password=test-admin&day=14#game-14')
  await page.getByText('К календарю', { exact: true }).click()
  await expect(page.getByText(/Для победы достаточно одной звезды/)).toBeVisible()
  await page.getByText('Понятно', { exact: true }).click()
  await page.getByRole('checkbox').uncheck()
  await page.getByText('Правила', { exact: true }).click()
  await expect(page.getByText(/Собери три звезды/)).toBeVisible()
  await page.getByText('Понятно', { exact: true }).click()
  await page.getByText('Растения', { exact: true }).click()
  await page.getByText('Начать игру', { exact: true }).click()
  const stars = page.getByLabel('Звёзды')
  await expect(stars).toHaveText('☆☆☆')
  for (const [i, { example }] of levels.entries()) {
    const before = await stars.textContent()
    await arrange(page, 'Горшок', example.pots)
    if (await stars.textContent() === before) await arrange(page, 'Растение', example.plants)
    await expect(stars).toHaveText(['★☆☆', '★★☆', '★★★'][i])
    if (i < 2) await expect(page.getByRole('button', { name: 'Пауза' })).toBeVisible()
  }
  await expect(page.getByText('Ты победила!')).toBeVisible()
  await page.getByText('Сыграть ещё', { exact: true }).click()
  await expect(stars).toHaveText('☆☆☆')
})
