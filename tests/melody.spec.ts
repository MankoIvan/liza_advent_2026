import { expect, test } from '@playwright/test'
import { song } from '../src/games/melody/songs'

test('в мелодии 27 нот с ритмом и сбалансированными секторами', () => {
  expect(song.pitches).toHaveLength(27)
  expect(song.beats).toHaveLength(27)
  expect(song.beats.every(n => n > 0)).toBe(true)
  expect(song.sectors).toMatch(/^[1-4]{27}$/)
  expect(song.sectors).not.toMatch(/(.)\1\1/)
  for (const color of '1234') {
    expect([6, 7, 8]).toContain([...song.sectors].filter(n => n === color).length)
  }
})

test('десятый раунд открывает музыкальную открытку, ошибка завершает попытку', async ({ page }) => {
  test.setTimeout(100_000)
  await page.goto('?password=test-user&day=12#game-12')
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  await button('К календарю').click()
  await page.getByRole('button', { name: 'Понятно' }).click()
  await expect(button('Открыть открытку')).toBeDisabled()
  await button('Начать игру').click()
  const pads = page.getByRole('group', { name: 'Музыкальные секторы' }).getByRole('button')
  await page.keyboard.press('Escape')
  await expect(button('Открыть открытку')).toBeDisabled()
  await button('Продолжить').click()
  for (let round = 1; round <= 10; round++) {
    await expect(page.getByLabel('Раунд', { exact: true })).toHaveText(String(round))
    await expect(pads.first()).toBeEnabled({ timeout: 12_000 })
    for (const sector of song.sectors.slice(0, round)) await pads.nth(Number(sector) - 1).click()
  }
  await expect(page.getByLabel('Раунд', { exact: true })).toHaveText('11')
  const notice = page.getByText('Открытка твоя!', { exact: true })
  await expect(notice).toBeVisible()
  await expect(notice).toBeHidden({ timeout: 2500 })
  await expect(button('Открыть открытку')).toHaveCount(0)
  await expect(pads.first()).toBeEnabled({ timeout: 12_000 })
  await pads.nth(Number(song.sectors[0]) % 4).click()
  await expect(page.getByRole('heading', { name: 'Ты победила!' })).toBeVisible()
  await expect(page.getByText('We Wish You a Merry Christmas · Собрано нот — 10 из 27')).toBeVisible()
  await button('Открыть открытку').click()
  const play = button('Воспроизвести мелодию')
  await expect(play).toBeVisible()
  await play.click()
  await button('Приостановить мелодию').click()
  await play.click()
  await expect(button('Приостановить мелодию')).toBeVisible()
  const frames = page.getByRole('dialog').locator('figure img')
  await expect(frames).toHaveCount(4)
  await expect(frames.nth(1)).toHaveAttribute('data-current', 'true')
  await button('К игре').click()
  await expect(button('Сыграть ещё')).toBeVisible()
  expect(await page.evaluate(() => localStorage.getItem('advent-record-melody'))).toBe('10')
})

test('кадры открытки меняются каждые полторы секунды и повторяются по кругу', async ({ page }) => {
  await page.goto('?password=test-admin#game-12')
  await page.getByRole('button', { name: 'К календарю' }).click()
  await page.getByRole('button', { name: 'Понятно' }).click()
  const open = page.getByRole('button', { name: 'Открыть открытку' })
  await expect(open).toBeEnabled()
  await page.clock.install()
  await page.clock.pauseAt(new Date(Date.now() + 5000))
  await open.click()
  const current = page.getByRole('dialog').locator('img[data-current="true"]')
  for (const next of [2, 3, 4, 1]) {
    const before = await current.getAttribute('src')
    await page.clock.runFor(1499)
    await expect(current).toHaveAttribute('src', before!)
    await page.clock.runFor(1)
    await expect(current).toHaveAttribute('src', new RegExp('dance-' + next + '\\.jpg$'))
  }
})

test('в лёгком режиме третья цепочка засчитывает победу и начинается четвёртая', async ({ page }) => {
  await page.goto('?password=test-admin#game-12')
  await page.getByRole('button', { name: 'К календарю' }).click()
  await page.getByRole('button', { name: 'Понятно' }).click()
  await page.getByRole('button', { name: 'Начать игру' }).click()
  const pads = page.getByRole('group', { name: 'Музыкальные секторы' }).getByRole('button')
  for (let round = 1; round <= 3; round++) {
    for (const sector of song.sectors.slice(0, round)) await pads.nth(Number(sector) - 1).click()
  }
  await expect(page.getByText('Открытка твоя!', { exact: true })).toBeVisible()
  await expect(page.getByLabel('Раунд', { exact: true })).toHaveText('4')
  expect(await page.evaluate(() => localStorage.getItem('advent-preview-day-12'))).toBe('won')
})
