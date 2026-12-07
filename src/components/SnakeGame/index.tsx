import { useEffect, useReducer, useRef } from 'react'
import type { CSSProperties } from 'react'
import { Game, gameTitles } from '../../games'
import chocolate from '../../assets/snake/pingui.jpg'
import soap from '../../assets/snake/soap.jpg'
import { PrimaryButton } from '../CalendarDialog/styles'
import { initialGame, size, soapLifetime, target, updateGame } from './game'
import type { Direction } from './game'
import { playSound, startMusic } from './feedback'
import * as S from './styles'

const keys: Record<string, Direction> = {
  ArrowUp: 'up', ArrowLeft: 'left', ArrowDown: 'down', ArrowRight: 'right',
}
function position(cell: number): CSSProperties {
  return { left: (cell % size) * 100 / size + '%', top: Math.floor(cell / size) * 100 / size + '%' }
}

// Draw both ends of a link that crosses a wrapped edge.
function bodyPath(body: number[]) {
  return body.slice(1).map((cell, i) => {
    const x = cell % size + 0.5
    const y = Math.floor(cell / size) + 0.5
    const nextX = body[i] % size + 0.5
    const nextY = Math.floor(body[i] / size) + 0.5
    const dx = nextX - x
    const dy = nextY - y
    if (Math.abs(dx) > 1) return `M${x} ${y}h${-Math.sign(dx)} M${nextX} ${nextY}h${Math.sign(dx)}`
    if (Math.abs(dy) > 1) return `M${x} ${y}v${-Math.sign(dy)} M${nextX} ${nextY}v${Math.sign(dy)}`
    return `M${x} ${y}l${dx} ${dy}`
  }).join(' ')
}

type Props = {
  completed: boolean
  best: number
  onWin: () => void
  onRecord: (score: number) => void
  onPostcard?: () => void
}

export function SnakeGame({ completed, best, onWin, onRecord, onPostcard }: Props) {
  const [game, dispatch] = useReducer(updateGame, undefined, initialGame)
  const swipe = useRef<{ x: number; y: number } | null>(null)
  const playing = game.status === 'playing'
  const audio = useRef<AudioContext | null>(null)
  const board = useRef<HTMLDivElement>(null)
  const previous = useRef(game)

  function start() {
    if (window.AudioContext) {
      try {
        audio.current ??= new AudioContext()
        void audio.current.resume().catch(() => {})
      } catch { /* Audio is optional when the browser disables it. */ }
    }
    dispatch({ type: 'start' })
  }

  useEffect(() => () => { void audio.current?.close().catch(() => {}) }, [])

  useEffect(() => {
    if (playing && audio.current) return startMusic(audio.current)
  }, [playing])

  useEffect(() => {
    if (game.score > best) onRecord(game.score)
    if (!completed && game.score >= target) onWin()
  }, [game.score, best, completed, onRecord, onWin])

  useEffect(() => {
    const last = previous.current
    previous.current = game
    if (last.status !== 'playing' || last.body === game.body) return
    if (last.direction !== game.direction) playSound(audio.current, 'turn')
    if (game.score === last.score) return
    const bitter = game.score < last.score
    playSound(audio.current, bitter ? 'soap' : 'chocolate')
    if (bitter) {
      board.current?.animate([
        { boxShadow: 'inset 0 0 0 4px #ed9c91, inset 0 0 48px 12px #a23242aa' },
        { boxShadow: 'inset 0 0 0 0 transparent, inset 0 0 0 0 transparent' },
      ], { duration: 550, easing: 'ease-out' })
    }
  }, [game])

  useEffect(() => {
    if (!playing) return
    function onKey(event: KeyboardEvent) {
      const direction = keys[event.key]
      if (!direction || event.altKey || event.metaKey || event.ctrlKey) return
      event.preventDefault()
      dispatch({ type: 'turn', direction })
    }
    window.addEventListener('keydown', onKey)
    const timer = window.setInterval(() => dispatch({ type: 'step', random: Math.random() }), 285)
    return () => {
      window.clearInterval(timer)
      window.removeEventListener('keydown', onKey)
    }
  }, [playing])

  useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => dispatch({ type: 'tickSoap', random: Math.random() }), 1000)
    return () => window.clearInterval(timer)
  }, [playing, game.soap])

  return (
    <S.Game data-snake-game>
      <S.Heading><h1 id="game-page-title">{gameTitles[Game.Snake]}</h1><div>
        {completed && <small>Рекорд {best}</small>}
        <output aria-label={completed ? 'Очки, день пройден' : 'Очки'} data-completed={completed}>
          {completed && '✓ '}{game.score}{!completed && ` / ${target}`}
        </output>
      </div></S.Heading>
      <S.Board ref={board} aria-label="Игровое поле" onPointerDown={event => {
        event.currentTarget.setPointerCapture(event.pointerId)
        swipe.current = { x: event.clientX, y: event.clientY }
      }} onPointerCancel={() => { swipe.current = null }} onPointerUp={event => {
        if (!swipe.current) return
        const dx = event.clientX - swipe.current.x
        const dy = event.clientY - swipe.current.y
        swipe.current = null
        if (Math.max(Math.abs(dx), Math.abs(dy)) < 10) return
        const direction = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up')
        dispatch({ type: 'turn', direction })
      }}>
        <S.Cell style={position(game.chocolate)}><img className="sweet" src={chocolate} alt="Kinder Pingui" /></S.Cell>
        <S.Cell style={position(game.soap)}>
          <img className="soap" src={soap} alt="Мыло" />
          {playing && (
            <S.Countdown key={`${game.soap}-${game.soapSeconds}`} viewBox="0 0 32 32" role="timer"
              aria-label={`До перемещения мыла: ${game.soapSeconds} с`}
              style={{ '--elapsed': `${soapLifetime - game.soapSeconds}px` } as CSSProperties}>
              <circle cx="16" cy="16" r="15" pathLength={soapLifetime} strokeDasharray={soapLifetime} />
            </S.Countdown>
          )}
        </S.Cell>
        <S.Body viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
          <defs><pattern id="candy-stripes" width="0.7" height="0.7" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
            <rect width="0.7" height="0.7" fill="#f2debc" /><rect width="0.32" height="0.7" fill="#ac404a" />
          </pattern></defs>
          <path d={bodyPath(game.body)} stroke="url(#candy-stripes)" strokeWidth=".62" strokeLinecap="round" fill="none" />
        </S.Body>
        <S.Cell style={position(game.body[0])}><S.Face data-direction={game.direction} data-playing={playing} aria-label="Голова змейки" role="img"><span /><span /></S.Face></S.Cell>
      </S.Board>
      {!playing && <div>
        {game.status === 'lost' && <p role="status">Ход закончился. Попробуешь ещё?</p>}
        <PrimaryButton type="button" onClick={start}>{game.status === 'lost' ? 'Сыграть ещё' : 'Начать игру'}</PrimaryButton>
      </div>}
      {onPostcard && <S.PostcardButton type="button" onClick={onPostcard}>Открыть открытку</S.PostcardButton>}
      <S.Legend><span><img className="sweet" src={chocolate} alt="Шоколадка" /> +10</span><span><img className="soap" src={soap} alt="Мыло" /> −10</span></S.Legend>
      <p>Поворачивай свайпом или стрелками клавиатуры. Края поля соединены. Берегись хвоста!</p>
    </S.Game>
  )
}
