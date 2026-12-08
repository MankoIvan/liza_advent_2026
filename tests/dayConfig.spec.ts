import { test, expect } from '@playwright/test'
import { days, dayNumbers } from '../src/calendar/days'
import { games } from '../src/games/registry'
import { untilMoscowMidnight } from '../src/calendar/dates'

test('все 15 дней имеют игру, иллюстрацию и две позиции окна', () => {
  expect(dayNumbers).toEqual(Array.from({ length: 15 }, (_, i) => i + 1))
  for (const day of dayNumbers) {
    const config = days[day]
    expect(games[config.game].title).toBeTruthy()
    expect(config.postcard.title && config.postcard.description && config.postcard.illustration.alt).toBeTruthy()
    for (const position of Object.values(config.window)) {
      expect(position.every(n => n >= 0 && n <= 100)).toBe(true)
    }
  }
})

test('московская полночь меняет день', () => {
  expect(untilMoscowMidnight(new Date('2026-12-16T20:59:59.999Z'))).toBe(1)
  expect(untilMoscowMidnight(new Date('2026-12-16T21:00:00Z'))).toBe(86400000)
})
