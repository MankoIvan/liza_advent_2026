import { test } from '@playwright/test'
import assert from 'node:assert/strict'
import { dayCountdown, getCalendarDays } from '../src/calendar/dates.ts'

test('calendar', () => {
  for (const [date, availableDay, currentDay] of [
    ['2026-12-16T20:59:59Z', 0, 0],
    ['2026-12-16T21:00:00Z', 1, 1],
    ['2026-12-31T20:59:59Z', 15, 15],
    ['2026-12-31T21:00:00Z', 15, 0],
  ] as const) {
    assert.deepEqual(getCalendarDays(new Date(date), null), { availableDay, currentDay })
  }
  assert.deepEqual(getCalendarDays(new Date(0), '7'), { availableDay: 7, currentDay: 7 })
})

test('отсчёт до московской полуночи включает секунды только в последние сутки', () => {
  const opening = Date.parse('2026-12-16T21:00:00Z')
  assert.equal(dayCountdown(1, opening - 90_060_000), '1 д 1 ч 1 мин')
  assert.equal(dayCountdown(1, opening - 86_400_000), '1 д 0 ч 0 мин')
  assert.equal(dayCountdown(1, opening - 86_399_999), '23 ч 59 мин 59 с')
  assert.equal(dayCountdown(1, opening - 3_600_000), '1 ч 0 мин 0 с')
  assert.equal(dayCountdown(1, opening - 3_599_000), '59 мин 59 с')
  assert.equal(dayCountdown(1, opening - 60_000), '1 мин 0 с')
  assert.equal(dayCountdown(1, opening - 59_000), '59 с')
  assert.equal(dayCountdown(1, opening - 1), '1 с')
  assert.equal(dayCountdown(1, opening), null)
})
