import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { games } from '../registry'
import type { GameProps } from '../types'
import { BackButton, Title } from '../../components/GamePage/styles'
import { MemoryTimes } from './MemoryTimes'
import { formatMemoryTime, readMemoryRecord, saveMemoryRecord } from './record'
import * as S from './styles'

const tiles = [
  ['chihuahua', 'чихуахуа'],
  ['cat', 'серый кот'],
  ['fan', 'девушка с веером'],
  ['castle', 'девушка в шляпе с ушками'],
  ['castle-couple', 'пара у замка'],
  ['sunglasses', 'пара в тёмных очках'],
  ['sunhat', 'девушка в панаме'],
  ['dog-portrait', 'мужчина с чихуахуа'],
  ['festive-hats', 'пара в праздничных шапках'],
  ['lake', 'пара у озера'],
  ['tower', 'мужчина на фоне башни'],
  ['pineapple', 'мужчина с напитком в ананасе'],
].map(([file, name]) => ({ name, src: new URL(`./assets/${file}.jpg`, import.meta.url).href }))

function newAttempt(pairCount: number) {
  const pairs = tiles.slice(0, pairCount)
  const deck = [...pairs, ...pairs]
  for (let index = deck.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1))
    const card = deck[index]
    deck[index] = deck[other]
    deck[other] = card
  }
  return { deck, selected: [] as number[], matched: [] as number[], hideAt: 0 }
}

type Phase = 'ready' | 'playing' | 'paused' | 'won'
let suspended: { attempt: ReturnType<typeof newAttempt>; elapsed: number } | null = null

export default function MemoryGame({ role, completed, onWin, onPostcard }: GameProps) {
  const columns = role === 'admin' ? 2 : 4
  const pairCount = role === 'admin' ? 2 : tiles.length
  const saved = suspended?.attempt.deck.length === pairCount * 2 ? suspended : null
  const [attempt, setAttempt] = useState(() => saved?.attempt ?? newAttempt(pairCount))
  const [phase, setPhase] = useState<Phase>(saved ? 'paused' : 'ready')
  const [elapsed, setElapsed] = useState(saved?.elapsed ?? 0)
  const [best, setBest] = useState(() => readMemoryRecord(role))
  const [message, setMessage] = useState('')
  const start = useRef(0)
  const { deck, selected, matched, hideAt } = attempt

  useLayoutEffect(() => {
    return () => {
      if (phase === 'playing' || phase === 'paused') {
        suspended = { attempt, elapsed: phase === 'playing' ? performance.now() - start.current : elapsed }
      } else {
        suspended = null
      }
    }
  }, [attempt, phase, elapsed])

  function pause() {
    setElapsed(performance.now() - start.current)
    setPhase('paused')
  }

  useEffect(() => {
    if (phase !== 'playing') return
    const clock = window.setInterval(() => setElapsed(performance.now() - start.current), 100)
    function onKey(event: KeyboardEvent) { if (event.key === 'Escape') pause() }
    function onVisibility() { if (document.hidden) pause() }
    window.addEventListener('keydown', onKey)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      window.clearInterval(clock)
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [phase])

  useEffect(() => {
    if (phase !== 'playing' || !hideAt) return
    const timer = window.setTimeout(() => {
      setAttempt(current => ({ ...current, selected: [], hideAt: 0 }))
    }, hideAt - (performance.now() - start.current))
    return () => window.clearTimeout(timer)
  }, [phase, hideAt])

  function play() {
    if (phase === 'won') setAttempt(newAttempt(pairCount))
    const offset = phase === 'paused' ? elapsed : 0
    start.current = performance.now() - offset
    setElapsed(offset)
    setPhase('playing')
  }

  function reveal(index: number, pressedAt: number) {
    if (phase !== 'playing' || hideAt || selected.includes(index) || matched.includes(index)) return
    const time = pressedAt - start.current
    const [first] = selected
    if (first === undefined || deck[first] !== deck[index]) {
      setAttempt({ ...attempt, selected: [...selected, index], hideAt: first === undefined ? 0 : time + 650 })
      return
    }
    const next = [...matched, first, index]
    setAttempt({ ...attempt, selected: [], matched: next })
    if (next.length === deck.length) {
      const result = saveMemoryRecord(role, Math.floor(time / 100))
      setBest(result.best)
      setMessage(!completed ? 'Открытка твоя!' : result.isRecord ? 'Новый рекорд!' : 'Все пары найдены!')
      setElapsed(time)
      setPhase('won')
      onWin()
    }
  }

  return (
    <S.Game>
      <Title id="game-page-title">{games.memory.title}</Title>
      <S.Header>
        <S.Pairs aria-label="Найдено пар">Пары: {matched.length / 2} / {pairCount}</S.Pairs>
        <MemoryTimes elapsed={Math.floor(elapsed / 100)} best={best} />
        {phase === 'playing' && <BackButton onClick={pause}>Пауза</BackButton>}
      </S.Header>
      <S.Board $columns={columns} data-won={phase === 'won'}>
        {deck.map(({ src, name }, index) => {
          const found = matched.includes(index)
          const open = found || selected.includes(index)
          return (
            <S.Card key={index} data-open={open} data-matched={found}
              style={phase === 'won' ? { animationDelay: `${180 + Math.floor(index / columns) * 55}ms` } : undefined}
              aria-label={open ? `Карточка ${index + 1}: ${name}` : `Открыть карточку ${index + 1}`}
              disabled={phase !== 'playing' || open || Boolean(hideAt)} onClick={event => reveal(index, event.timeStamp)}>
              <span aria-hidden="true"><img src={src} alt="" draggable={false} /></span>
            </S.Card>
          )
        })}
        {phase !== 'playing' && (
          <S.Overlay>
            {phase === 'won' && <><h2>{message}</h2><p>Твоё время — {formatMemoryTime(Math.floor(elapsed / 100))}</p></>}
            {phase === 'paused' && <h2>Пауза</h2>}
            <BackButton onClick={play}>{phase === 'paused' ? 'Продолжить' : phase === 'won' ? 'Сыграть ещё' : 'Начать игру'}</BackButton>
            <BackButton disabled={!onPostcard} onClick={() => onPostcard?.(phase === 'paused' ? true : undefined)}>Открыть открытку</BackButton>
          </S.Overlay>
        )}
      </S.Board>
      <p>Открывай по две плитки и запоминай картинки. Найди {role === 'admin' ? 'обе пары' : 'все 12 пар'}.</p>
    </S.Game>
  )
}
