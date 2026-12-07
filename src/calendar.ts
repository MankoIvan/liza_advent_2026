export const calendarTitle = 'Декабрь для Лизы'
export const calendarYear = 2026
export const firstDate = 17

export const defaultPreviewDay = 3
export const defaultSparkCount = 20

// Each row is one day. Coordinates are the center of its window, in percent.
export const windowPositions: ReadonlyArray<
  [desktopX: number, desktopY: number, mobileX: number, mobileY: number]
> = [
  [19, 32, 19, 28],
  [76, 68, 75, 69],
  [56, 52, 49, 54],
  [66, 22, 70, 21],
  [9, 52, 17, 49],
  [36, 23, 41, 19],
  [23, 69, 22, 70],
  [44, 78, 43, 81],
  [86, 36, 86, 34],
  [76, 47, 80, 49],
  [90, 70, 86, 86],
  [58, 82, 61, 89],
  [11, 82, 14, 89],
  [38, 50, 34, 39],
  [51, 21, 60, 34],
]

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
  const total = windowPositions.length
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
