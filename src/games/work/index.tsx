import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { EasyModeToggle } from '../../components/EasyModeToggle'
import { GameHeader } from '../../components/GameHeader'
import { GameOverlayActions } from '../../components/GameOverlayActions'
import { Overlay } from '../boardStyles'
import { records } from '../records'
import { games } from '../registry'
import { resultTitle } from '../resultTitle'
import type { GameDifficulty, GameProps } from '../types'
import { useGamePause } from '../useGamePause'
import idle from './assets/idle.png'
import upper from './assets/upper.png'
import lower from './assets/lower.png'
import gift from './assets/gift.svg?raw'
import confluence from './assets/confluence.png'
import task from './assets/task.png'
import { position, rules, schedule, shelves, travelTime, type Drop } from './game'
import { Board, Field, Item, Legend, Player, Reaction, Scene, Shelf, Zone } from './styles'

function wrapping(colors: string) {
  const svg = gift.replace('<svg ', `<svg style="${colors}" `)
  return 'data:image/svg+xml,' + encodeURIComponent(svg)
}

const sprites = {
  jira: task,
  confluence,
  red: wrapping(''),
  green: wrapping('--box:#14a76b;--shade:#086747;--lid:#39d490'),
  purple: wrapping('--box:#9747dd;--shade:#6421a3;--lid:#c17bff'),
}

type Phase = 'ready' | 'playing' | 'paused' | 'finished'

export default function Work({ role, completed, onWin, onPostcard }: GameProps) {
  const [difficulty, setDifficulty] = useState<GameDifficulty>(role === 'admin' ? 'easy' : 'normal')
  const { seconds, target } = rules[difficulty]
  const [phase, setPhase] = useState<Phase>('ready')
  const [best, setBest] = useState(() => records.work.read(difficulty))
  const [attempt, setAttempt] = useState({ replay: completed, best })
  const [drops, setDrops] = useState<Drop[]>([])
  const [elapsed, setElapsed] = useState(0)
  const [lane, setLane] = useState(-1)
  const [caught, setCaught] = useState<number[]>([])
  const start = useRef(0)
  const playing = phase === 'playing'
  const score = caught.length
  const won = score >= target
  const improved = attempt.best !== null && score > attempt.best
  const pose = shelves[lane]

  function play() {
    if (phase !== 'paused') {
      setAttempt({ replay: completed, best })
      setDrops(schedule(difficulty))
      setElapsed(0)
      setCaught([])
      setLane(-1)
    }
    start.current = performance.now() - (phase === 'paused' ? elapsed : 0)
    setPhase('playing')
  }

  function advance() {
    const time = Math.min(performance.now() - start.current, seconds * 1000)
    const hits = drops.filter(d => d.due > elapsed && d.due <= time && d.gift && d.lane === lane)
    if (hits.length) {
      const total = score + hits.length
      setCaught([...caught, ...hits.map(d => d.due)])
      setBest(records.work.save(total, difficulty).best)
      if (!completed && !won && total >= target) onWin()
    }
    setElapsed(time)
    if (time >= seconds * 1000) setPhase('finished')
    return time < seconds * 1000
  }

  function pause() {
    if (advance()) setPhase('paused')
  }
  useGamePause(playing, pause)

  const tick = useEffectEvent(advance)
  useEffect(() => {
    if (!playing) return
    let frame: number
    function update() {
      if (tick()) frame = requestAnimationFrame(update)
    }
    frame = requestAnimationFrame(update)
    return () => cancelAnimationFrame(frame)
  }, [playing])

  function select(index: number) {
    if (playing && advance()) setLane(index)
  }

  return <Field>
    <GameHeader title={games.work.title} scoreLabel="Подарки" score={<span data-completed={won}>{score} / {target}</span>}
      secondary={{ label: 'Задачи', value: `0 / ${target}` }} record={best}
      extra={{ label: 'Время', value: `${seconds - Math.floor(elapsed / 1000)} с` }}
      onPause={playing ? pause : undefined} />
    <Board>
      <Scene aria-hidden="true">
        {shelves.map(({ left, upper, label }, i) =>
          <Shelf key={label} $left={left} $upper={upper} $active={lane === i} />)}
        {[idle, upper, lower].map((src, i) =>
          <Player key={src} src={src} alt="" $left={pose?.left}
            hidden={i !== (!pose ? 0 : pose.upper ? 1 : 2)} />)}
        {drops.map(drop => {
          const t = elapsed - drop.due
          if (t < -travelTime(drop) || t > 1200) return null
          const hit = caught.includes(drop.due)
          if (hit && t > 450) return null
          const { rotation, sinceLanding, ...style } = position(drop, hit ? 0 : t)
          if (sinceLanding >= 0) {
            const progress = sinceLanding / 700
            if (progress >= 1) return null
            return <Reaction key={drop.due} style={{
              ...style, translate: `0 ${-progress * 180}%`, opacity: Math.min(1, (1 - progress) * 2),
            }}>{drop.reaction}</Reaction>
          }
          return <Item key={drop.due} $hit={hit} style={style}>
            {hit ? '+1' : <img style={{ rotate: rotation + 'deg' }} data-task={!drop.gift} data-variant={drop.variant} src={sprites[drop.variant]} alt="" />}
          </Item>
        })}
      </Scene>
      {playing && shelves.map(({ label }, i) =>
        <Zone key={label} aria-label={label} aria-pressed={lane === i}
          onPointerDown={() => select(i)} onClick={event => { if (!event.detail) select(i) }} />)}
      {!playing && <Overlay>
        {phase === 'paused' && <h2>Пауза</h2>}
        {phase === 'finished' && <>
          <h2>{resultTitle({ replay: attempt.replay, won, improved })}</h2>
          <p>Подарков — {score}, задач — 0.<br />Декабрь же! Задачи подождут до января. {won ? 'Пора отдыхать!' : `Лови только подарки — нужно ${target}!`}</p>
        </>}
        {phase === 'ready' && <EasyModeToggle role={role} difficulty={difficulty} onChange={next => {
          setDifficulty(next)
          setBest(records.work.read(next))
        }} />}
        <GameOverlayActions phase={phase} onPlay={play} onPostcard={onPostcard} completed={completed}>
          <p>За {seconds} секунд поймай {target === 1 ? 'один подарок и одну задачу' : '7 подарков и 7 задач'}.</p>
          <Legend>
            <dt>Подарки</dt>
            <dd>
              <img src={sprites.red} alt="Красный подарок" />
              <img src={sprites.green} alt="Зелёный подарок" />
              <img src={sprites.purple} alt="Фиолетовый подарок" />
            </dd>
            <dt>Задачи</dt>
            <dd>
              <img src={sprites.jira} alt="Jira" />
              <img src={sprites.confluence} alt="Confluence" />
            </dd>
          </Legend>
          <p>Нажми на полку, пока предмет с неё не упал. Лиза подставит руки и будет ждать, пока ты не выберешь другую полку.</p>
          <p>Можно нажать и на сам предмет. За промахи очки не снимаются.</p>
        </GameOverlayActions>
      </Overlay>}
    </Board>
    {playing && <strong role="status">{won ? 'Открытка твоя!' : 'Нажми на нужную полку'}</strong>}
  </Field>
}
