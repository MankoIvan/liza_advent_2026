import brassLock from '../../assets/brass-lock.svg'
import { decemberDate } from '../../calendar'
import { dayConfig } from '../../dayConfig'
import { gameTitles } from '../../games'
import { CalendarIcon } from '../CalendarIcon'
import { DaySparks } from '../DaySparks'
import * as S from './styles'

type Props = {
  canOpenPostcard: (day: number) => boolean
  availableDay: number
  currentDay: number
  wonDays: ReadonlySet<number>
  onPlay: (day: number) => void
  onPostcard: (day: number) => void
}

export function DayList({ canOpenPostcard, availableDay, currentDay, wonDays, onPlay, onPostcard }: Props) {
  return (
    <S.Page>
      <h1>Дни календаря</h1>
      <S.List>
        {Object.entries(dayConfig).map(([key, config]) => {
          if (!config) return null
          const day = Number(key)
          const locked = day > availableDay
          const won = !locked && wonDays.has(day)
          const postcardLocked = !canOpenPostcard(day)
          const playLabel = won ? `Играть ещё в «${gameTitles[config.game]}»` : 'Играть'
          return (
            <S.Row key={day} aria-disabled={locked} aria-current={day === currentDay ? 'date' : undefined}>
              {day === currentDay && !locked && !won && <DaySparks />}
              <S.Day><strong>День {day}</strong><span>{decemberDate(day)} декабря</span></S.Day>
              <S.Action disabled={locked} onClick={() => onPlay(day)} aria-label={`${playLabel}, день ${day}`} title={playLabel}>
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
    </S.Page>
  )
}
