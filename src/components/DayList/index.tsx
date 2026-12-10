import brassLock from '../../assets/brass-lock.svg'
import { decemberDate } from '../../calendar/dates'
import { days, dayNumbers } from '../../calendar/days'
import { games } from '../../games/registry'
import { CalendarIcon } from '../CalendarIcon'
import { DayCountdown } from '../DayCountdown'
import { DaySparks } from '../DaySparks'
import * as S from './styles'

type Props = {
  canOpenPostcard: (day: number) => boolean
  availableDay: number
  currentDay: number
  showAllGameIcons: boolean
  wonDays: ReadonlySet<number>
  onPlay: (day: number) => void
  onPostcard: (day: number) => void
  onSignOut: () => void
}

export function DayList({ canOpenPostcard, availableDay, currentDay, wonDays, showAllGameIcons, onPlay, onPostcard, onSignOut }: Props) {
  return (
    <S.Page>
      <h1>Дни календаря</h1>
      <S.List>
        {dayNumbers.map(day => {
          const config = days[day]
          const locked = day > availableDay
          const won = !locked && wonDays.has(day)
          const postcardLocked = !canOpenPostcard(day)
          const unavailable = config.game === 'unavailable'
          const showGameIcon = !unavailable && (showAllGameIcons || won)
          const playLabel = unavailable ? 'Игра пока недоступна' : won ? `Играть ещё в «${games[config.game].title}»` : 'Играть'
          return (
            <S.Row key={day} data-won={won} aria-disabled={locked} aria-current={day === currentDay ? 'date' : undefined}>
              {day === currentDay && !locked && !won && <DaySparks />}
              <S.Day>
                <S.DayHeading>
                  <strong>День {day}</strong>
                  {day === availableDay + 1 && <DayCountdown day={day} />}
                </S.DayHeading>
                <span>{decemberDate(day)} декабря</span>
              </S.Day>
              <S.Action disabled={locked || unavailable} onClick={() => onPlay(day)} aria-label={`${playLabel}, день ${day}`} title={playLabel}>
                <CalendarIcon name={showGameIcon ? config.game : 'game'} />
                {locked && <img src={brassLock} alt="" />}
              </S.Action>
              <S.Action disabled={postcardLocked} onClick={() => onPostcard(day)} aria-label={`Открытка, день ${day}`} title="Открытка">
                <CalendarIcon name="postcard" />
                {postcardLocked && <img src={brassLock} alt="" />}
              </S.Action>
            </S.Row>
          )
        })}
      </S.List>
      <S.SignOutButton type="button" onClick={onSignOut}>Выйти</S.SignOutButton>
    </S.Page>
  )
}
