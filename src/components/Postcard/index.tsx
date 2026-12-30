import { useEffect, useRef, useState } from 'react'
import type { PostcardContent } from '../../calendar/days'
import { games, type GameId, type Illustration } from '../../games/registry'
import PostcardMusic from '../../games/melody/PostcardMusic'
import { Outro } from '../Outro'
import * as S from './styles'

export function Postcard({ game, ...content }: PostcardContent & { game: GameId; onCoupons?: () => void }) {
  const { title, postcard: illustration, outro } = games[game]
  return <PostcardView game={game} title={title} illustration={illustration} outro={outro} {...content} />
}

type ViewProps = PostcardContent & {
  title: string
  illustration: Illustration
  outro: string
  onCoupons?: () => void
  game?: GameId
  revealed?: boolean
}

export function PostcardView({ title, illustration, outro, description, mapUrl, coupon, onCoupons, game, revealed }: ViewProps) {
  const [shown, setHintRevealed] = useState(false)
  const hintRevealed = revealed ?? shown
  const hintRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    if (shown) hintRef.current?.focus({ preventScroll: true })
  }, [shown])

  const picture = <img data-tour="picture" src={illustration.src} alt={illustration.alt} width={1040} height={693} />

  return (
    <S.Card tabIndex={-1} data-initial-focus>
      {game === 'melody' ? <PostcardMusic /> : game === 'tree' ? <Outro>{picture}</Outro> : picture}
      <figcaption>
        <S.Title id="dialog-title">{title}</S.Title>
        <p>{outro}</p>
        <S.Hint data-tour={hintRevealed ? 'revealed' : 'hint'}>
          <S.Spoiler
            type="button"
            aria-label="Показать подсказку к подарку"
            title="Показать подсказку к подарку"
            disabled={hintRevealed}
            aria-hidden={hintRevealed}
            onClick={() => setHintRevealed(true)}
          />
          <p ref={hintRef} tabIndex={-1} aria-hidden={!hintRevealed}>{description}</p>
          {hintRevealed && mapUrl && (
            <S.HintAction as="a" href={mapUrl} target="_blank" rel="noopener noreferrer">
              Открыть в Яндекс Картах
            </S.HintAction>
          )}
          {hintRevealed && coupon && onCoupons && (
            <S.HintAction type="button" aria-haspopup="dialog" onClick={onCoupons}>Открыть купоны</S.HintAction>
          )}
        </S.Hint>
      </figcaption>
    </S.Card>
  )
}
