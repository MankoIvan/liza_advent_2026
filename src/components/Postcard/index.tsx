import type { PostcardContent } from '../../calendar/days'
import { games, type GameId } from '../../games/registry'
import * as S from './styles'

export function Postcard({ title, description, game, giftUrl }: PostcardContent & { game: GameId }) {
  const { postcard: illustration, outro } = games[game]
  return (
    <S.Card tabIndex={-1} data-initial-focus>
      <img
        src={illustration.src}
        alt={illustration.alt}
        width={1040}
        height={693}
      />
      <figcaption>
        <S.Title id="dialog-title">{title}</S.Title>
        <p>{outro}</p>
        <p>{description}</p>
        {giftUrl && <p><a href={giftUrl} target="_blank" rel="noopener noreferrer">Открыть подарок</a></p>}
      </figcaption>
    </S.Card>
  )
}
