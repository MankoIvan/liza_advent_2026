import { resultTitle } from '../resultTitle'
import { memo, useCallback, useEffect, useRef, useState } from 'react'
import { EasyModeToggle } from '../../components/EasyModeToggle'
import { GameHeader } from '../../components/GameHeader'
import { GameOverlayActions } from '../../components/GameOverlayActions'
import { Game, Overlay } from '../boardStyles'
import { records } from '../records'
import { games } from '../registry'
import { formatGameTime } from '../time'
import type { GameDifficulty, GameProps } from '../types'
import { useGamePause } from '../useGamePause'
import { generate, lamp, ports, powered, rotate, size } from './game'
import { Board, Tile } from './styles'
import light from './assets/lamp.svg'
import source from './assets/switch.svg'

type Phase = 'ready' | 'playing' | 'paused' | 'won' | 'finished'

function newBoard(difficulty: GameDifficulty) {
  const { board } = generate(difficulty)
  return board.map(mask => ({ mask, initial: mask, turns: 0 }))
}

const directions = ['вверх', 'вправо', 'вниз', 'влево']
const bends: Record<number, string> = {
  3: 'M50 0V25Q50 50 75 50H100',
  6: 'M100 50H75Q50 50 50 75V100',
  12: 'M50 100V75Q50 50 25 50H0',
  9: 'M0 50H25Q50 50 50 25V0',
}
const arms = ['M50 0V50', 'M100 50H50', 'M50 100V50', 'M0 50H50']

function Wire({ initial, turns }: { initial: number; turns: number }) {
  const path = bends[initial] ?? arms.filter((_, i) => initial & ports[i]).join('')
  return <svg viewBox="0 0 100 100" aria-hidden="true" style={{ transform: `rotate(${turns * 90}deg)` }}>
    <g fill="none" strokeLinecap="round">
      <path d={path} stroke="#170e0b" strokeWidth="26" />
      <path d={path} stroke="#69544a" strokeWidth="21" />
      <path d={path} stroke="currentColor" strokeWidth="16" transform="translate(-1 -1)" />
      <path d={path} stroke="#fff9db" opacity=".7" strokeWidth="4" transform="translate(-4 -4)" />
    </g>
    {ports.map((bit, i) => (initial & bit) !== 0 && <g key={bit} transform={`rotate(${90 * i} 50 50)`}>
      <rect x="34" y="2" width="32" height="10" rx="3" fill="#b57a44" stroke="#432311" strokeWidth="2"/>
      <path d="M37 5H62M42 8H49" stroke="#ffe2a5" strokeWidth="3"/>
    </g>)}
  </svg>
}

const Circuit = memo(function Circuit({ cells, active, onTurn }: {
  cells: ReturnType<typeof newBoard>; active: boolean; onTurn: (index: number) => void
}) {
  const connected = powered(cells.map(cell => cell.mask))
  return cells.map(({ mask, initial, turns }, index) => {
    const lit = connected.has(index)
    const exits = directions.filter((_, i) => ports[i] & mask).join(', ')
    const label = index === 0 ? 'Выключатель' : index === lamp ? (lit ? 'Люстра горит' : 'Люстра погашена')
      : `Ряд ${Math.floor(index / size) + 1}, столбец ${index % size + 1}${lit ? ', под током' : ''}`
    return <Tile key={index} type="button" disabled={!active || index === 0 || index === lamp || mask === 15}
      aria-label={`${label}, ${exits}`} data-powered={lit} data-mask={mask} onClick={() => onTurn(index)}>
      <Wire initial={initial} turns={turns} />
      {index === 0 && <img src={source} alt="" />}
      {index === lamp && <img src={light} alt="" />}
    </Tile>
  })
})

function time(ms: number) {
  return formatGameTime(Math.floor(ms / 100))
}

export default function Chandelier({ role, completed, onWin, onPostcard }: GameProps) {
  const [difficulty, setDifficulty] = useState<GameDifficulty>(role === 'admin' ? 'easy' : 'normal')
  const [cells, setCells] = useState(() => newBoard(difficulty))
  const [phase, setPhase] = useState<Phase>('ready')
  const [elapsed, setElapsed] = useState(0)
  const [best, setBest] = useState(() => records.chandelier.read(difficulty))
  const [message, setMessage] = useState('')
  const start = useRef(0)

  useEffect(() => {
    if (phase !== 'playing') return
    const timer = window.setInterval(() => setElapsed(performance.now() - start.current), 100)
    return () => window.clearInterval(timer)
  }, [phase])

  function pause() {
    setElapsed(performance.now() - start.current)
    setPhase('paused')
  }
  useGamePause(phase === 'playing', pause)

  function play() {
    if (phase === 'won' || phase === 'finished') {
      setCells(newBoard(difficulty))
      setElapsed(0)
    }
    start.current = performance.now() - (phase === 'paused' ? elapsed : 0)
    setPhase('playing')
  }

  const turn = useCallback((index: number) => {
    if (phase !== 'playing') return
    const next = [...cells]
    const cell = cells[index]
    next[index] = { ...cell, mask: rotate(cell.mask), turns: cell.turns + 1 }
    setCells(next)
    if (!powered(next.map(tile => tile.mask)).has(lamp)) return

    const tenths = Math.ceil((performance.now() - start.current) / 100)
    const result = records.chandelier.save(tenths, difficulty)
    setElapsed(tenths * 100)
    setBest(result.best)
    setMessage(resultTitle({ replay: completed, won: true, improved: result.improved }))
    setPhase('won')
    onWin()
  }, [cells, completed, difficulty, onWin, phase])

  return <Game>
    <GameHeader title={games.chandelier.title} scoreLabel="Рекорд" score={best === null ? '—' : formatGameTime(best, 'tenths')}
      extra={{ label: 'Время', value: <output aria-label="Время">{time(elapsed)}</output> }}
      onPause={phase === 'playing' ? pause : undefined} />
    <Board data-won={phase === 'won'} role="group" aria-label="Электрическая цепь">
      <Circuit cells={cells} active={phase === 'playing'} onTurn={turn} />
      {phase !== 'playing' && <Overlay>
        {(phase === 'won' || phase === 'finished') && <><h2>{phase === 'won' ? message : resultTitle({ replay: completed, won: false })}</h2><p>Твоё время — {time(elapsed)}</p></>}
        {phase === 'paused' && <h2>Пауза</h2>}
        {phase === 'ready' && <EasyModeToggle role={role} difficulty={difficulty} onChange={next => {
          setDifficulty(next)
          setCells(newBoard(next))
          setBest(records.chandelier.read(next))
        }} />}
        <GameOverlayActions phase={phase} onPlay={play} onFinish={() => setPhase('finished')}
          onPostcard={onPostcard} completed={completed}>
          <p>Соедини выключатель с люстрой непрерывной цепью проводов. Каждое нажатие поворачивает деталь на 90° по часовой стрелке.</p>
          <p>Следи за золотыми проводами. По ним уже идёт ток от выключателя. Соедини их концы с проводами в соседних клетках.</p>
          <p>Как только люстра загорится, таймер остановится. Подключать все детали не нужно. Чем быстрее справишься, тем лучше!</p>
        </GameOverlayActions>
      </Overlay>}
    </Board>
  </Game>
}
