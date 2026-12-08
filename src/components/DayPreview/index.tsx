import { games, type GameId } from '../../games/registry'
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
  const { title, intro, preview } = games[game]
  return (
    <>
      <DateText>День {day} · {date} декабря</DateText>
      <h2 id="dialog-title">{title}</h2>
      <S.Picture src={preview.src} alt={preview.alt} width={1200} height={800} />
      <S.Intro>{intro}</S.Intro>
      <S.Actions>
        <PrimaryButton type="button" onClick={onPlay} disabled={game === 'unavailable'} data-initial-focus>
          {game === 'unavailable' ? 'Игра недоступна' : completed ? 'Играть ещё' : 'Играть'}
        </PrimaryButton>
        <S.SecondaryButton type="button" disabled={!onPostcard} onClick={onPostcard}>
          Открыть открытку
          {!onPostcard && (
            <img src={brassLock} alt="" width="24" height="31" />
          )}
        </S.SecondaryButton>
      </S.Actions>
    </>
  )
}
