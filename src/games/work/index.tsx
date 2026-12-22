import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { EasyModeToggle } from '../../components/EasyModeToggle'
import { GameHeader } from '../../components/GameHeader'
import { GameOverlayActions } from '../../components/GameOverlayActions'
import { PrimaryButton } from '../../ui/PrimaryButton'
import { Overlay, Reaction } from '../boardStyles'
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
import { Board, Deflection, Field, Item, Legend, Player, Scene, Shelf, TaskCount, Zone } from './styles'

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

const replies = ['На январь!', 'Отказываюсь!', 'После праздников!', 'Я в отпуске!']

type Phase = 'break' | 'ready' | 'playing' | 'paused' | 'finished'

export default function Work({ role, completed, onWin, onPostcard }: GameProps) {
  const [difficulty, setDifficulty] = useState<GameDifficulty>(role === 'admin' ? 'easy' : 'normal')
  const { seconds, target, pace, taskLimit } = rules[difficulty]
  const [phase, setPhase] = useState<Phase>('ready')
  const [best, setBest] = useState(() => records.work.read(difficulty))
  const [attempt, setAttempt] = useState({ replay: completed, best })
  const [drops, setDrops] = useState<Drop[]>([])
  const [elapsed, setElapsed] = useState(0)
  const [lane, setLane] = useState(-1)
  const [caught, setCaught] = useState<Drop[]>([])
  const [deflected, setDeflected] = useState<Drop[]>([])
  const start = useRef(0)
  const playing = phase === 'playing'
  const score = caught.filter(drop => drop.gift).length
  const tasks = caught.length - score
  const won = score >= target
  const cancelled = tasks >= taskLimit || won
  const taskScore = `${tasks} / ${target}`
  const goal = target === 1 ? 'один подарок' : '7 подарков'
  const improved = attempt.best !== null && score > attempt.best
  const pose = shelves[lane]

  function play() {
    if (phase === 'ready' || phase === 'finished') {
      setAttempt({ replay: completed, best })
      setDrops(schedule(difficulty))
      setElapsed(0)
      setCaught([])
      setDeflected([])
      setLane(-1)
    }
    start.current = performance.now() - (phase === 'paused' || phase === 'break' ? elapsed : 0)
    setPhase('playing')
  }

  function advance() {
    const time = Math.min(performance.now() - start.current, seconds * 1000)
    const hits: Drop[] = []
    let gifts = score
    let taskCount = tasks
    for (const drop of drops) {
      if (drop.due <= elapsed || drop.due > time || drop.lane !== lane) continue
      if (!drop.gift && (taskCount >= taskLimit || gifts >= target)) {
        setDeflected(previous => [...previous, drop])
        continue
      }
      hits.push(drop)
      if (drop.gift) {
        gifts++
        setBest(records.work.save(gifts, difficulty).best)
        if (!completed && gifts === target) onWin()
      } else if (++taskCount === taskLimit) {
        setCaught([...caught, ...hits])
        setElapsed(drop.due)
        setPhase('break')
        return false
      }
    }
    if (hits.length) setCaught([...caught, ...hits])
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
      secondary={{ label: 'Задачи', value: cancelled ? <TaskCount>{taskScore}</TaskCount> : taskScore }} record={best}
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
          const t = (elapsed - drop.due) / pace
          if (t < -travelTime(drop) || t > 1200) return null
          const hit = caught.includes(drop)
          const bounce = deflected.indexOf(drop)
          if (bounce >= 0) {
            const { left, upper } = shelves[drop.lane]
            const progress = (elapsed - drop.due) / 850
            if (progress >= 1) return null
            return <Deflection key={drop.due} style={{
              opacity: Math.min(1, (1 - progress) * 4),
            }}>
              <img src={sprites[drop.variant]} alt="" data-variant={drop.variant} style={{
                left: left ? '33%' : '67%',
                top: upper ? '41%' : '63%',
                translate: `${(left ? -1 : 1) * 380 * progress}% ${progress * (640 * progress - 650)}%`,
                rotate: `${progress * 400}deg`,
              }} />
              <span>{replies[bounce % replies.length]}</span>
            </Deflection>
          }
          if (hit && t > 450) return null
          const { rotation, sinceLanding, ...style } = position(drop, hit ? 0 : t)
          if (sinceLanding >= 0) {
            if (!drop.gift && cancelled) return null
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
      {phase === 'break' ? <Overlay role="dialog" aria-labelledby="break-title">
        <h2 id="break-title">Лиза, ты чего?</h2>
        <p>Уже декабрь! Хватит работать!</p>
        <p>Задачи переносим на январь.<br />Теперь лови только подарки.</p>
        <strong>Подарки · {score} / {target}</strong>
        <PrimaryButton autoFocus onClick={play}>Ловить подарки</PrimaryButton>
      </Overlay> : !playing && <Overlay>
        {phase === 'paused' && <h2>Пауза</h2>}
        {phase === 'finished' && <>
          <h2>{resultTitle({ replay: attempt.replay, won, improved })}</h2>
          <p>Подарков — {score}. Задачи подождут до января!<br />{won ? 'Пора отдыхать!' : `Для победы нужно поймать ${goal}.`}</p>
        </>}
        {phase === 'ready' && <EasyModeToggle role={role} difficulty={difficulty} onChange={next => {
          setDifficulty(next)
          setBest(records.work.read(next))
        }} />}
        <GameOverlayActions phase={phase} onPlay={play} onFinish={() => setPhase('finished')}
          onPostcard={onPostcard} completed={completed}>
          {cancelled || phase === 'finished'
            ? <p>Задачи подождут до января! Для победы поймай {goal} за {seconds} секунд.</p>
            : <p>За {seconds} секунд поймай {goal} и {target === 1 ? 'одну задачу' : '7 задач'}.</p>}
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
    {playing && <strong role="status">{won ? 'Открытка твоя! Задачи подождут до января.' : cancelled ? 'Лови только подарки!' : 'Нажми на нужную полку'}</strong>}
  </Field>
}
