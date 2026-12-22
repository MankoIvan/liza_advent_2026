import { resultTitle } from '../resultTitle'
import { useGamePause } from '../useGamePause'
import { records } from '../records'
import { GameOverlayActions } from '../../components/GameOverlayActions'
import { GameHeader } from '../../components/GameHeader'
import { EasyModeToggle } from '../../components/EasyModeToggle'
import { useEffect, useRef, useState } from 'react'
import { games } from '../registry'
import type { GameDifficulty, GameProps } from '../types'
import { formatGameTime } from '../time'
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

type Phase = 'ready' | 'playing' | 'paused' | 'won' | 'finished'
const pairCounts = { easy: 2, normal: tiles.length }

export default function MemoryGame({ role, completed, onWin, onPostcard }: GameProps) {
  const [difficulty, setDifficulty] = useState<GameDifficulty>(role === 'admin' ? 'easy' : 'normal')
  const columns = difficulty === 'easy' ? 2 : 4
  const pairCount = pairCounts[difficulty]
  const [attempt, setAttempt] = useState(() => newAttempt(pairCount))
  const [phase, setPhase] = useState<Phase>('ready')
  const [elapsed, setElapsed] = useState(0)
  const [best, setBest] = useState(() => records.memory.read(difficulty))
  const [message, setMessage] = useState('')
  const start = useRef(0)
  const { deck, selected, matched, hideAt } = attempt

  function changeDifficulty(next: GameDifficulty) {
    setDifficulty(next)
    setAttempt(newAttempt(pairCounts[next]))
    setBest(records.memory.read(next))
  }

  function pause() {
    setElapsed(performance.now() - start.current)
    setPhase('paused')
  }

  useEffect(() => {
    if (phase !== 'playing') return
    const clock = window.setInterval(() => setElapsed(performance.now() - start.current), 100)
    return () => window.clearInterval(clock)
  }, [phase])

  useEffect(() => {
    if (phase !== 'playing' || !hideAt) return
    const timer = window.setTimeout(() => {
      setAttempt(current => ({ ...current, selected: [], hideAt: 0 }))
    }, hideAt - (performance.now() - start.current))
    return () => window.clearTimeout(timer)
  }, [phase, hideAt])

  useGamePause(phase === 'playing', pause)

  function play() {
    if (phase === 'won' || phase === 'finished') setAttempt(newAttempt(pairCount))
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
      const result = records.memory.save(Math.floor(time / 100), difficulty)
      setBest(result.best)
      setMessage(resultTitle({ replay: completed, won: true, improved: result.improved }))
      setElapsed(time)
      setPhase('won')
      onWin()
    }
  }

  return (
    <S.Game>
      <GameHeader title={games.memory.title} scoreLabel="Пары" score={`${matched.length / 2} / ${pairCount}`}
        record={best === null ? null : formatGameTime(best, 'tenths')}
        extra={{ label: 'Время', value: formatGameTime(Math.floor(elapsed / 100)) }}
        onPause={phase === 'playing' ? pause : undefined} />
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
            {(phase === 'won' || phase === 'finished') && <><h2>{phase === 'won' ? message : resultTitle({ replay: completed, won: false })}</h2><p>Твоё время — {formatGameTime(Math.floor(elapsed / 100))}</p></>}
            {phase === 'paused' && <h2>Пауза</h2>}
            {phase === 'ready' && <EasyModeToggle role={role} difficulty={difficulty} onChange={changeDifficulty} />}
            <GameOverlayActions phase={phase} onPlay={play} onFinish={() => setPhase('finished')}
              onPostcard={onPostcard} completed={completed}>
              <p>Найди все пары одинаковых картинок. На поле {pairCount === 2 ? 'две пары' : `${pairCount} пар`}.</p>
              <p>Открой две плитки подряд. Если картинки совпадут, они останутся открытыми. Если нет, запомни их места, пока плитки не перевернулись обратно.</p>
              <p>Собери все пары как можно быстрее. Время на паузе не учитывается.</p>
            </GameOverlayActions>
          </S.Overlay>
        )}
      </S.Board>
    </S.Game>
  )
}
