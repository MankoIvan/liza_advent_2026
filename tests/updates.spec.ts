import { test, expect, type Page } from '@playwright/test'

const manifest = '**/liza_advent_2026/version.json?*'

async function open(page: Page, hash = '') {
  await page.goto(`?password=test-admin&checkUpdates${hash}`)
  await page.getByRole('button', { name: 'К календарю' }).click()
}

async function startSnake(page: Page) {
  await page.getByText('Понятно').click()
  await page.clock.install({ time: new Date('2026-12-16T19:00:00Z') })
  await page.clock.pauseAt(new Date('2026-12-16T19:00:02Z'))
  await page.getByText('Начать игру').dispatchEvent('click')
  await page.clock.runFor(1000)
}

test('проверяет версию перед полуночью, каждые пять минут и при возврате после ошибки сети', async ({ page }) => {
  let checks = 0
  await page.route(manifest, route => ++checks === 1 ? route.abort() : route.fulfill({ json: { version: 0 } }))
  await page.clock.install({ time: new Date('2026-12-16T20:58:30Z') })
  await page.clock.pauseAt(new Date('2026-12-16T20:58:50Z'))
  await open(page)
  await expect.poll(() => checks).toBe(1)
  await page.clock.runFor(10_000)
  await expect.poll(() => checks).toBe(2)
  await page.clock.fastForward(290_000)
  await expect.poll(() => checks).toBe(3)
  await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')))
  await expect.poll(() => checks).toBe(4)
  await expect(page.getByRole('button', { name: 'Список дней' })).toBeVisible()
})

test('после паузы и открытки обновляется только в списке, сохраняя победу и сессию', async ({ page }) => {
  let version = 0
  let reloads = 0
  page.on('request', request => {
    if (request.isNavigationRequest() && request.url().includes('adventBuild=')) reloads++
  })
  await page.route(manifest, route => route.fulfill({ json: { version } }))
  await open(page, '#list')
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  await button('Играть, день 1').click()
  await startSnake(page)
  await expect(page.getByLabel('Очки')).toHaveText('✓ 10')
  version = 1
  await page.keyboard.press('Escape')
  await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')))
  await page.clock.fastForward(300_000)
  await button('Открыть открытку').click()
  await page.evaluate(() => window.dispatchEvent(new Event('online')))
  await button('К игре').click()
  await expect(button('Продолжить')).toBeVisible()
  expect(reloads).toBe(0)
  await button('К списку дней').click()
  await expect.poll(() => reloads).toBe(1)
  await expect(button('Играть ещё в «Змейка», день 1')).toBeVisible()
  await expect(page).toHaveURL(/checkUpdates.*#list$/)
  expect(await page.evaluate(() => localStorage.getItem('advent-record-snake'))).toBe('10')
  expect(reloads).toBe(1)
})

test('при недоступном хранилище победа в памяти вкладки защищена от обновления', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(window, 'localStorage', {
    get() { throw new Error('unavailable') },
  }))
  let checks = 0
  await page.route(manifest, route => {
    checks++
    return route.fulfill({ json: { version: 1 } })
  })
  await open(page, '#game-1')
  await startSnake(page)
  await page.getByText('В гостиную').click()
  await page.clock.fastForward(300_000)
  await expect(page.getByRole('button', { name: '17 декабря, игра пройдена' })).toBeVisible()
  expect(checks).toBe(0)
})

test('новая версия ждёт окончания анимации в полночь', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-12-16T20:59:40Z') })
  await page.clock.pauseAt(new Date('2026-12-16T20:59:58Z'))
  let version = 1
  await page.route(manifest, route => route.fulfill({ json: { version } }))
  const response = page.waitForResponse(manifest)
  await page.goto('?password=test-user&day=auto&checkUpdates')
  await page.getByText('К календарю').click()
  await response
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.clock.runFor(2000)
  await expect(page.locator('[data-unlocking]')).toBeVisible()
  expect(await page.evaluate(() => sessionStorage.getItem('advent-update-at'))).toBeNull()
  const reload = page.waitForRequest(request => request.isNavigationRequest() && request.url().includes('adventBuild=1'))
  await page.clock.runFor(3000)
  await reload
  version = 0
  await expect(page.getByRole('button', { name: '17 декабря, сегодня' })).toBeVisible()
})
