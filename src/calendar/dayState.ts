import type { AccessRole } from '../access'
import { days, type DayNumber } from './days'

export function getDayState(day: DayNumber, availableDay: number, currentDay: number, wonDays: ReadonlySet<number>, role: AccessRole) {
  const locked = day > availableDay
  const won = !locked && wonDays.has(day)
  const current = day === currentDay
  const game = days[day].game
  const ready = game !== 'unavailable'
  const postcardAvailable = !locked && (role === 'admin' || won)
  return {
    locked, won, current, ready, postcardAvailable,
    highlight: current && !locked && !won,
    countdown: day === availableDay + 1,
    icon: ready && postcardAvailable ? game : null,
  }
}

export type DayState = ReturnType<typeof getDayState>
