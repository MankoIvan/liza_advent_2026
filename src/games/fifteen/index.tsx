import { resultTitle } from '../resultTitle'
import { useGamePause } from '../useGamePause'
import { records } from '../records'
import { GameOverlayActions } from '../../components/GameOverlayActions'
import { useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { GameHeader } from '../../components/GameHeader'
import { EasyModeToggle } from '../../components/EasyModeToggle'
import { Game, Overlay } from '../boardStyles'
import { games } from '../registry'
import type { GameDifficulty, GameProps } from '../types'
import { blank, shuffle, slide, solved } from './game'
import picture from './assets/board.jpg'
import { Board, FinishedPicture, Tile } from './styles'

type Phase = 'ready' | 'playing' | 'paused' | 'won' | 'finished'
function newBoard(difficulty: GameDifficulty) {
  return difficulty === 'easy' ? slide(solved, 14) : shuffle()
}

export default function Fifteen({ role, completed, onWin, onPostcard }: GameProps) {
  const [difficulty, setDifficulty] = useState<GameDifficulty>(role === 'admin' ? 'easy' : 'normal')
  const [positions, setPositions] = useState(() => newBoard(difficulty))
  const [phase, setPhase] = useState<Phase>('ready')
  const [moves, setMoves] = useState(0)
  const [best, setBest] = useState(() => records.fifteen.read(difficulty))
  const [message, setMessage] = useState('')
  const gesture = useRef<{ id: number; x: number; y: number } | null>(null)
  const swiped = useRef(false)

  function changeDifficulty(next: GameDifficulty) {
    setDifficulty(next)
    setPositions(newBoard(next))
    setBest(records.fifteen.read(next))
  }

  function pause() {
    gesture.current = null
    setPhase('paused')
  }

  useGamePause(phase === 'playing', pause)

  function play() {
    if (phase === 'won' || phase === 'finished') {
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

    const result = records.fifteen.save(total, difficulty)
    setBest(result.best)
    setMessage(resultTitle({ replay: completed, won: true, improved: result.improved }))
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
        {(phase === 'won' || phase === 'finished') && <><h2>{phase === 'won' ? message : resultTitle({ replay: completed, won: false })}</h2><p>Ходов — {moves}</p></>}
        {phase === 'paused' && <h2>Пауза</h2>}
        {phase === 'ready' && <EasyModeToggle role={role} difficulty={difficulty} onChange={changeDifficulty} />}
        <GameOverlayActions phase={phase} onPlay={play} onFinish={() => setPhase('finished')}
          onPostcard={onPostcard} completed={completed}>
          <p>Собери фотографию. Расставь фишки от 1 до 15 слева направо, ряд за рядом. Пустая клетка должна оказаться внизу справа.</p>
          <p>Коснись фишки рядом с пустой клеткой или смахни её в эту клетку. По диагонали ходить нельзя.</p>
          <p>Каждый сдвиг считается за один ход. Чем меньше ходов, тем лучше!</p>
        </GameOverlayActions>
      </Overlay>}
    </Board>
  </Game>
}
