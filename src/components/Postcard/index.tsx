import { useEffect, useRef, useState } from 'react'
import type { PostcardContent } from '../../calendar/days'
import { games, type GameId, type Illustration } from '../../games/registry'
import PostcardMusic from '../../games/melody/PostcardMusic'
import * as S from './styles'

export function Postcard({ description, revealAt, game }: PostcardContent & { game: GameId }) {
  const { title, postcard: illustration, outro } = games[game]
  const [now, setNow] = useState(Date.now)
  const waiting = revealAt !== undefined && now < revealAt

  useEffect(() => {
    if (!waiting) return
    const timer = window.setTimeout(() => setNow(Date.now()), Math.min(revealAt - Date.now(), 86_400_000))
    return () => window.clearTimeout(timer)
  }, [waiting, revealAt, now])

  const hint = waiting ? 'Подсказка появится после 7:00 ☀️' : description
  return <PostcardView title={title} illustration={illustration} outro={outro} description={hint} music={game === 'melody'} />
}

type ViewProps = PostcardContent & {
  title: string
  illustration: Illustration
  outro: string
  music?: boolean
  revealed?: boolean
}

export function PostcardView({ title, illustration, outro, description, music, revealed }: ViewProps) {
  const [shown, setHintRevealed] = useState(false)
  const hintRevealed = revealed ?? shown
  const hintRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    if (shown) hintRef.current?.focus({ preventScroll: true })
  }, [shown])

  return (
    <S.Card tabIndex={-1} data-initial-focus>
      {music ? <PostcardMusic /> : <img
        data-tour="picture"
        src={illustration.src}
        alt={illustration.alt}
        width={1040}
        height={693}
      />}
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
        </S.Hint>
      </figcaption>
    </S.Card>
  )
}
