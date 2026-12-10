import { GameHeader } from '../../components/GameHeader'
import { EasyModeToggle } from '../../components/EasyModeToggle'
import { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react'
import type { CSSProperties, PointerEvent } from 'react'
import { games } from '../registry'
import type { GameDifficulty, GameProps } from '../types'
import { readSnakeRecord, saveSnakeRecord, subscribeRecord } from './record'
import chocolate from './assets/pingui.jpg'
import soap from './assets/soap.jpg'
import { PrimaryButton } from '../../ui/PrimaryButton'
import { initialGame, itemPoints, stepMs, size, soapLifetime, targets, updateGame } from './game'
import type { Action, Direction, Game } from './game'
import { pose } from './motion'
import { playSound, startMusic } from '../audio'
import * as S from './styles'

const keys: Record<string, Direction> = {
  ArrowUp: 'up', ArrowLeft: 'left', ArrowDown: 'down', ArrowRight: 'right',
}

function position(cell: number): CSSProperties {
  return { left: (cell % size) * 100 / size + '%', top: Math.floor(cell / size) * 100 / size + '%' }
}

export default function SnakeGame({ role, completed, onWin, onPostcard }: GameProps) {
  const [difficulty, setDifficulty] = useState<GameDifficulty>(role === 'admin' ? 'easy' : 'normal')
  const target = targets[difficulty]
  const record = useSyncExternalStore(subscribeRecord, readSnakeRecord)
  const best = record || (completed ? targets.normal : 0)
  const [game, setGame] = useState(initialGame)
  const [pickup, setPickup] = useState<{ cell: number; points: number; length: number } | null>(null)
  const [milestone, setMilestone] = useState('')
  const attempt = useRef({ replay: false, best: 0, celebrated: false })
  const live = useRef(game)
  const clock = useRef({ step: 0, soap: 0 })
  const swipe = useRef<{ id: number; x: number; y: number; direction?: Direction } | null>(null)
  const playing = game.status === 'playing'
  const audio = useRef<AudioContext | null>(null)
  const board = useRef<HTMLDivElement>(null)
  const path = useRef<SVGPathElement>(null)
  const head = useRef<HTMLDivElement>(null)
  const seamHead = useRef<HTMLDivElement>(null)
  const ring = useRef<SVGCircleElement>(null)
  const actionButton = useRef<HTMLButtonElement>(null)
  const pauseButton = useRef<HTMLButtonElement>(null)

  const apply = useCallback((action: Action) => {
    const before = live.current
    const next = updateGame(before, action)
    if (next === before) return
    live.current = next
    setGame(next)
    if (action.type === 'start') clock.current = { step: 0, soap: 0 }
    if (action.type === 'pause') swipe.current = null
    if (action.type === 'start' || action.type === 'pause' || next.status === 'lost') {
      setPickup(null)
      setMilestone('')
    }
    if (action.type !== 'step') return
    if (next.status === 'lost') playSound(audio.current, 'lost')
    if (next.direction !== before.direction) playSound(audio.current, 'turn')
    if (next.score === before.score) return
    const points = next.score - before.score
    const bitter = points < 0
    setPickup({ cell: next.body[0], points, length: next.body.length })
    const run = attempt.current
    if (!run.celebrated && (run.replay ? next.score > run.best : next.score >= target)) {
      run.celebrated = true
      setMilestone(run.replay ? 'Новый рекорд!' : 'Открытка твоя!')
    }
    playSound(audio.current, bitter ? 'bad' : 'good')
    if (bitter) {
      clock.current.soap = 0
      board.current?.animate([
        { boxShadow: 'inset 0 0 0 4px #ed9c91, inset 0 0 48px 12px #a23242aa' },
        { boxShadow: 'inset 0 0 0 0 transparent' },
      ], { duration: 450, easing: 'ease-out' })
    }
  }, [target])

  useEffect(() => {
    if (game.score > best) saveSnakeRecord(game.score)
    if (!completed && game.score >= target) onWin()
  }, [game.score, best, completed, onWin, target])

  const paint = useCallback((state: Game, fraction: number) => {
    const { path: shape, headX, headY } = pose(state, fraction)
    path.current?.setAttribute('d', shape)
    function place(element: HTMLDivElement | null, x: number, y: number) {
      if (element) element.style.transform = `translate(${(x - .5) * 100}%, ${(y - .5) * 100}%)`
    }
    place(head.current, headX, headY)
    const wrapX = headX < .5 ? size : headX > size - .5 ? -size : 0
    const wrapY = headY < .5 ? size : headY > size - .5 ? -size : 0
    place(seamHead.current, wrapX || wrapY ? headX + wrapX : -2, headY + wrapY)
    ring.current?.setAttribute('stroke-dashoffset', String(soapLifetime - state.soapSeconds + clock.current.soap / 1000))
  }, [])

  useLayoutEffect(() => {
    if (game.status === 'ready') paint(game, 0)
  }, [game, paint])

  useEffect(() => {
    if (!playing) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let last = performance.now()
    let frame: number
    function animate(now: number) {
      if (document.hidden) { apply({ type: 'pause' }); return }
      if (live.current.status !== 'playing') return
      const elapsed = Math.min(now - last, stepMs)
      last = now
      const time = clock.current
      time.step += elapsed
      time.soap += elapsed
      if (time.step >= stepMs) {
        time.step -= stepMs
        apply({ type: 'step', random: Math.random() })
      }
      if (time.soap >= 1000) {
        time.soap -= 1000
        apply({ type: 'tickSoap', random: Math.random() })
      }
      const state = live.current
      paint(state, state.status === 'playing' && !reduced.matches ? time.step / stepMs : 0)
      if (state.status === 'playing') frame = requestAnimationFrame(animate)
    }
    function onKey(event: KeyboardEvent) {
      if (event.altKey || event.ctrlKey || event.metaKey) return
      const direction = keys[event.key]
      if (!direction && event.key !== 'Escape') return
      event.preventDefault()
      if (event.repeat) return
      apply(direction ? { type: 'turn', direction } : { type: 'pause' })
    }
    function onHidden() {
      if (document.hidden) apply({ type: 'pause' })
    }
    function onNavigate() {
      apply({ type: 'pause' })
    }
    frame = requestAnimationFrame(animate)
    window.addEventListener('popstate', onNavigate)
    window.addEventListener('keydown', onKey)
    document.addEventListener('visibilitychange', onHidden)
    const stopMusic = audio.current && startMusic(audio.current, 'snake')
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('popstate', onNavigate)
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('visibilitychange', onHidden)
      stopMusic?.()
    }
  }, [playing, apply, paint])

  useEffect(() => () => { void audio.current?.close().catch(() => {}) }, [])
  useEffect(() => {
    if (playing) pauseButton.current?.focus({ preventScroll: true })
    else if (game.status !== 'ready') actionButton.current?.focus({ preventScroll: true })
  }, [game.status, playing])

  function startOrResume() {
    try {
      audio.current ??= new AudioContext()
      void audio.current.resume().catch(() => {})
    } catch { /* Audio is optional. */ }
    if (game.status !== 'paused') attempt.current = { replay: completed, best, celebrated: false }
    apply({ type: game.status === 'paused' ? 'resume' : 'start' })
  }

  function onSwipe(event: PointerEvent<HTMLDivElement>) {
    const gesture = swipe.current
    if (!gesture || gesture.id !== event.pointerId) return
    const dx = event.clientX - gesture.x
    const dy = event.clientY - gesture.y
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 10) return
    const direction = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up')
    if (direction !== gesture.direction) apply({ type: 'turn', direction })
    swipe.current = { id: gesture.id, x: event.clientX, y: event.clientY, direction }
  }

  const face = <S.Face data-direction={game.direction} data-playing={playing} aria-label="Голова змейки" role="img"><span /><span /></S.Face>
  const postcardButton = onPostcard && <S.Secondary type="button" onClick={onPostcard}>Открыть открытку</S.Secondary>
  const overlayTitle = { ready: 'За шоколадками!', paused: 'Пауза', lost: 'Игра окончена', full: 'Поле заполнено!', playing: '' }[game.status]
  return (
    <S.Game>
      <GameHeader title={games.snake.title} record={best || null}
        score={<span data-completed={completed}>{completed && '✓ '}{game.score}{!completed && ` / ${target}`}</span>}
        pauseRef={pauseButton} onPause={playing ? () => apply({ type: 'pause' }) : undefined} />
      <S.Board ref={board} aria-label="Игровое поле" onPointerDown={event => {
        if (!playing || !event.isPrimary || event.button !== 0) return
        event.currentTarget.setPointerCapture(event.pointerId)
        swipe.current = { id: event.pointerId, x: event.clientX, y: event.clientY }
      }} onPointerMove={onSwipe} onPointerUp={event => {
        onSwipe(event)
        if (swipe.current?.id === event.pointerId) swipe.current = null
      }} onLostPointerCapture={event => {
        if (swipe.current?.id === event.pointerId) swipe.current = null
      }}>
        {game.chocolate >= 0 && <S.Cell style={position(game.chocolate)}><img className="sweet" src={chocolate} alt="Kinder Pingui" /></S.Cell>}
        {game.soap >= 0 && <S.Cell style={position(game.soap)}>
          <img className="soap" src={soap} alt="Мыло" />
          {(playing || game.status === 'paused') && (
            <S.Countdown viewBox="0 0 32 32" role="timer" aria-label={`До перемещения мыла: ${game.soapSeconds} с`}>
              <circle ref={ring} cx="16" cy="16" r="15" pathLength={soapLifetime} strokeDasharray={soapLifetime} />
            </S.Countdown>
          )}
        </S.Cell>}
        <S.Body viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
          <defs><pattern id="candy-stripes" width="0.7" height="0.7" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
            <rect width="0.7" height="0.7" fill="#f2debc" /><rect width="0.32" height="0.7" fill="#ac404a" />
          </pattern></defs>
          <path ref={path} stroke="url(#candy-stripes)" strokeWidth=".62" strokeLinecap="round" fill="none" />
        </S.Body>
        <S.Cell ref={head} style={{ top: 0, left: 0 }}>{face}</S.Cell>
        <S.Cell ref={seamHead} style={{ top: 0, left: 0 }} aria-hidden="true">{face}</S.Cell>
        {playing && pickup && <S.Pickup key={pickup.length} style={position(pickup.cell)} data-positive={pickup.points > 0}
          aria-hidden="true" onAnimationEnd={() => setPickup(null)}>
          {pickup.points > 0 ? '+' : '−'}{Math.abs(pickup.points)}
        </S.Pickup>}
        {playing && milestone && <S.Milestone role="status" onAnimationEnd={() => setMilestone('')}>{milestone}</S.Milestone>}
        {!playing && <S.Overlay data-status={game.status} aria-label={overlayTitle}>
          <h2>{overlayTitle}</h2>
          {game.status === 'ready' && <p>{completed ? 'Попробуй побить свой рекорд.' : `Собери ${target} очков, чтобы открыть открытку.`}</p>}
          {game.status === 'lost' && <p>Змейка врезалась в хвост.</p>}
          {(game.status === 'lost' || game.status === 'full') && <p>Твой счёт — {game.score}</p>}
          {game.status === 'ready' && <EasyModeToggle role={role} difficulty={difficulty} onChange={setDifficulty} />}
          <PrimaryButton ref={actionButton} type="button" onClick={startOrResume}>
            {game.status === 'paused' ? 'Продолжить' : game.status === 'ready' ? 'Начать игру' : 'Сыграть ещё'}
          </PrimaryButton>
          {postcardButton}
        </S.Overlay>}
      </S.Board>
      <S.Legend><span><img className="sweet" src={chocolate} alt="Шоколадка" /> +{itemPoints}</span><span><img className="soap" src={soap} alt="Мыло" /> −{itemPoints}</span></S.Legend>
      <p>Поворачивай свайпом или стрелками. Через край можно пройти на другую сторону.</p>
    </S.Game>
  )
}
