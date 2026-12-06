import { DateText, PrimaryButton } from '../CalendarDialog/styles'
import * as S from './styles'

type Props = {
  gameTitle: string
  date: number
  completed: boolean
  onPlay: () => void
  onGift?: () => void
  onPostcard?: () => void
}

export function DayPreview({ gameTitle, date, completed, onPlay, onGift, onPostcard }: Props) {
  return (
    <>
      <h2 id="dialog-title">{gameTitle}</h2>
      <DateText>{date} декабря</DateText>
      <p>Переверни карточки и найди три пары.</p>
      <S.Actions>
        <PrimaryButton type="button" onClick={onPlay} data-initial-focus>
          {completed ? 'Играть ещё' : 'Играть'}
        </PrimaryButton>
        {onGift && (
          <S.SecondaryButton type="button" onClick={onGift}>Где искать подарок</S.SecondaryButton>
        )}
        {onPostcard && (
          <S.SecondaryButton type="button" onClick={onPostcard}>Открыть открытку</S.SecondaryButton>
        )}
      </S.Actions>
      {!onGift && <DateText>Подсказка к подарку появится здесь.</DateText>}
    </>
  )
}
