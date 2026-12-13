import { games, type GameId, type Illustration } from '../../games/registry'
import brassLock from '../../assets/brass-lock.svg'
import { DateText } from '../CalendarDialog/styles'
import { PrimaryButton } from '../../ui/PrimaryButton'
import * as S from './styles'

type Props = {
  day: number
  game: GameId
  date: number
  completed: boolean
  onPlay: () => void
  onPostcard?: () => void
}

export function DayPreview({ game, day, date, completed, onPlay, onPostcard }: Props) {
  return <DayCard {...games[game]} day={day} date={date} completed={completed}
    onPlay={game === 'unavailable' ? undefined : onPlay} onPostcard={onPostcard} />
}

type CardProps = Omit<Props, 'game' | 'onPlay'> & {
  title: string
  intro: string
  preview: Illustration
  onPlay?: () => void
}

export function DayCard({ title, intro, preview, day, date, completed, onPlay, onPostcard }: CardProps) {
  return (
    <>
      <DateText>День {day} · {date} декабря</DateText>
      <h2 id="dialog-title">{title}</h2>
      <S.Picture data-tour="preview" src={preview.src} alt={preview.alt} width={1200} height={800} />
      <S.Intro>{intro}</S.Intro>
      <S.Actions>
        <PrimaryButton data-tour="play" type="button" onClick={onPlay} disabled={!onPlay} data-initial-focus>
          {!onPlay ? 'Игра недоступна' : completed ? 'Играть ещё' : 'Играть'}
        </PrimaryButton>
        <S.SecondaryButton data-tour={onPostcard ? 'won' : 'locked'} type="button" disabled={!onPostcard} onClick={onPostcard}>
          Открыть открытку
          {!onPostcard && (
            <img src={brassLock} alt="" width="24" height="31" />
          )}
        </S.SecondaryButton>
      </S.Actions>
    </>
  )
}
