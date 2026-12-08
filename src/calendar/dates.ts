import { dayNumbers } from './days'

export const calendarTitle = 'Декабрь для Лизы'
export const calendarYear = 2026
export const firstDate = 17

export const defaultPreviewDay = 3
export function decemberDate(day: number) {
  return firstDate + day - 1
}

const moscowDate = new Intl.DateTimeFormat('en', {
  timeZone: 'Europe/Moscow',
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
})

export function getCalendarDays(now: Date, override: string | null) {
  const total = dayNumbers.length
  if (override !== null && /^\d+$/.test(override) && Number(override) <= total) {
    return { availableDay: Number(override), currentDay: Number(override) }
  }

  const { year, month, day } = Object.fromEntries(
    moscowDate.formatToParts(now).map(({ type, value }) => [type, Number(value)]),
  )
  const currentDay = year === calendarYear && month === 12 && day >= firstDate
    ? day - firstDate + 1 : 0
  return { availableDay: year > calendarYear ? total : currentDay, currentDay }
}

// Moscow is UTC+3 throughout the 2026 calendar.
export function untilMoscowMidnight(now: Date) {
  const dayMs = 24 * 60 * 60 * 1000
  return dayMs - (now.getTime() + 3 * 60 * 60 * 1000) % dayMs
}
