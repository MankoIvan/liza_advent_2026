import { test, expect } from '@playwright/test'
import type { Page } from '@playwright/test'

async function enter(page: Page, role: 'admin' | 'user', hash: string) {
  await page.goto(`?password=test-${role}&day=3${hash}`)
  await page.getByRole('button', { name: 'К календарю' }).click()
}

test('каталог открывает нужную игру, админ смотрит открытку и возвращается в список', async ({ page }) => {
  await enter(page, 'admin', '#list')
  await page.getByRole('button', { name: 'Играть, день 1', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Змейка' })).toBeVisible()
  await page.getByRole('button', { name: 'Открыть открытку' }).click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.getByRole('button', { name: 'Закрыть' }).click()
  await expect(page).toHaveURL(/#list$/)
  expect(await page.evaluate(() => localStorage.getItem('advent-preview-day-1'))).toBeNull()
  await page.getByRole('button', { name: 'Играть, день 2', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Найди пару' })).toBeVisible()
})

test('старая локальная победа сразу открывает открытку внутри повторной игры', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('advent-preview-day-2', 'won'))
  await enter(page, 'user', '#game-2')
  await page.getByRole('button', { name: 'Открыть открытку' }).click()
  await expect(page).toHaveURL(/#postcard-2$/)
  await expect(page.getByRole('dialog')).toContainText('Посмотри под пледом на кресле.')
})

test('победа в браузере не открывает будущий день раньше даты', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('advent-preview-day-4', 'won'))
  await enter(page, 'user', '#list')
  await expect(page.getByRole('button', { name: 'Открытка, день 4', exact: true })).toBeDisabled()
})

test('победа в парах открывает открытку и сохраняет рекорд между партиями без хранилища', async ({ page }) => {
  await page.addInitScript(() => {
    Math.random = () => 0.9999
    Object.defineProperty(window, 'localStorage', { get() { throw Error('Хранилище отключено') } })
  })
  await enter(page, 'user', '#game-2')
  const postcard = page.getByRole('button', { name: 'Открыть открытку' })
  await expect(postcard).toHaveCount(0)
  for (const index of [1, 4, 2, 5, 3, 6]) {
    await page.getByRole('button', { name: `Открыть карточку ${index}` }).click()
  }
  await expect(page.getByText('Новый рекорд')).toBeVisible()
  await postcard.click()
  await page.getByRole('button', { name: 'К карточке дня' }).click()
  await page.getByRole('button', { name: 'Играть ещё' }).click()
  await expect(postcard).toBeVisible()
  await expect(page.locator('dt').filter({ hasText: 'Рекорд' }).locator('+ dd')).toHaveText(/\d+:\d\d,\d/)
})

test('старая победа в змейке без записи рекорда сохраняет достигнутую цель', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('advent-preview-day-1', 'won'))
  await enter(page, 'user', '#game-1')
  await expect(page.getByText('Рекорд 100')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Открыть открытку' })).toBeVisible()
})
