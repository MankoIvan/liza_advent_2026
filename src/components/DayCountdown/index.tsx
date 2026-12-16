import { useEffect, useState } from 'react'
import { dayCountdown, dayOpening } from '../../calendar/dates'
import { Timer } from './styles'

export function DayCountdown({ day }: { day: number }) {
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    const refresh = () => setNow(Date.now())
    const timer = window.setInterval(refresh, 1000)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [])

  const remaining = dayCountdown(day, now)
  return remaining && <Timer data-final={dayOpening(day) - now < 60_000} role="timer" aria-label={`До открытия дня ${day}`}>{remaining}</Timer>
}
