import type { CSSProperties } from 'react'
import room from '../../assets/room.jpg'
import { calendarTitle, calendarYear, decemberDate, defaultSparkCount, firstDate, windowPositions } from '../../calendar'
import { dayConfig } from '../../dayConfig'
import * as S from './styles'

type Props = {
  activeDay: number
  wonDays: ReadonlySet<number>
  onOpenDay: (day: number) => void
}

const sparks = Array.from({ length: defaultSparkCount }, (_, index) => {
  const angle = 2 * Math.PI * (index + Math.random()) / defaultSparkCount
  const x = Math.cos(angle)
  const y = Math.sin(angle)
  const radius = (42 + Math.random() * 6) / Math.max(Math.abs(x), Math.abs(y))
  const duration = 4 + Math.random() * 3

  return {
    '--spark-x': `${50 + x * radius}%`,
    '--spark-y': `${50 + y * radius}%`,
    '--spark-size': `${7.5 + Math.random() * 7.5}px`,
    '--spark-duration': `${duration}s`,
    '--spark-delay': `-${Math.random() * duration}s`,
  } as CSSProperties
})

export function AdventRoom({ activeDay, wonDays, onOpenDay }: Props) {
  return (
    <S.Root>
      <S.Heading>
        <h1>{calendarTitle}</h1>
        <p>{firstDate}–{decemberDate(windowPositions.length)} декабря <span aria-hidden="true">·</span> {calendarYear}</p>
      </S.Heading>

      <S.Scene aria-label="Адвент-календарь в гостиной">
        <S.SceneImage
          src={room}
          alt="Зимняя гостиная с камином, ёлкой и подарками"
          width={1536}
          height={1024}
        />
        <S.Windows>
          {windowPositions.map(([x, y, mobileX, mobileY], index) => {
            const day = index + 1
            const style = {
              '--x': `${x}%`,
              '--y': `${y}%`,
              '--mx': `${mobileX}%`,
              '--my': `${mobileY}%`,
            } as CSSProperties

            const config = dayConfig[day]
            if (day > activeDay || !config) {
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
                </S.WindowButton>
              )
            }

            const isMain = day === activeDay
            const completed = wonDays.has(day) || config.hint !== undefined

            return (
              <S.WindowButton
                key={day}
                type="button"
                style={style}
                data-state={isMain ? 'today' : completed ? 'done' : 'available'}
                aria-label={`${decemberDate(day)} декабря, игра дня`}
                onClick={() => onOpenDay(day)}
              >
                {day}
                {isMain && (
                  <>
                    <small>{decemberDate(day)} дек.</small>
                    <S.Sparks aria-hidden="true">
                      {sparks.map((style, index) => <span key={index} style={style} />)}
                    </S.Sparks>
                  </>
                )}
              </S.WindowButton>
            )
          })}
        </S.Windows>
      </S.Scene>

      <S.Caption>
        {activeDay === 0 ? (
          <p>Первое окошко откроется {firstDate} декабря.</p>
        ) : (
          <>
            <p>{activeDay} из {windowPositions.length} окошек доступно</p>
            <S.DayButton type="button" onClick={() => onOpenDay(activeDay)}>
              Открыть окошко дня
            </S.DayButton>
          </>
        )}
      </S.Caption>
    </S.Root>
  )
}
