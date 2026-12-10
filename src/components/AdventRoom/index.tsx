import type { CSSProperties } from 'react'
import room from '../../assets/room.jpg'
import { decemberDate } from '../../calendar/dates'
import { days, dayNumbers } from '../../calendar/days'
import { CalendarIcon } from '../CalendarIcon'
import { DayCountdown } from '../DayCountdown'
import { DaySparks } from '../DaySparks'
import * as S from './styles'

type Props = {
  currentDay: number
  activeDay: number
  showAllGameIcons: boolean
  wonDays: ReadonlySet<number>
  onOpenDay: (day: number) => void
}

export function AdventRoom({ activeDay, currentDay, wonDays, showAllGameIcons, onOpenDay }: Props) {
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

            if (day > activeDay) {
              return (
                <S.WindowButton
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
                  {day === activeDay + 1 && <DayCountdown day={day} />}
                </S.WindowButton>
              )
            }

            const completed = wonDays.has(day)
            const isMain = day === currentDay && !completed

            return (
              <S.WindowButton
                key={day}
                type="button"
                style={style}
                data-state={isMain ? 'today' : completed ? 'done' : 'available'}
                aria-label={`${decemberDate(day)} декабря, ${completed ? 'игра пройдена' : isMain ? 'сегодня' : 'играть'}`}
                onClick={() => onOpenDay(day)}
              >
                {days[day].game !== 'unavailable' && (showAllGameIcons || completed) && <CalendarIcon name={days[day].game} />}
                {day}
                {isMain && (
                  <>
                    <small>{decemberDate(day)} дек.</small>
                    <DaySparks />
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
