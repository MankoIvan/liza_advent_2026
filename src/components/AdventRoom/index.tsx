import type { DayState } from '../../calendar/dayState'
import { useState, type CSSProperties } from 'react'
import room from '../../assets/room.jpg'
import { decemberDate } from '../../calendar/dates'
import { days, dayNumbers, type DayNumber } from '../../calendar/days'
import { CalendarIcon } from '../CalendarIcon'
import { DayCountdown } from '../DayCountdown'
import { DaySparks } from '../DaySparks'
import * as S from './styles'

type Props = {
  currentDay: number | null
  stateForDay: (day: DayNumber) => DayState
  onOpenDay: (day: number) => void
}

export function AdventRoom({ currentDay, stateForDay, onOpenDay }: Props) {
  const [previousDay, setPreviousDay] = useState(currentDay)
  const [opening, setOpening] = useState(false)
  if (previousDay !== currentDay) {
    setPreviousDay(currentDay)
    setOpening(previousDay !== null && currentDay === previousDay + 1
      && window.matchMedia('(prefers-reduced-motion: no-preference)').matches)
  }

  return (
    <S.Root>
      <S.Scene aria-label="Адвент-календарь в гостиной">
        <S.SceneImage
          src={room}
          alt="Зимняя гостиная с камином, ёлкой и подарками"
          width={1536}
          height={1024}
        />
        <S.Windows>
          {dayNumbers.map(day => {
            const { desktop: [x, y], mobile: [mobileX, mobileY] } = days[day].window
            const style = {
              '--x': `${x}%`,
              '--y': `${y}%`,
              '--mx': `${mobileX}%`,
              '--my': `${mobileY}%`,
            } as CSSProperties

            const { locked, won, highlight, countdown, icon } = stateForDay(day)
            if (locked) {
              return (
                <S.WindowButton
                  data-tour={day === 1 ? 'window' : undefined}
                  key={day}
                  type="button"
                  style={style}
                  aria-label={`${decemberDate(day)} декабря, закрыто`}
                  disabled
                >
                  <S.Lock aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor">
                    <path d="M5 7V5a3 3 0 0 1 6 0v2M8 10v2" />
                    <rect x="3.5" y="7" width="9" height="7" rx="1.2" />
                  </S.Lock>
                  {day}
                  {countdown && <DayCountdown day={day} />}
                </S.WindowButton>
              )
            }

            return (
              <S.WindowButton
                data-tour={day === 1 ? 'window' : undefined}
                key={day}
                type="button"
                style={style}
                data-unlocking={highlight && opening ? true : undefined}
                data-state={highlight ? 'today' : won ? 'done' : 'available'}
                aria-label={`${decemberDate(day)} декабря, ${won ? 'игра пройдена' : highlight ? 'сегодня' : 'играть'}`}
                onClick={() => onOpenDay(day)}
              >
                {icon && <CalendarIcon name={icon} />}
                {day}
                {highlight && (
                  <>
                    <small>{decemberDate(day)} дек.</small>
                    <DaySparks />
                    {opening && <Unlock onFinish={() => setOpening(false)} />}
                  </>
                )}
              </S.WindowButton>
            )
          })}
        </S.Windows>
      </S.Scene>
    </S.Root>
  )
}

const burst = Array.from({ length: 28 }, (_, i) => {
  const angle = i * Math.PI / 14
  const radius = 42 + (i * 17 % 43)
  return {
    '--dx': `${Math.cos(angle) * radius}px`,
    '--dy': `${Math.sin(angle) * radius}px`,
    '--delay': `${820 + i % 4 * 24}ms`,
  } as CSSProperties
})

function Unlock({ onFinish }: { onFinish: () => void }) {
  return (
    <S.Unlock aria-hidden="true" onAnimationEnd={event => {
      if (event.target === event.currentTarget) onFinish()
    }}>
      <svg viewBox="0 0 32 40" fill="none">
        <g strokeLinecap="round">
          <path d="M8 20V13a8 8 0 0 1 16 0v7" stroke="#d29a49" strokeWidth="4" />
          <path d="M7 17v-4a9 9 0 0 1 16-5" stroke="#fff2c2" strokeWidth="1.6" />
        </g>
        <path d="M3 18q13-5 26 0v14q0 4-13 6Q3 36 3 32Z" fill="#e6a849" stroke="#ffdc8a" />
        <path d="M5 19q11-4 22 0" stroke="#fff4bf" strokeWidth="2" />
        <path d="M14.6 28a3 3 0 1 1 2.8 0l1.2 5h-5.2Z" fill="#583218" />
      </svg>
      {burst.map((style, i) => <i key={i} style={style} />)}
    </S.Unlock>
  )
}
