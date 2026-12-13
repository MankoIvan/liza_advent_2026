import type { DayState } from '../../calendar/dayState'
import brassLock from '../../assets/brass-lock.svg'
import { decemberDate } from '../../calendar/dates'
import { days, dayNumbers, type DayNumber } from '../../calendar/days'
import { games } from '../../games/registry'
import { CalendarIcon } from '../CalendarIcon'
import { DayCountdown } from '../DayCountdown'
import { DaySparks } from '../DaySparks'
import * as S from './styles'

type Props = {
  stateForDay: (day: DayNumber) => DayState
  onPlay: (day: number) => void
  onPostcard: (day: number) => void
  onSignOut: () => void
}

export function DayList({ stateForDay, onPlay, onPostcard, onSignOut }: Props) {
  return (
    <S.Page>
      <h1>Дни календаря</h1>
      <S.List>
        {dayNumbers.map(day => {
          const config = days[day]
          const { locked, won, current, ready, postcardAvailable, highlight, countdown, icon } = stateForDay(day)
          const playLabel = !ready ? 'Игра пока недоступна' : won ? `Играть ещё в «${games[config.game].title}»` : 'Играть'
          return (
            <S.Row key={day} data-tour={day === 1 ? 'countdown' : undefined} data-won={won} aria-disabled={locked} aria-current={current ? 'date' : undefined}>
              {highlight && <DaySparks />}
              <S.Day>
                <S.DayHeading>
                  <strong>День {day}</strong>
                  {countdown && <DayCountdown day={day} />}
                </S.DayHeading>
                <span>{decemberDate(day)} декабря</span>
              </S.Day>
              <S.Action disabled={locked || !ready} onClick={() => onPlay(day)} aria-label={`${playLabel}, день ${day}`} title={playLabel}>
                <CalendarIcon name={icon ?? 'game'} />
                {locked && <img src={brassLock} alt="" />}
              </S.Action>
              <S.Action disabled={!postcardAvailable} onClick={() => onPostcard(day)} aria-label={`Открытка, день ${day}`} title="Открытка">
                <CalendarIcon name="postcard" />
                {!postcardAvailable && <img src={brassLock} alt="" />}
              </S.Action>
            </S.Row>
          )
        })}
      </S.List>
      <S.SignOutButton type="button" onClick={onSignOut}>Выйти</S.SignOutButton>
    </S.Page>
  )
}
