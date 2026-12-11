import { useEffect, useRef, useState } from 'react'
import type { PostcardContent } from '../../calendar/days'
import { games, type GameId } from '../../games/registry'
import PostcardMusic from '../../games/melody/PostcardMusic'
import * as S from './styles'

export function Postcard({ description, game }: PostcardContent & { game: GameId }) {
  const { title, postcard: illustration, outro } = games[game]
  const [hintRevealed, setHintRevealed] = useState(false)
  const hintRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    if (hintRevealed) hintRef.current?.focus({ preventScroll: true })
  }, [hintRevealed])

  return (
    <S.Card tabIndex={-1} data-initial-focus>
      {game === 'melody' ? <PostcardMusic /> : <img
        src={illustration.src}
        alt={illustration.alt}
        width={1040}
        height={693}
      />}
      <figcaption>
        <S.Title id="dialog-title">{title}</S.Title>
        <p>{outro}</p>
        <S.Hint>
          <S.Spoiler
            type="button"
            aria-label="Показать подсказку к подарку"
            title="Показать подсказку к подарку"
            disabled={hintRevealed}
            aria-hidden={hintRevealed}
            onClick={() => setHintRevealed(true)}
          />
          <p ref={hintRef} tabIndex={-1} aria-hidden={!hintRevealed}>{description}</p>
        </S.Hint>
      </figcaption>
    </S.Card>
  )
}
