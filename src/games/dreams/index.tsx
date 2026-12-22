import { useEffect, useEffectEvent, useRef, useState, type PointerEvent } from 'react'
import { EasyModeToggle } from '../../components/EasyModeToggle'
import { GameHeader } from '../../components/GameHeader'
import { GameOverlayActions } from '../../components/GameOverlayActions'
import { Overlay } from '../boardStyles'
import { records } from '../records'
import { games } from '../registry'
import { resultTitle } from '../resultTitle'
import type { GameDifficulty, GameProps } from '../types'
import { hasHorizontalMovement } from '../pointer'
import { useGamePause } from '../useGamePause'
import flock from './assets/flock.png'
import curls from './assets/curls.png'
import stand from './assets/stand.png'
import crouch from './assets/crouch.png'
import jump from './assets/jump.png'
import side from './assets/side.png'
import { advance, compression, createRound, scoreAtLevel, screenY, sheepX, springHeight, targets, width, type Round, type Steering } from './game'
import { Board, Stage } from './styles'

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

const sheep = [
  [flock, '210 150 550 255'], [flock, '935 155 635 222'],
  [curls, '195 450 585 318'], [curls, '925 170 665 215'],
] as const

// Clip the marks on the original sheets before scaling the pose into its viewport.
const masks = {
  jump: 'polygon(0 14%,100% 14%,100% 78%,54% 78%,54% 75%,42% 75%,42% 78%,0 78%)',
  side: 'polygon(0 13%,59% 13%,65% 20%,100% 20%,100% 83%,0 83%)',
  crouch: 'none',
  stand: 'none',
}

const poses = {
  stand: [stand, '270 90 640 1145', 64],
  crouch: [crouch, '250 240 675 890', 50],
  jump: [jump, '230 181 715 840', 51],
  side: [side, '210 172 760 920', 54],
} as const

function Sky({ night }: { night: number }) {
  return <g opacity={night}>
    <defs>
      <linearGradient id="midnight" x2="0" y2="1">
        <stop stopColor="#0e1542" />
        <stop offset=".58" stopColor="#292760" />
        <stop offset="1" stopColor="#614680" />
      </linearGradient>
      <pattern id="stars" width="141" height="163" patternUnits="userSpaceOnUse">
        <g fill="#ffe1ac">
          <path d="M28 34l1.4 5L34 40l-4.6 1.3L28 46l-1.4-4.7L22 40l4.6-1Z" />
          <circle cx="82" cy="16" r="1.3" /><circle cx="117" cy="102" r="1.6" />
          <circle cx="42" cy="132" r=".9" /><circle cx="63" cy="83" r="1" />
          <circle cx="8" cy="94" r="1.2" /><circle cx="131" cy="52" r=".8" />
        </g>
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#midnight)" />
    <rect width="100%" height="100%" fill="url(#stars)" />
    <path fill="#ffd487" d="M322 26C295 15 288 73 315 71Q326 71 331 57C312 67 305 35 322 26" />
  </g>
}

function Spring({ pressure }: { pressure: number }) {
  return <g transform={`scale(1 ${1 - pressure * .55})`} stroke="#462632" strokeLinejoin="round">
    <path d="M-10 -1H10" strokeWidth="4" strokeLinecap="round" />
    <path d="M-7 -2L7 -5L-7 -8L7 -11L-7 -14" fill="none" strokeWidth="4" />
    <path d="M-7 -2L7 -5L-7 -8L7 -11L-7 -14" fill="none" stroke="#ffdc87" strokeWidth="1.8" />
    <rect x="-13" y={-springHeight} width="26" height="5" rx="2.5" fill="#fa7255" strokeWidth="2" />
  </g>
}

function WoolClouds({ elapsed, size }: { elapsed: number; size: number }) {
  const time = reducedMotion.matches ? .16 : elapsed / 1.65
  return <g data-clouds="" fill="#ffe1c0" stroke="#432634" strokeWidth="1.6">
    {[-.22, .1, -.06].map((offset, i) => {
      const t = (time + i / 3) % 1
      const x = size * offset + 2 * Math.sin(5 * t + i * 2)
      const y = -3 - 29 * t
      const scale = 1.08 - .62 * t
      return <g key={i} opacity={Math.min(1, t * 8, (1 - t) * 4)}
        transform={`translate(${x} ${y}) scale(${scale})`}>
        <path d="M-5 4a4 4 0 0 1 0-8 5 5 0 0 1 9 1 4 4 0 1 1 1 7Q0 6-5 4Z" />
        <path d="M-6 0Q-5-2-3-1" stroke="white" strokeLinecap="round" />
      </g>
    })}
  </g>
}

function Milestone({ round }: { round: Round }) {
  const platform = round.platforms.find(p => p.level > 0 && scoreAtLevel(p.level) % 1000 === 0)
  if (!platform) return null
  const right = platform.x < width / 2
  return <g transform={`translate(0 ${screenY(round, platform.y)})`} fill="#ffdf9e">
    <line x1={right ? 0 : 68} x2={right ? width - 68 : width} stroke="#ffdf9e"
      strokeWidth="2" strokeLinecap="round" strokeDasharray="6 7" opacity=".8" />
    <text x={right ? width - 10 : 10} y="5" textAnchor={right ? 'end' : 'start'}
      fontSize="16" fontWeight="bold" stroke="#201e4b" strokeWidth="3" paintOrder="stroke">
      {scoreAtLevel(platform.level)}
    </text>
  </g>
}

function Scene({ round, ready, facing }: { round: Round; ready: boolean; facing: number }) {
  const { size, x, y } = round
  const pose = ready ? 'stand' : round.crouch > 0 ? 'crouch' : facing ? 'side' : 'jump'
  const [src, viewBox, h] = poses[pose]
  const squash = ready || reducedMotion.matches ? 0 : compression(round)
  const sink = round.boosted ? 7 + springHeight * .55 : 7
  const foot = screenY(round, y) + (round.crouch > 0 ? squash * sink : 0)
  return <svg viewBox="0 0 360 504" aria-label="Лиза прыгает по облакам-овечкам" role="img">
    <Sky night={Math.min(1, round.camera / (round.easy ? 300 : 2200))} />
    <Milestone round={round} />
    {round.platforms.map(p => {
      const opacity = p.vanishedAt === undefined ? 1 :
        reducedMotion.matches ? 0 : 1 - (round.elapsed - p.vanishedAt) / .24
      if (opacity <= 0) return null
      const [sheet, box] = sheep[p.sprite]
      const pressure = p.level === round.landingLevel ? squash : 0
      const center = sheepX(p, round.elapsed)
      const scaleX = (p.flip ? -1 : 1) * (1 + pressure * .1)
      return <g key={p.level} opacity={opacity} transform={`translate(${center} ${screenY(round, p.y) + pressure * 7})`}>
        {p.kind === 'spring' && <Spring pressure={round.boosted ? pressure : 0} />}
        <g data-kind={p.kind} transform={`scale(${scaleX} ${1 - pressure * .22})`}>
          {p.singleUse && <WoolClouds elapsed={round.elapsed} size={size} />}
          <svg x={-size / 2} y="-5" width={size} height={size * .39} viewBox={box} preserveAspectRatio="none">
            <image href={sheet} width="1774" height="887" opacity={p.singleUse ? .65 : 1} />
          </svg>
        </g>
      </g>
    })}
    {[x, x < width / 2 ? x + width : x - width].map((cx, i) =>
      <g key={i} transform={`translate(${cx} ${foot}) scale(${facing < 0 ? -1 : 1} 1)`}>
        <svg x="-26" y={-h} width="52" height={h} viewBox={viewBox}>
          <image style={{ clipPath: masks[pose] }} href={src} width="1199" height="1312" />
        </svg>
      </g>)}
  </svg>
}

type Phase = 'ready' | 'playing' | 'paused' | 'finished'

export default function Dreams({ role, completed, onWin, onPostcard }: GameProps) {
  const [mode, setMode] = useState<GameDifficulty>(role === 'admin' ? 'easy' : 'normal')
  const [phase, setPhase] = useState<Phase>('ready')
  const [round, setRound] = useState(() => createRound(mode))
  const [best, setBest] = useState(() => records.dreams.read(mode))
  const [attempt, setAttempt] = useState({ replay: completed, best })
  const [pointerFacing, setPointerFacing] = useState<number | null>(null)
  const lastPointerX = useRef(0)
  const steering = useRef<Steering>({ direction: 0, destination: null })
  const playing = phase === 'playing'
  const target = targets[mode]
  const won = round.score >= target
  const improved = attempt.best !== null && round.score > attempt.best

  function play() {
    if (phase !== 'paused') {
      setAttempt({ replay: completed, best })
      setRound(createRound(mode))
    }
    setPointerFacing(0)
    setPhase('playing')
  }

  function pause() {
    setPhase('paused')
  }
  useGamePause(playing, pause)

  const tick = useEffectEvent((seconds: number) => {
    if (!playing) return
    const next = { ...round, platforms: [...round.platforms] }
    for (let t = seconds; t > 0; t -= 1 / 120) {
      advance(next, steering.current, Math.min(t, 1 / 120))
    }
    if (next.score > round.score) {
      setBest(records.dreams.save(next.score, mode).best)
      if (!completed && !won && next.score >= target) onWin()
    }
    setRound(next)
    if (next.fallen) setPhase('finished')
  })

  useEffect(() => {
    if (!playing) return
    const input = steering.current
    function steer(event: KeyboardEvent) {
      const dir = event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0
      if (!dir) return
      event.preventDefault()
      if (event.type === 'keydown') {
        setPointerFacing(null)
        input.destination = null
        input.direction = dir
      } else if (input.direction === dir) input.direction = 0
    }
    let last = performance.now()
    let frame: number
    function animate(now: number) {
      tick(Math.min(.08, (now - last) / 1000))
      last = now
      frame = requestAnimationFrame(animate)
    }
    frame = requestAnimationFrame(animate)
    window.addEventListener('keydown', steer)
    window.addEventListener('keyup', steer)
    return () => {
      cancelAnimationFrame(frame)
      input.direction = 0
      input.destination = null
      window.removeEventListener('keydown', steer)
      window.removeEventListener('keyup', steer)
    }
  }, [playing])

  function aim(event: PointerEvent<HTMLDivElement>) {
    if (!playing || !event.isPrimary) return
    const board = event.currentTarget
    if (event.type === 'pointerdown') board.setPointerCapture(event.pointerId)
    if (!board.hasPointerCapture(event.pointerId)) return
    const rect = board.getBoundingClientRect()
    const previousX = event.type === 'pointerdown' ? rect.left + round.x * rect.width / width : lastPointerX.current
    const moved = hasHorizontalMovement(previousX, event.clientX)
    if (event.type === 'pointermove' && !moved) return
    setPointerFacing(moved ? Math.sign(event.clientX - previousX) : 0)
    lastPointerX.current = event.clientX
    steering.current.destination = Math.min(width - 1, Math.max(0, (event.clientX - rect.left) * width / rect.width))
  }

  return <Stage>
    <GameHeader title={games.dreams.title} score={`${round.score} / ${target}`} record={best}
      onPause={playing ? pause : undefined} />
    <Board onPointerDown={aim} onPointerMove={aim} onLostPointerCapture={event => { if (event.isPrimary) setPointerFacing(0) }}>
      <Scene round={round} ready={phase === 'ready'} facing={pointerFacing ?? round.facing} />
      {!playing && <Overlay>
        {phase === 'paused' && <h2>Пауза</h2>}
        {phase === 'finished' && <>
          <h2>{resultTitle({ replay: attempt.replay, won, improved })}</h2>
          <p>Набрано очков — {round.score}</p>
        </>}
        {phase === 'ready' && <EasyModeToggle role={role} difficulty={mode} onChange={next => {
          setMode(next)
          setRound(createRound(next))
          setBest(records.dreams.read(next))
        }} />}
        <GameOverlayActions phase={phase} onPlay={play} onFinish={() => setPhase('finished')}
          onPostcard={onPostcard} completed={completed}>
          <p>Набери {target} очков. Каждый новый уровень даёт 10 очков, включая те, что перепрыгнешь.</p>
          <p>Лиза прыгает сама. Коснись поля под нужной овечкой или веди пальцем влево и вправо. На клавиатуре управляй стрелками ← и →.</p>
          <p>Голубые овечки плывут из стороны в сторону. Если над спинкой поднимаются облачка, овечка исчезнет после одного прыжка. Попади на пружинку в центре спинки, чтобы взлететь на три уровня!</p>
          <p>Приземляйся на овечек сверху. Если упадёшь за нижний край, игра закончится. После победы можешь прыгать дальше ради рекорда!</p>
        </GameOverlayActions>
      </Overlay>}
    </Board>
  </Stage>
}
