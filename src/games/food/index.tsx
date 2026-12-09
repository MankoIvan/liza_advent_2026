import { GameHeader } from '../../components/GameHeader'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { BackButton } from '../../components/GamePage/styles'
import { Game, Overlay } from '../memory/styles'
import type { GameProps } from '../types'
import { playSound, startMusic } from '../audio'
import { games } from '../registry'
import { advance, dishes, isBadDish, newRound, target } from './game'
import type { Round } from './game'
import * as S from './styles'

type Phase = 'ready' | 'playing' | 'paused' | 'lost'
const suspended: Partial<Record<GameProps['role'], { round: Round; initialBest: number; replay: boolean }>> = {}
const sprites = import.meta.glob<string>('./assets/*.png', { eager: true, import: 'default' })
const sprite = (name: string) => sprites[`./assets/${name}.png`]
let sessionBest = 0

function readBest() {
  try {
    const stored = Number(localStorage.getItem('advent-record-food'))
    if (Number.isSafeInteger(stored)) sessionBest = Math.max(sessionBest, stored)
  } catch { /* Storage is optional. */ }
  return sessionBest
}

export default function FoodGame({ role, completed, onWin, onPostcard }: GameProps) {
  const [round, setRound] = useState(() => suspended[role]?.round ?? newRound())
  const [phase, setPhase] = useState<Phase>(() => suspended[role] ? 'paused' : 'ready')
  const [best, setBest] = useState(readBest)
  const attempt = useRef({ initialBest: suspended[role]?.initialBest ?? best, replay: suspended[role]?.replay ?? completed })
  const live = useRef(round)
  const audio = useRef<AudioContext | null>(null)
  const keys = useRef(new Set<string>())
  const drag = useRef<{ id: number; origin: number; x: number; target: number } | null>(null)
  const pendingX = useRef<number | null>(null)
  const [notice, setNotice] = useState('')
  const playing = phase === 'playing'

  useEffect(() => () => { void audio.current?.close().catch(() => {}) }, [])

  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => setNotice(''), 1800)
    return () => window.clearTimeout(timer)
  }, [notice])

  useLayoutEffect(() => () => {
    if (phase === 'playing' || phase === 'paused') suspended[role] = { round: live.current, ...attempt.current }
    else delete suspended[role]
  }, [phase, role])

  useEffect(() => {
    if (round.score >= target && !completed) onWin()
  }, [round.score, completed, onWin])

  useEffect(() => {
    if (!playing) return
    const stopMusic = audio.current && startMusic(audio.current, 'food')
    let frame: number
    let last = performance.now()
    const pressed = keys.current
    function tick(now: number) {
      const dt = Math.min(64, Math.max(0, now - last))
      last = now
      const previous = live.current
      const direction = Number(pressed.has('ArrowRight')) - Number(pressed.has('ArrowLeft'))
      const next = advance(previous, dt, pendingX.current ?? drag.current?.target ?? previous.x + direction * dt * .085)
      pendingX.current = null
      live.current = next
      setRound(next)
      if (next.score > previous.score) playSound(audio.current, 'good')
      if (next.lives < previous.lives) playSound(audio.current, 'bad')
      if (next.score > previous.score && next.score > readBest()) {
        sessionBest = next.score
        try { localStorage.setItem('advent-record-food', String(sessionBest)) } catch { /* Retain the session record. */ }
        setBest(sessionBest)
      }
      const { replay, initialBest } = attempt.current
      if (!replay && previous.score < target && next.score >= target) setNotice('Открытка твоя!')
      if (replay && previous.score <= initialBest && next.score > initialBest) setNotice('Новый рекорд!')
      if (next.lives === 0) setPhase('lost')
      else frame = requestAnimationFrame(tick)
    }
    function key(event: KeyboardEvent) {
      if (event.altKey || event.metaKey || event.ctrlKey) return
      if (event.key === 'Escape' && event.type === 'keydown') setPhase('paused')
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
      event.preventDefault()
      if (event.type === 'keydown') pressed.add(event.key)
      else pressed.delete(event.key)
    }
    function pause() { setPhase('paused') }
    function visibility() { if (document.hidden) pause() }
    frame = requestAnimationFrame(tick)
    window.addEventListener('keydown', key)
    window.addEventListener('keyup', key)
    window.addEventListener('blur', pause)
    document.addEventListener('visibilitychange', visibility)
    return () => {
      stopMusic?.()
      cancelAnimationFrame(frame)
      pressed.clear()
      drag.current = null
      pendingX.current = null
      window.removeEventListener('keydown', key)
      window.removeEventListener('keyup', key)
      window.removeEventListener('blur', pause)
      document.removeEventListener('visibilitychange', visibility)
    }
  }, [playing])

  function play() {
    try {
      audio.current ??= new AudioContext()
      void audio.current.resume().catch(() => {})
    } catch { /* Audio is optional. */ }
    if (phase !== 'paused') {
      live.current = newRound()
      setRound(live.current)
      attempt.current = { replay: completed, initialBest: readBest() }
    }
    setNotice('')
    setPhase('playing')
  }
  const walking = playing && round.walking > 0 && !round.sad
  const pose = round.sad ? 'sad' : walking ? (Math.floor(round.time / 145) % 2 ? 'step-one' : 'step-two') : 'idle'

  return <Game>
    <GameHeader title={games.food.title} score={<span data-completed={completed}>{completed ? `✓ ${round.score}` : `${round.score} / ${target}`}</span>} record={best || null}
      extra={{ label: 'Жизни', value: <span aria-label={`Жизни: ${round.lives}`}>{'♥'.repeat(round.lives)}{'♡'.repeat(3 - round.lives)}</span> }}
      onPause={playing ? () => setPhase('paused') : undefined} />
    <S.Board aria-label="Игровое поле" onPointerDown={event => {
      if (!playing || !event.isPrimary || event.button !== 0) return
      event.currentTarget.setPointerCapture(event.pointerId)
      drag.current = { id: event.pointerId, origin: event.clientX, x: live.current.x, target: live.current.x }
    }} onPointerMove={event => {
      const gesture = drag.current
      if (gesture?.id === event.pointerId) {
        gesture.target = gesture.x + (event.clientX - gesture.origin) * 100 / event.currentTarget.clientWidth
        pendingX.current = gesture.target
      }
    }} onLostPointerCapture={event => { if (drag.current?.id === event.pointerId) drag.current = null }}>
      {round.drops.map(drop => <S.Dish key={drop.id} data-bad={isBadDish(drop.kind)} src={sprite(dishes[drop.kind][0])} alt={dishes[drop.kind][1]}
        style={{ left: drop.x + '%', top: drop.y + '%' }} />)}
      {phase !== 'lost' && <S.Character src={sprite(pose)} alt="Персонаж" style={{ left: round.x + '%',
        transform: `translateX(-50%) scaleX(${walking ? round.direction : 1})` }} />}
      {notice && playing && <S.Notice role="status">{notice}</S.Notice>}
      {!playing && <Overlay>
        {phase === 'paused' && <h2>Пауза</h2>}
        {phase === 'lost' && <><S.Finished src={sprite('finished')} alt="Сытый и довольный после обеда" /><h2>Обед окончен!</h2><p>Твой счёт — {round.score}.</p></>}
        <BackButton onClick={play}>{phase === 'paused' ? 'Продолжить' : phase === 'lost' ? 'Сыграть ещё' : 'Начать игру'}</BackButton>
        <BackButton disabled={!onPostcard} onClick={() => onPostcard?.(true)}>Открыть открытку</BackButton>
      </Overlay>}
    </S.Board>
    <p>Двигай меня пальцем или стрелками ← →. Лови мои любимые блюда (+10). {completed ? 'Попробуй побить свой рекорд.' : `Набери ${target} очков, чтобы открыть открытку.`} Пропускай блюда с красным сиянием.</p>
  </Game>
}
