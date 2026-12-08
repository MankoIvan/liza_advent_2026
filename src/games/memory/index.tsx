import { games } from '../registry'
import type { GameProps } from '../types'
import { readMemoryRecord, saveMemoryRecord } from './record'
import { useEffect, useState } from 'react'
import { BackButton, Title } from '../../components/GamePage/styles'
import { MemoryTimes } from './MemoryTimes'
import * as S from './styles'

const symbols = [
  { glyph: '✷', name: 'звезда' },
  { glyph: '❄', name: 'снежинка' },
  { glyph: '♡', name: 'сердце' },
]

function shuffleDeck() {
  const deck = [...symbols, ...symbols]
  for (let index = deck.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1))
    const card = deck[index]
    deck[index] = deck[other]
    deck[other] = card
  }
  return deck
}

export default function MemoryGame({ onWin, onPostcard }: GameProps) {
  const [bestTime, setBestTime] = useState(readMemoryRecord)
  const [isRecord, setIsRecord] = useState(false)
  const [deck] = useState(shuffleDeck)
  const [selected, setSelected] = useState<number[]>([])
  const [matched, setMatched] = useState<number[]>([])
  const [startedAt, setStartedAt] = useState<number | null>(null)
  const [elapsed, setElapsed] = useState(0)

  useEffect(() => {
    if (startedAt === null) return
    const timer = window.setInterval(() => {
      setElapsed(Math.floor((performance.now() - startedAt) / 100))
    }, 100)
    return () => window.clearInterval(timer)
  }, [startedAt])

  useEffect(() => {
    if (selected.length !== 2) return
    const timer = window.setTimeout(() => setSelected([]), 650)
    return () => window.clearTimeout(timer)
  }, [selected])

  function reveal(index: number, pressedAt: number) {
    if (selected.length === 2 || selected.includes(index) || matched.includes(index)) return

    if (startedAt === null) setStartedAt(pressedAt)

    const [first] = selected
    if (first !== undefined && deck[first] === deck[index]) {
      const nextMatched = [...matched, first, index]
      setMatched(nextMatched)
      setSelected([])
      if (nextMatched.length === deck.length) {
        const finalTime = Math.floor((pressedAt - (startedAt ?? pressedAt)) / 100)
        setStartedAt(null)
        setElapsed(finalTime)
        const result = saveMemoryRecord(finalTime)
        setBestTime(result.best)
        setIsRecord(result.isRecord)
        onWin()
      }
    } else {
      setSelected([...selected, index])
    }
  }

  return (
    <>
      <Title id="game-page-title">{games.memory.title}</Title>
      <S.Instructions>Переворачивай по две карточки и найди все три пары.</S.Instructions>
      <MemoryTimes elapsed={elapsed} best={bestTime} isRecord={isRecord} />
      <S.Board>
        {deck.map((symbol, index) => {
          const isMatched = matched.includes(index)
          const isOpen = isMatched || selected.includes(index)
          return (
            <S.Card
              key={index}
              type="button"
              data-open={isOpen}
              data-matched={isMatched}
              aria-label={isOpen ? `Карточка ${index + 1}: ${symbol.name}` : `Открыть карточку ${index + 1}`}
              aria-disabled={isOpen || selected.length === 2}
              onClick={(event) => reveal(index, event.timeStamp)}
            >
              {isOpen ? symbol.glyph : '✧'}
            </S.Card>
          )
        })}
      </S.Board>
      <S.Status role="status">
        {selected.length === 2 ? 'Карточки разные.' : `Найдено ${matched.length / 2} из ${symbols.length} пар`}
      </S.Status>
      {onPostcard && (
        <BackButton type="button" onClick={() => onPostcard()}>Открыть открытку</BackButton>
      )}
    </>
  )
}
