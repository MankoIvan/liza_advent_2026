import { expect, test } from '@playwright/test'
import { dayNumbers, days } from '../src/calendar/days'

test.use({ hasTouch: true })

for (const game of ['food', 'dreams']) {
  const day = dayNumbers.find(number => days[number].game === game)
  if (!day) throw new Error(`Игра ${game} отсутствует в календаре`)

  test(`персонаж сохраняет поворот до отпускания пальца или мыши, день ${day}`, async ({ page }) => {
    await page.goto(`?password=test-user&day=${day}#game-${day}`)
    await page.getByText('К календарю').click()
    await page.getByText('Понятно').click()
    await page.clock.install()
    await page.clock.pauseAt(new Date(Date.now() + 1500))
    await page.getByText('Начать игру').dispatchEvent('click')
    const field = page.getByLabel(game === 'food' ? 'Игровое поле' : /Лиза прыгает/)
    const hero = game === 'food' ? page.getByAltText('Персонаж') : field.locator('svg[x="-26"]').first()
    const box = (await field.boundingBox())!
    const session = await page.context().newCDPSession(page)
    async function touch(type: 'touchStart' | 'touchMove', offset: number) {
      await session.send('Input.dispatchTouchEvent', {
        type, touchPoints: [{ x: box.x + box.width / 2 + offset, y: box.y + box.height * .8 }],
      })
      await page.clock.runFor(48)
    }
    const pose = () => game === 'food' ? hero.getAttribute('src') : hero.locator('image').getAttribute('href')
    const facingLeft = async () => game === 'food'
      ? (await hero.getAttribute('style'))?.includes('scaleX(-1)')
      : (await hero.locator('..').getAttribute('transform'))?.includes('scale(-1 1)')
    const position = async () => (await hero.boundingBox())!.x
    await touch('touchStart', 0)
    await touch('touchMove', 35)
    await page.clock.runFor(250)
    const held = await position()
    const heldPose = await pose()
    expect(heldPose).toMatch(game === 'food' ? /step-/ : /side.png/)
    expect(await facingLeft()).toBe(false)
    for (const delta of [1, -2, 2, -1, 0]) {
      await touch('touchMove', 35 + delta)
      expect(await position()).toBeCloseTo(held, 1)
      expect(await pose()).toBe(heldPose)
      expect(await facingLeft()).toBe(false)
    }
    await touch('touchMove', 26)
    await expect.poll(facingLeft).toBe(true)
    await page.clock.runFor(48)
    expect(await position()).toBeLessThan(held - 5)
    await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
    await page.clock.runFor(16)
    expect(await facingLeft()).toBe(false)
    expect(await pose()).toMatch(game === 'food' ? /idle.png/ : /jump.png/)

    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
    await page.mouse.down()
    await page.mouse.move(box.x + box.width / 2 - 40, box.y + box.height / 2)
    await page.clock.runFor(48)
    await expect.poll(facingLeft).toBe(true)
    await page.mouse.up()
    await page.clock.runFor(16)
    expect(await facingLeft()).toBe(false)
    expect(await pose()).toMatch(game === 'food' ? /idle.png/ : /jump.png/)
  })
}
