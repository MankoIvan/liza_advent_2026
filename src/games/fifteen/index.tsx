import { useEffect, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { GameHeader } from '../../components/GameHeader'
import { EasyModeToggle } from '../../components/EasyModeToggle'
import { BackButton } from '../../components/GamePage/styles'
import { Game, Overlay } from '../boardStyles'
import { games } from '../registry'
import type { GameDifficulty, GameProps } from '../types'
import { blank, shuffle, slide, solved } from './game'
import picture from './assets/board.jpg'
import { Board, FinishedPicture, Tile } from './styles'

type Phase = 'ready' | 'playing' | 'paused' | 'won'
const recordKeys = { normal: 'advent-record-fifteen', easy: 'advent-record-fifteen-admin' }
const sessionBest = new Map<string, number>()

function readBest(recordKey: string) {
  const best = sessionBest.get(recordKey) ?? null
  try {
    const saved = Number(localStorage.getItem(recordKey))
    if (Number.isSafeInteger(saved) && saved > 0) return Math.min(saved, best ?? Infinity)
  } catch { /* Storage is optional. */ }
  return best
}

function saveBest(recordKey: string, total: number) {
  sessionBest.set(recordKey, total)
  try { localStorage.setItem(recordKey, String(total)) } catch { /* Keep the session record. */ }
}

function newBoard(difficulty: GameDifficulty) {
  return difficulty === 'easy' ? slide(solved, 14) : shuffle()
}

export default function Fifteen({ role, completed, onWin, onPostcard }: GameProps) {
  const [difficulty, setDifficulty] = useState<GameDifficulty>(role === 'admin' ? 'easy' : 'normal')
  const recordKey = recordKeys[difficulty]
  const [positions, setPositions] = useState(() => newBoard(difficulty))
  const [phase, setPhase] = useState<Phase>('ready')
  const [moves, setMoves] = useState(0)
  const [best, setBest] = useState(() => readBest(recordKey))
  const [message, setMessage] = useState('')
  const gesture = useRef<{ id: number; x: number; y: number } | null>(null)
  const swiped = useRef(false)

  function changeDifficulty(next: GameDifficulty) {
    setDifficulty(next)
    setPositions(newBoard(next))
    setBest(readBest(recordKeys[next]))
  }

  function pause() {
    gesture.current = null
    setPhase('paused')
  }

  useEffect(() => {
    if (phase !== 'playing') return
    function onKey(event: KeyboardEvent) { if (event.key === 'Escape') pause() }
    function onVisibility() { if (document.hidden) pause() }
    window.addEventListener('keydown', onKey)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [phase])

  function play() {
    if (phase === 'won') {
      setPositions(newBoard(difficulty))
      setMoves(0)
    }
    setPhase('playing')
  }

  function move(tile: number) {
    if (phase !== 'playing') return
    const next = slide(positions, tile)
    if (next === positions) return
    setPositions(next)
    const total = moves + 1
    setMoves(total)
    if (!next.every((cell, index) => cell === index)) return

    const previous = readBest(recordKey)
    const improved = previous === null || total < previous
    if (improved) saveBest(recordKey, total)
    setBest(improved ? total : previous)
    setMessage(!completed ? 'Открытка твоя!' : improved ? 'Новый рекорд!' : 'Картинка собрана!')
    setPhase('won')
    onWin()
  }

  function startSwipe(event: PointerEvent<HTMLButtonElement>) {
    if (!event.isPrimary || event.button !== 0) return
    swiped.current = false
    event.currentTarget.setPointerCapture(event.pointerId)
    gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY }
  }

  function finishSwipe(event: PointerEvent<HTMLButtonElement>, tile: number) {
    const start = gesture.current
    if (!start || start.id !== event.pointerId) return
    gesture.current = null
    const dx = event.clientX - start.x
    const dy = event.clientY - start.y
    if (Math.hypot(dx, dy) < 10) return
    swiped.current = true
    const direction = Math.abs(dx) > Math.abs(dy) ? Math.sign(dx) : Math.sign(dy) * 4
    if (positions[tile] + direction === positions[blank]) move(tile)
  }

  return <Game>
    <GameHeader title={games.fifteen.title} scoreLabel="Ходы" score={moves} record={best}
      onPause={phase === 'playing' ? pause : undefined} />
    <Board data-won={phase === 'won'}>
      {positions.slice(0, blank).map((cell, tile) => (
        <Tile key={tile} data-number={tile + 1} disabled={phase !== 'playing'} aria-hidden={phase === 'won'}
          aria-label={`Фишка ${tile + 1}, ряд ${Math.floor(cell / 4) + 1}, столбец ${cell % 4 + 1}`}
          style={{
            transform: `translate(${cell % 4 * 100}%, ${Math.floor(cell / 4) * 100}%)`,
            backgroundPosition: `${tile % 4 * 100 / 3}% ${Math.floor(tile / 4) * 100 / 3}%`,
          }}
          onPointerDown={startSwipe}
          onPointerCancel={() => { gesture.current = null }}
          onPointerUp={event => finishSwipe(event, tile)}
          onClick={event => { if (!swiped.current || event.detail === 0) move(tile) }} />
      ))}
      {phase === 'won' && <FinishedPicture>
        <img src={picture} alt="Лиза и я у заснеженного замка в рождественских огнях" />
      </FinishedPicture>}
      {phase !== 'playing' && <Overlay>
        {phase === 'won' && <><h2>{message}</h2><p>Ходов — {moves}</p></>}
        {phase === 'paused' && <h2>Пауза</h2>}
        {phase === 'ready' && <EasyModeToggle role={role} difficulty={difficulty} onChange={changeDifficulty} />}
        <BackButton onClick={play}>{phase === 'paused' ? 'Продолжить' : phase === 'won' ? 'Сыграть ещё' : 'Начать игру'}</BackButton>
        <BackButton disabled={!onPostcard} onClick={onPostcard}>Открыть открытку</BackButton>
      </Overlay>}
    </Board>
    <p>Собери картинку по номерам от 1 до 15 слева направо, ряд за рядом. Смахни соседнюю фишку в пустую клетку или коснись её.</p>
  </Game>
}
