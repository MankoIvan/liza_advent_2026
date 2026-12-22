import { expect, test } from '@playwright/test'
import { shuffle, slide, solved } from '../src/games/fifteen/game'

test('фишки не переходят через край ряда и не ходят по диагонали', () => {
  const board = slide(solved, 11)
  expect(slide(board, 12)).toBe(board)
  expect(slide(board, 14)).toBe(board)
  expect(slide(board, 11)).toEqual(solved)
  for (let i = 0; i < 50; i++) {
    const positions = shuffle()
    expect(positions).not.toEqual(solved)
    expect([...positions].sort((a, b) => a - b)).toEqual(solved)
  }
})

test.use({ hasTouch: true })

test('пятнашки — свайп, пауза, победа и открытка седьмого дня', async ({ page }) => {
  // Always choose the first legal shuffle move for a reproducible solution.
  await page.addInitScript(() => { Math.random = () => 0 })
  await page.goto('?password=test-user&day=7#day-7')
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  await button('К календарю').click()
  await expect(page.getByRole('dialog').locator('img').first()).toHaveAttribute('src', /fifteen\/assets\/preview.jpg/)
  await button('Играть').click()
  await page.getByRole('button', { name: 'Понятно' }).click()
  await expect(button('Открыть открытку')).toBeDisabled()
  await button('Начать игру').click()
  const tile = (number: number) => page.locator(`[data-number="${number}"]`)
  await expect(page.locator('[data-number]')).toHaveCount(15)
  const score = page.getByLabel('Ходы', { exact: true })
  const touch = await page.context().newCDPSession(page)
  const box = (await tile(2).boundingBox())!
  const x = box.x + box.width / 2
  const y = box.y + box.height / 2
  async function swipe(dx: number) {
    await touch.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] })
    await touch.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x + dx, y }] })
    await touch.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
  }
  await swipe(-60)
  await expect(score).toHaveText('0')
  await swipe(60)
  await touch.detach()
  await expect(score).toHaveText('1')
  await page.keyboard.press('Escape')
  await button('Продолжить').click()
  await expect(score).toHaveText('1')
  for (const n of [1, 3, 2, 1, 3, 2, 1, 3, 2, 1, 7, 4, 3, 2, 1, 6, 5, 1, 2, 3, 4, 8, 12]) {
    await tile(n).tap()
  }
  await expect(page.getByRole('heading', { name: 'Ты победила!' })).toBeVisible()
  await expect(page.getByRole('dialog')).toHaveCount(0)
  expect(await page.evaluate(() => localStorage.getItem('advent-record-fifteen'))).toBe('24')
  await button('Открыть открытку').tap()
  await expect(page.getByRole('dialog').locator('figure img')).toHaveAttribute('src', /fifteen\/assets\/postcard.jpg/)
  await page.locator('dialog figure img').evaluate((img: HTMLImageElement) => img.decode())
  await button('К игре').tap()
  await button('Сыграть ещё').tap()
  await expect(score).toHaveText('0')
})

test('администратор собирает пятнашки за один ход и при повторной игре', async ({ page }) => {
  await page.goto('?password=test-admin#game-7')
  await page.getByRole('button', { name: 'К календарю' }).click()
  await page.getByRole('button', { name: 'Понятно' }).click()
  for (const name of ['Начать игру', 'Сыграть ещё']) {
    await page.getByRole('button', { name }).click()
    await page.locator('[data-number="15"]').tap()
    await expect(page.getByText('Ходов — 1')).toBeVisible()
  }
  expect(await page.evaluate(() => localStorage.getItem('advent-record-fifteen-admin'))).toBe('1')
  expect(await page.evaluate(() => localStorage.getItem('advent-record-fifteen'))).toBeNull()
})

test('в пятнашках администратор может выбрать полное перемешивание до старта', async ({ page }) => {
  await page.addInitScript(() => { Math.random = () => 0 })
  await page.goto('?password=test-admin#game-7')
  await page.getByRole('button', { name: 'К календарю' }).click()
  await page.getByRole('button', { name: 'Понятно' }).click()
  const mode = page.getByRole('checkbox', { name: 'Легкий режим' })
  const tile = page.locator('[data-number="1"]')
  await expect(mode).toBeChecked()
  await expect(tile).toHaveAttribute('aria-label', 'Фишка 1, ряд 1, столбец 1')
  await mode.uncheck()
  await expect(tile).toHaveAttribute('aria-label', 'Фишка 1, ряд 2, столбец 2')
  await page.getByRole('button', { name: 'Начать игру' }).click()
  await expect(mode).toHaveCount(0)
  await expect(tile).toHaveAttribute('aria-label', 'Фишка 1, ряд 2, столбец 2')
})

test('цельная картинка открывается до появления кнопок результата', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('?password=test-admin#game-7')
  await page.getByRole('button', { name: 'К календарю' }).click()
  await page.getByRole('button', { name: 'Понятно' }).click()
  await page.getByRole('button', { name: 'Начать игру' }).click()
  await page.locator('[data-number="15"]').tap()
  const picture = page.getByRole('img', { name: /у заснеженного замка/ })
  const replay = page.getByRole('button', { name: 'Сыграть ещё' })
  await expect(picture).toBeVisible()
  await expect(picture).toHaveCSS('animation-duration', '1.1s')
  await picture.evaluate(img => Promise.all(img.getAnimations().map(animation => animation.finished.then(() => undefined))))
  await expect(replay).toBeHidden()
  await expect(replay).toBeVisible()
  await replay.click()
  await expect(picture).toHaveCount(0)
})

test('на открытке седьмого дня прокручивается только подсказка', async ({ page }) => {
  await page.goto('?password=test-admin#postcard-7')
  await page.getByRole('button', { name: 'К календарю' }).click()
  const dialog = page.getByRole('dialog')
  await dialog.locator('figure img').evaluate((img: HTMLImageElement) => img.decode())
  const fits = () => dialog.evaluate(el => el.scrollHeight <= el.clientHeight + 1)
  expect(await fits()).toBe(true)
  await dialog.getByRole('button', { name: 'Показать подсказку к подарку' }).tap()
  const hint = dialog.getByText(/Это ещё одна баночка/)
  for (const [width, height] of [[390, 844], [320, 568], [568, 320], [844, 390], [1280, 720]]) {
    await page.setViewportSize({ width, height })
    expect(await fits(), `${width}×${height}`).toBe(true)
    await expect(hint).toHaveCSS('overflow-y', 'auto')
    expect(await hint.evaluate(el => {
      el.scrollTop = el.scrollHeight
      return el.scrollTop > 0 && el.clientHeight >= 40
    })).toBe(true)
    await expect(dialog.getByText('К карточке дня')).toBeInViewport({ ratio: 1 })
  }
})
