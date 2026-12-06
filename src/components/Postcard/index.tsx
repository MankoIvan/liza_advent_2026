import { useState } from 'react'
import type { ReactNode } from 'react'
import postcard from '../../assets/postcard.jpg'
import * as S from './styles'

type Props = {
  hint?: string
  result?: ReactNode
}

export function Postcard({ hint, result }: Props) {
  const [showHint, setShowHint] = useState(false)

  return (
    <>
      <S.Card>
        <img
          src={postcard}
          alt="Еловая ветка, книга и золотая звезда у заснеженного окна"
          width={1040}
          height={693}
        />
        <figcaption>
          <S.Title id="game-page-title">Лиза, с первым снегом!</S.Title>
          <p>Пусть в декабре у тебя будет побольше таких вечеров: можно укутаться в плед, открыть книгу и никуда не спешить.</p>
        </figcaption>
      </S.Card>
      {result}
      {hint ? (
        <S.RewardButton
          type="button"
          aria-expanded={showHint}
          aria-controls="postcard-hint"
          onClick={() => setShowHint(!showHint)}
        >
          Где искать подарок
        </S.RewardButton>
      ) : <S.RewardNote>Подсказка к подарку появится здесь.</S.RewardNote>}
      {hint && <S.RewardNote id="postcard-hint" hidden={!showHint}>{hint}</S.RewardNote>}
    </>
  )
}
