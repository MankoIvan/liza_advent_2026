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
  wonDays: ReadonlySet<number>
  onPlay: (day: number) => void
  onPostcard: (day: number) => void
  onSignOut: () => void
}

export function DayList({ canOpenPostcard, availableDay, currentDay, wonDays, onPlay, onPostcard, onSignOut }: Props) {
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
          const playLabel = unavailable ? 'Игра пока недоступна' : won ? `Играть ещё в «${games[config.game].title}»` : 'Играть'
          return (
            <S.Row key={day} aria-disabled={locked} aria-current={day === currentDay ? 'date' : undefined}>
              {day === currentDay && !locked && !won && <DaySparks />}
              <S.Day>
                <strong>День {day}</strong>
                <span>{decemberDate(day)} декабря</span>
                {day === availableDay + 1 && <DayCountdown day={day} />}
              </S.Day>
              <S.Action disabled={locked || unavailable} onClick={() => onPlay(day)} aria-label={`${playLabel}, день ${day}`} title={playLabel}>
                <CalendarIcon name={won ? config.game : 'game'} />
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
