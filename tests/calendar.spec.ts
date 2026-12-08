import { test } from '@playwright/test'
import assert from 'node:assert/strict'
import { getCalendarDays } from '../src/calendar/dates.ts'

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
