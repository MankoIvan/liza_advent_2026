import { use, useEffect, useEffectEvent, useRef, useState } from 'react'
import { CalendarDialog } from '../../components/CalendarDialog'
import { PrimaryButton } from '../../ui/PrimaryButton'
import { GameHeader } from '../../components/GameHeader'
import { GameOverlayActions } from '../../components/GameOverlayActions'
import { EasyModeToggle } from '../../components/EasyModeToggle'
import { Overlay } from '../boardStyles'
import { records } from '../records'
import type { GameProps, GameDifficulty } from '../types'
import { useGamePause } from '../useGamePause'
import { resultTitle } from '../resultTitle'
import { Box, names, step, width } from './game'
import { profiles } from './profiles'
import { sprites, paint } from './art'
import { Page, Board, Profile } from './styles'

type Mode = 'ready' | 'playing' | 'paused' | 'finished'
function snapshot(box: Box) {
  return {
    score: box.score,
    next: box.next,
    highest: box.highest,
  }
}

export default function Catfall({ role, completed, onPostcard, onWin }: GameProps) {
  const { faces, icons } = use(sprites)
  const [mode, setMode] = useState<Mode>('ready')
  const [difficulty, setDifficulty] = useState<GameDifficulty>(role === 'admin' ? 'easy' : 'normal')
  const easy = difficulty === 'easy'
  const [record, setRecord] = useState(() => records.catfall.read(difficulty))
  const [attempt, setAttempt] = useState({ replay: completed, previous: record })
  const [box, setBox] = useState(() => new Box(easy))
  const [info, setInfo] = useState(() => snapshot(box))
  const canvas = useRef<HTMLCanvasElement>(null)
  const [profile, setProfile] = useState<number | null>(null)
  const pointer = useRef<number | null>(null)

  const goal = easy ? 4 : 6
  const won = info.highest >= goal
  const playing = mode === 'playing' && profile === null
  function pause() {
    pointer.current = null
    setMode('paused')
  }
  useGamePause(mode === 'playing', pause, profile === null)

  function play() {
    if (mode !== 'paused') {
      const game = new Box(easy)
      setAttempt({ replay: completed, previous: record })
      setBox(game)
      setInfo(snapshot(game))
    }
    pointer.current = null
    setMode('playing')
  }
  const updateScore = useEffectEvent((game: Box) => {
    if (game.score > (record ?? 0)) setRecord(records.catfall.save(game.score, difficulty).best)
    if (!completed && game.highest >= game.goal) onWin()
  })
  useEffect(() => {
    const ctx = canvas.current!.getContext('2d')!
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    paint(ctx, box, reduced, faces)
    if (!playing) return
    let frame = 0,
      last = performance.now(),
      accumulator = 0
    let displayed = snapshot(box)
    function loop(now: number) {
      accumulator += Math.min(0.08, (now - last) / 1000)
      last = now
      while (accumulator >= step && box.danger < 3) {
        box.tick()
        accumulator -= step
      }
      paint(ctx, box, reduced, faces)
      if (box.score !== displayed.score || box.highest !== displayed.highest || box.next !== displayed.next) {
        if (box.score !== displayed.score) updateScore(box)
        displayed = snapshot(box)
        setInfo(displayed)
      }
      if (box.danger >= 3) setMode('finished')
      else frame = requestAnimationFrame(loop)
    }
    frame = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(frame)
  }, [box, playing, faces])

  useEffect(() => {
    if (!playing) return
    function keydown(e: KeyboardEvent) {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault()
        box.move(box.aim + (e.key === 'ArrowLeft' ? -10 : 10))
      }
      if (e.code === 'Space' && !(e.target instanceof HTMLButtonElement)) {
        e.preventDefault()
        if (!e.repeat) box.drop()
      }
    }
    window.addEventListener('keydown', keydown)
    return () => window.removeEventListener('keydown', keydown)
  }, [playing, box])

  function aim(clientX: number) {
    const bounds = canvas.current!.getBoundingClientRect()
    box.move(((clientX - bounds.left) * width) / bounds.width)
  }
  const improved = attempt.previous !== null && info.score > attempt.previous
  return (
    <Page>
      <GameHeader
        title="Котопад"
        score={info.score}
        record={record}
        extra={{ label: 'Далее', value: <img src={icons[info.next]} alt={names[info.next]} /> }}
        onPause={playing ? pause : undefined}
      />
      <Board>
        <canvas
          ref={canvas}
          width={1020}
          height={1404}
          aria-label="Коробка с котами"
          onPointerDown={(e) => {
            if (!playing || !e.isPrimary || e.button !== 0) return
            e.currentTarget.setPointerCapture(e.pointerId)
            pointer.current = e.pointerId
            aim(e.clientX)
          }}
          onPointerMove={(e) => {
            if (playing && e.isPrimary && (e.pointerType === 'mouse' || pointer.current === e.pointerId))
              aim(e.clientX)
          }}
          onPointerUp={(e) => {
            if (!playing || pointer.current !== e.pointerId) return
            pointer.current = null
            aim(e.clientX)
            box.drop()
          }}
          onPointerCancel={() => {
            pointer.current = null
          }}
        />
        {mode !== 'playing' && (
          <Overlay>
            {mode === 'paused' && <h2>Пауза</h2>}
            {mode === 'finished' && (
              <>
                <h2>{resultTitle({ won, replay: attempt.replay, improved })}</h2>
                <p>Очки — {info.score}</p>
              </>
            )}
            {mode === 'ready' && (
              <>
                <img width="58" height="58" src={icons[goal]} alt={names[goal]} />
                <EasyModeToggle
                  role={role}
                  difficulty={difficulty}
                  onChange={(next) => {
                    setDifficulty(next)
                    setRecord(records.catfall.read(next))
                  }}
                />
              </>
            )}
            <GameOverlayActions
              phase={mode}
              onPlay={play}
              onFinish={() => setMode('finished')}
              completed={completed}
              onPostcard={onPostcard}
            >
              <p>
                Твоя цель — {names[goal]}, кот {goal + 1}-го уровня в золотом кружке. Собери его, чтобы
                открыть открытку, и продолжай играть на рекорд.
              </p>
              <p>
                Веди пальцем и отпусти, чтобы сбросить котика. На компьютере используй мышь или стрелки и
                пробел. Сначала падает только Крошка. Из первых четырёх видов могут выпасть лишь те, которых
                ты уже собрала в этой партии.
              </p>
              <p>
                Два одинаковых кота соединятся в одного побольше. Каждое следующее слияние до нового броска
                увеличивает множитель очков.
              </p>
              <p>
                Нажми на открытый портрет в ряду под коробкой, чтобы прочитать досье. Пока читаешь, игра ждёт.
              </p>
              <p>
                Если коты после приземления останутся выше красной линии три секунды подряд, игра закончится.
              </p>
            </GameOverlayActions>
          </Overlay>
        )}
      </Board>
      <footer>
        {icons.map((src, i) => (
          <button
            type="button"
            key={i}
            disabled={i > info.highest || mode === 'ready'}
            aria-label={i <= info.highest ? 'Досье — ' + names[i] : 'Уровень ' + (i + 1) + ' пока закрыт'}
            onClick={() => {
              pointer.current = null
              setProfile(i)
            }}
          >
            <img src={src} alt="" data-goal={i === goal} data-hidden={i !== goal && i > info.highest} />
          </button>
        ))}
      </footer>
      <small role="status">
        {won
          ? 'Цель достигнута! Продолжай собирать котиков'
          : playing
            ? 'Досье открываются по нажатию на портреты внизу'
            : 'Цель — ' + names[goal] + ' · ' + (goal + 1) + '-й уровень'}
      </small>
      {profile !== null && (
        <CalendarDialog screen="profile" onClose={() => setProfile(null)}>
          <Profile>
            <div>
              <div
                role="img"
                aria-label={names[profile] + ' в профиль и анфас'}
                style={{
                  backgroundPosition: (profile % 3) * 50 + '% ' + Math.floor(profile / 3) * 50 + '%',
                }}
              />
              <h2 id="dialog-title">{names[profile]}</h2>
            </div>
            <p>{profiles[profile].story}</p>
            <p>{profiles[profile].verdict}</p>
            <span>Досье № {String(profile + 1).padStart(2, '0')}</span>
            <PrimaryButton type="button" data-initial-focus onClick={() => setProfile(null)}>
              К игре
            </PrimaryButton>
          </Profile>
        </CalendarDialog>
      )}
    </Page>
  )
}
