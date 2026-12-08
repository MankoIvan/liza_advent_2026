import { useEffect, useState } from 'react'
import type { AccessRole } from '../access'
import { defaultPreviewDay, getCalendarDays, untilMoscowMidnight } from './dates'
import { dayNumbers } from './days'

export function useCalendarDays(role: AccessRole) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    let timer: number
    function refresh() {
      const date = new Date()
      setNow(date)
      window.clearTimeout(timer)
      timer = window.setTimeout(refresh, untilMoscowMidnight(date))
    }
    function onVisible() {
      if (!document.hidden) refresh()
    }
    timer = window.setTimeout(refresh, untilMoscowMidnight(new Date()))
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [])
  if (role === 'admin') return { currentDay: dayNumbers.length, availableDay: dayNumbers.length }
  const override = import.meta.env.DEV
    ? new URLSearchParams(window.location.search).get('day') ?? String(defaultPreviewDay)
    : null
  return getCalendarDays(now, override)
}
