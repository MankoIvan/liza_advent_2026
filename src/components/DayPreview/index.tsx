import brassLock from '../../assets/brass-lock.svg'
import { DateText } from '../CalendarDialog/styles'
import { PrimaryButton } from '../../ui/PrimaryButton'
import * as S from './styles'

type Props = {
  day: number
  gameTitle: string
  date: number
  completed: boolean
  onPlay: () => void
  onPostcard?: () => void
}

export function DayPreview({ gameTitle, day, date, completed, onPlay, onPostcard }: Props) {
  return (
    <>
      <DateText>День {day}</DateText>
      <h2 id="dialog-title">{gameTitle}</h2>
      <DateText>{date} декабря</DateText>
      <S.Actions>
        <PrimaryButton type="button" onClick={onPlay} data-initial-focus>
          {completed ? 'Играть ещё' : 'Играть'}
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
