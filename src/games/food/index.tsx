import { resultTitle } from '../resultTitle'
import { hasHorizontalMovement } from '../pointer'
import { useGamePause } from '../useGamePause'
import { records } from '../records'
import { GameOverlayActions } from '../../components/GameOverlayActions'
import { GameHeader } from '../../components/GameHeader'
import { EasyModeToggle } from '../../components/EasyModeToggle'
import { useEffect, useRef, useState } from 'react'
import { Game, Overlay } from '../boardStyles'
import type { GameDifficulty, GameProps } from '../types'
import { playSound, startMusic } from '../audio'
import { games } from '../registry'
import { advance, catchY, dishes, isBadDish, newRound, replyDuration, targets } from './game'
import * as S from './styles'

type Phase = 'ready' | 'playing' | 'paused' | 'lost'
const replies = ['Ой-ой!', 'Мой обед!', 'Ну блииин!', 'Мимо рта!', 'Вернись!', 'Эх, Лиза!']
const sprites = import.meta.glob<string>('./assets/*.png', { eager: true, import: 'default' })
const sprite = (name: string) => sprites[`./assets/${name}.png`]
export default function FoodGame({ role, completed, onWin, onPostcard }: GameProps) {
  const [difficulty, setDifficulty] = useState<GameDifficulty>(role === 'admin' ? 'easy' : 'normal')
  const target = targets[difficulty]
  const maxLives = difficulty === 'easy' ? 1 : 3
  const [round, setRound] = useState(() => newRound(maxLives))
  const [phase, setPhase] = useState<Phase>('ready')
  const [best, setBest] = useState(() => records.food.read())
  const [result, setResult] = useState('')
  const attempt = useRef({ initialBest: best, replay: completed })
  const live = useRef(round)
  const audio = useRef<AudioContext | null>(null)
  const keys = useRef(new Set<string>())
  const [pointerFacing, setPointerFacing] = useState<number | null>(null)
  const drag = useRef<{ id: number; origin: number; lastX: number; x: number; target: number } | null>(null)
  const pendingX = useRef<number | null>(null)
  const [notice, setNotice] = useState('')
  const playing = phase === 'playing'

  useEffect(() => () => { void audio.current?.close().catch(() => {}) }, [])

  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => setNotice(''), 1800)
    return () => window.clearTimeout(timer)
  }, [notice])

  useEffect(() => {
    if (round.score >= target && !completed) onWin()
  }, [round.score, completed, onWin, target])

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
      if (next.score > previous.score) setBest(records.food.save(next.score).best)
      const { replay, initialBest } = attempt.current
      if (!replay && previous.score < target && next.score >= target) setNotice('Открытка твоя!')
      if (replay && initialBest !== null && previous.score <= initialBest && next.score > initialBest) setNotice('Новый рекорд!')
      if (next.lives === 0 && !next.replyLeft) {
        setResult(resultTitle({ replay, won: next.score >= target, improved: initialBest !== null && next.score > initialBest }))
        setPhase('lost')
      } else frame = requestAnimationFrame(tick)
    }
    function key(event: KeyboardEvent) {
      if (event.altKey || event.metaKey || event.ctrlKey) return
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
      event.preventDefault()
      if (event.type === 'keydown') {
        setPointerFacing(null)
        pressed.add(event.key)
      } else pressed.delete(event.key)
    }
    function pause() { setPhase('paused') }
    frame = requestAnimationFrame(tick)
    window.addEventListener('keydown', key)
    window.addEventListener('keyup', key)
    window.addEventListener('blur', pause)
    return () => {
      stopMusic?.()
      cancelAnimationFrame(frame)
      pressed.clear()
      drag.current = null
      pendingX.current = null
      window.removeEventListener('keydown', key)
      window.removeEventListener('keyup', key)
      window.removeEventListener('blur', pause)
    }
  }, [playing, target])

  useGamePause(playing, () => setPhase('paused'))

  function play() {
    try {
      audio.current ??= new AudioContext()
      void audio.current.resume().catch(() => {})
    } catch { /* Audio is optional. */ }
    if (phase !== 'paused') {
      live.current = newRound(maxLives)
      setRound(live.current)
      attempt.current = { replay: completed, initialBest: records.food.read() }
    }
    setPointerFacing(0)
    setNotice('')
    setPhase('playing')
  }
  const keyboardFacing = round.time - round.lastStep < 90 ? round.direction : 0
  const facing = playing && !round.sad ? pointerFacing ?? keyboardFacing : 0
  const pose = round.sad ? 'sad' : facing ? (Math.floor(round.lastStep / 145) % 2 ? 'step-one' : 'step-two') : 'idle'
  const replyProgress = 1 - round.replyLeft / replyDuration
  const lives = phase === 'ready' ? maxLives : round.lives

  return <Game>
    <GameHeader title={games.food.title} score={<span data-completed={completed}>{completed ? `✓ ${round.score}` : `${round.score} / ${target}`}</span>} record={best || null}
      extra={{ label: 'Жизни', value: (
        <span role="img" aria-label={`Жизни: ${lives.toLocaleString('ru-RU')}`}>
          {Array.from({ length: maxLives }, (_, index) => (
            <S.Heart key={index} data-fill={lives >= index + 1 ? 'full' : lives > index ? 'half' : 'empty'}>♥</S.Heart>
          ))}
        </span>
      ) }}
      onPause={playing ? () => setPhase('paused') : undefined} />
    <S.Board aria-label="Игровое поле" onPointerDown={event => {
      if (!playing || !event.isPrimary || event.button !== 0) return
      event.currentTarget.setPointerCapture(event.pointerId)
      setPointerFacing(0)
      drag.current = { id: event.pointerId, origin: event.clientX, lastX: event.clientX, x: live.current.x, target: live.current.x }
    }} onPointerMove={event => {
      const gesture = drag.current
      if (gesture?.id === event.pointerId && hasHorizontalMovement(gesture.lastX, event.clientX)) {
        setPointerFacing(Math.sign(event.clientX - gesture.lastX))
        gesture.lastX = event.clientX
        gesture.target = gesture.x + (event.clientX - gesture.origin) * 100 / event.currentTarget.clientWidth
        pendingX.current = gesture.target
      }
    }} onLostPointerCapture={event => {
      if (drag.current?.id !== event.pointerId) return
      drag.current = null
      setPointerFacing(0)
    }}>
      {round.drops.map(drop => <S.Dish key={drop.id} data-bad={isBadDish(drop.kind)} src={sprite(dishes[drop.kind][0])} alt={dishes[drop.kind][1]}
        style={{ left: drop.x + '%', top: drop.y + '%', opacity: drop.y >= catchY ? .7 : 1 }} />)}
      {phase !== 'lost' && <S.Character src={sprite(pose)} alt="Персонаж" style={{ left: round.x + '%',
        transform: `translateX(-50%) scaleX(${facing || 1})` }} />}
      {round.replyLeft > 0 && <S.Reply role="status" style={{
        left: `clamp(3.3em, ${round.replyX}%, 100% - 3.3em)`,
        translate: `0 ${-150 * replyProgress}%`,
        opacity: Math.min(1, (1 - replyProgress) * 4),
      }}>{replies[(round.misses - 1) % replies.length]}</S.Reply>}
      {notice && playing && <S.Notice role="status">{notice}</S.Notice>}
      {!playing && <Overlay>
        {phase === 'paused' && <h2>Пауза</h2>}
        {phase === 'lost' && <><S.Finished src={sprite('finished')} alt="Сытый и довольный после обеда" /><h2>{result}</h2><p>Твой счёт — {round.score}.</p></>}
        {phase === 'ready' && <EasyModeToggle role={role} difficulty={difficulty} onChange={setDifficulty} />}
        <GameOverlayActions phase={phase} onPlay={play} onPostcard={onPostcard} completed={completed}>
          <p>Набери {target} очков. Води пальцем по полю или нажимай стрелки ← и →, чтобы подвести меня под падающее блюдо. Лови его, когда центр блюда пересечёт пунктир.</p>
          <p>Поймаешь любимое блюдо — получишь 10 очков, а еда начнёт падать чуть быстрее. Если любимое блюдо упадёт на пол, потеряешь половинку сердечка.</p>
          <p>Уворачивайся от блюд с красным сиянием. За каждое пойманное потеряешь целое сердечко.</p>
          <p>У тебя {maxLives === 1 ? 'одна жизнь' : 'три жизни'}. После победы можно набирать очки, пока есть жизни.</p>
        </GameOverlayActions>
      </Overlay>}
    </S.Board>
  </Game>
}
