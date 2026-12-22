import { expect, test } from '@playwright/test'
import { dayNumbers, days } from '../src/calendar/days'

for (const day of dayNumbers) {
  const game = days[day].game
  if (game === 'unavailable') continue

  test(`${game} — завершение с паузы и новая попытка`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 })
    await page.goto(`?password=test-user&day=${day}#game-${day}`)
    const button = (name: string) => page.getByRole('button', { name, exact: true })
    const finish = button('Завершить игру')
    const postcard = button('Открыть открытку')
    await button('К календарю').click()
    await button('Понятно').click()
    await expect(finish).toHaveCount(0)
    await button('Начать игру').click()
    await expect(finish).toHaveCount(0)
    await button('Пауза').click()
    await expect(finish).toBeInViewport({ ratio: 1 })
    const below = (await finish.boundingBox())!
    const above = (await postcard.boundingBox())!
    expect(below.y).toBeGreaterThan(above.y + above.height)
    expect(below.width).toBeLessThan(above.width)
    await finish.click()
    await expect(page.getByRole('heading', { name: 'Игра окончена' })).toBeVisible()
    await expect(finish).toHaveCount(0)
    await expect(postcard).toBeDisabled()
    await button('Сыграть ещё').click()
    await expect(button('Пауза')).toBeVisible()
    await expect(finish).toHaveCount(0)
  })
}
