import { resultTitle } from '../resultTitle'
import { useEffect, useRef, useState } from 'react'
import { EasyModeToggle } from '../../components/EasyModeToggle'
import { GameHeader } from '../../components/GameHeader'
import { GameOverlayActions } from '../../components/GameOverlayActions'
import { Game, Overlay } from '../boardStyles'
import { records } from '../records'
import { games } from '../registry'
import type { GameDifficulty, GameProps } from '../types'
import { useGamePause } from '../useGamePause'
import catsA from './assets/cats.png'
import catsB from './assets/cats2.png'
import { addCat, initialCats, photographCat, rules, spawnDelay, spots, type Cat } from './game'
import { Board, Flash, Model } from './styles'

// Viewports on the two transparent sprite sheets.
const sprites = [
  [catsA, '72 40 430 470', 'polygon(0 0,100% 0,100% 60%,90% 100%,0 100%)'],
  [catsA, '470 110 570 395', 'polygon(10% 0,100% 0,100% 100%,0 100%,0 55%)'],
  [catsA, '1065 25 400 480'], [catsA, '35 515 420 490'],
  [catsA, '540 520 385 470'], [catsA, '980 530 510 470'],
  [catsB, '210 30 580 505'], [catsB, '855 30 450 520'],
  [catsB, '110 550 575 460'], [catsB, '730 570 715 420'],
]

type Phase = 'ready' | 'playing' | 'paused' | 'finished'

export default function Photo({ role, completed, onWin, onPostcard }: GameProps) {
  const [difficulty, setDifficulty] = useState<GameDifficulty>(role === 'admin' ? 'easy' : 'normal')
  const { seconds, target } = rules[difficulty]
  const [phase, setPhase] = useState<Phase>('ready')
  const [cats, setCats] = useState(initialCats)
  const [score, setScore] = useState(0)
  const [best, setBest] = useState(() => records.photo.read(difficulty))
  const [attempt, setAttempt] = useState({ replay: completed, best })
  const [elapsed, setElapsed] = useState(0)
  const [flash, setFlash] = useState<{ left: string; top: string; id: number } | null>(null)
  const improved = attempt.best !== null && score > attempt.best
  const won = score >= target
  const message = attempt.replay ? (improved ? 'Новый рекорд!' : '') : (won ? 'Открытка твоя!' : '')
  const start = useRef(0)
  const liveCats = useRef(cats)
  const nextSpawn = useRef(Infinity)
  const playing = phase === 'playing'
  const duration = seconds * 1000

  function updateCats(next: Cat[]) {
    liveCats.current = next
    setCats(next)
  }

  function play() {
    if (phase !== 'paused') {
      updateCats(initialCats())
      nextSpawn.current = spawnDelay()
      setAttempt({ replay: completed, best })
      setScore(0)
      setElapsed(0)
    }
    start.current = performance.now() - (phase === 'paused' ? elapsed : 0)
    setPhase('playing')
  }

  function pause() {
    const time = performance.now() - start.current
    setElapsed(Math.min(time, duration))
    setPhase(time >= duration ? 'finished' : 'paused')
    setFlash(null)
  }
  useGamePause(playing, pause)

  useEffect(() => {
    if (!playing) return
    let timer: number
    function tick() {
      const time = performance.now() - start.current
      setElapsed(Math.min(time, duration))
      if (time >= duration) {
        setPhase('finished')
        return
      }
      if (time >= nextSpawn.current) {
        const next = addCat(liveCats.current)
        updateCats(next)
        nextSpawn.current = next.length === 5 ? Infinity : time + spawnDelay()
      }
      const delay = Math.min(1000 - time % 1000, nextSpawn.current - time)
      timer = window.setTimeout(tick, Math.ceil(delay))
    }
    timer = window.setTimeout(tick, 0)
    return () => window.clearTimeout(timer)
  }, [playing, duration])

  useEffect(() => {
    if (!flash) return
    const timer = window.setTimeout(() => setFlash(null), 280)
    return () => window.clearTimeout(timer)
  }, [flash])

  function capture(cat: Cat, now: number) {
    if (!playing || now - start.current >= duration) return
    const total = score + 1
    setScore(total)
    if (liveCats.current.length === 5) nextSpawn.current = now - start.current + spawnDelay()
    updateCats(photographCat(liveCats.current, cat))
    setBest(records.photo.save(total, difficulty).best)
    if (total === target && !completed) onWin()
  }

  return <Game>
    <GameHeader title={games.photo.title} scoreLabel="Снимки" score={score} record={best}
      extra={{ label: 'Осталось', value: `${seconds - Math.floor(elapsed / 1000)} с` }}
      onPause={playing ? pause : undefined} />
    <Board onClick={event => {
      if (!playing) return
      const rect = event.currentTarget.getBoundingClientRect()
      const button = (event.target as HTMLElement).closest('button')?.getBoundingClientRect()
      const x = button ? button.left + button.width / 2 : event.clientX
      const y = button ? button.top + button.height / 2 : event.clientY
      setFlash({ id: event.timeStamp, left: x - rect.left + 'px', top: y - rect.top + 'px' })
    }}>
      {cats.map(cat => {
        const [x, y, size] = spots[cat.spot]
        const [src, viewBox, clipPath] = sprites[cat.sprite]
        const [, , width, height] = viewBox.split(' ').map(Number)
        const scale = 100 / Math.max(width, height)
        return <Model key={cat.spot} disabled={!playing} aria-label={`Сфотографировать кота ${cat.sprite + 1}`}
          style={{ left: x + '%', top: y + '%', width: size + '%', height: size + '%' }}
          onClick={() => capture(cat, performance.now())}>
          <svg viewBox={viewBox} style={{ clipPath, width: width * scale + '%', height: height * scale + '%' }} aria-hidden="true">
            <image href={src} width="1536" height="1024" />
          </svg>
        </Model>
      })}
      {playing && flash && <Flash key={flash.id} style={{ left: flash.left, top: flash.top }} />}
      {!playing && <Overlay>
        {phase === 'paused' && <h2>Пауза</h2>}
        {phase === 'finished' && <>
          <h2>{resultTitle({ replay: attempt.replay, won, improved })}</h2>
          <p>Удачных снимков — {score}</p>
        </>}
        {phase === 'ready' && <EasyModeToggle role={role} difficulty={difficulty} onChange={next => {
          setDifficulty(next)
          setBest(records.photo.read(next))
        }} />}
        <GameOverlayActions phase={phase} onPlay={play} onFinish={() => setPhase('finished')}
          onPostcard={onPostcard} completed={completed}>
          <p>За {seconds} секунд сфотографируй {target === 1 ? 'хотя бы одного кота' : `хотя бы ${target} котов`}.</p>
          <p>Нажми прямо на котика. Он исчезнет с поля, а ты получишь одно очко. За промах очки не снимаются.</p>
          <p>Ищи новых котов на улицах города. После победы продолжай снимать до конца таймера, чтобы улучшить рекорд.</p>
        </GameOverlayActions>
      </Overlay>}
    </Board>
    {playing && message && <strong role="status">{message}</strong>}
  </Game>
}
