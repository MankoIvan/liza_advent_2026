import { resultTitle } from '../resultTitle'
import { useGamePause } from '../useGamePause'
import { records } from '../records'
import { GameOverlayActions } from '../../components/GameOverlayActions'
import { useEffect, useRef, useState } from 'react'
import { EasyModeToggle } from '../../components/EasyModeToggle'
import { GameHeader } from '../../components/GameHeader'
import { Game, Overlay } from '../boardStyles'
import { games } from '../registry'
import type { GameProps, GameDifficulty } from '../types'
import { song } from './songs'
import { ring } from './sound'
import { Board, Notice, Wheel } from './styles'

type Stage = 'lead' | 'note' | 'gap' | 'input'
type Screen = 'ready' | 'playing' | 'paused' | 'finished'
const colors = ['Красный', 'Зелёный', 'Жёлтый', 'Синий']
export default function Melody({ role, completed, onWin, onPostcard }: GameProps) {
  const [difficulty, setDifficulty] = useState<GameDifficulty>(role === 'admin' ? 'easy' : 'normal')
  const [screen, setScreen] = useState<Screen>('ready')
  const [stage, setStage] = useState<Stage>('lead')
  const [round, setRound] = useState(1)
  const [index, setIndex] = useState(0)
  const [best, setBest] = useState(() => records.melody.read(difficulty))
  const [attempt, setAttempt] = useState({ replay: completed, best })
  const [showNotice, setShowNotice] = useState(false)
  const [score, setScore] = useState(0)
  const audio = useRef<AudioContext | null>(null)
  const remaining = useRef<number | null>(null)
  const playing = screen === 'playing'
  const target = difficulty === 'easy' ? 3 : 10
  const step = song.beat * song.beats[index]
  const active = song.sectors[index]

  useEffect(() => {
    if (!showNotice) return
    const timer = window.setTimeout(() => setShowNotice(false), 1800)
    return () => clearTimeout(timer)
  }, [showNotice])

  useEffect(() => () => { void audio.current?.close() }, [])

  function pause() {
    void audio.current?.suspend()
    setScreen('paused')
  }
  useGamePause(playing, pause)

  useEffect(() => {
    if (!playing || stage === 'input') return
    const length = stage === 'lead' ? 650 : step * (stage === 'note' ? 750 : 250)
    const delay = remaining.current ?? length
    const end = performance.now() + delay
    if (stage === 'note' && remaining.current === null) ring(audio.current, song.pitches[index], length / 1000)
    let fired = false
    const timer = window.setTimeout(() => {
      fired = true
      remaining.current = null
      if (stage === 'note') setStage('gap')
      else if (stage === 'lead') setStage('note')
      else if (index + 1 === round) {
        setIndex(0)
        setStage('input')
      } else {
        setIndex(index + 1)
        setStage('note')
      }
    }, delay)
    return () => {
      clearTimeout(timer)
      if (!fired) remaining.current = Math.max(0, end - performance.now())
    }
  }, [playing, stage, step, index, round])

  function endAttempt() {
    void audio.current?.close().catch(() => {})
    audio.current = null
    setScreen('finished')
  }

  function play() {
    if (!audio.current && window.AudioContext) audio.current = new AudioContext()
    void audio.current?.resume().catch(() => {})
    if (screen !== 'paused') {
      remaining.current = null
      setAttempt({ replay: completed, best })
      setShowNotice(false)
      setRound(1)
      setScore(0)
      setIndex(0)
      setStage('lead')
    }
    setScreen('playing')
  }

  function press(sector: string) {
    if (!playing || stage !== 'input') return
    if (sector !== active) {
      setScreen('finished')
      return
    }
    ring(audio.current, song.pitches[index], Math.max(.15, song.beat * song.beats[index] * .75))
    if (index + 1 < round) {
      setIndex(index + 1)
      return
    }
    setScore(round)
    if (best === null || round > best) setBest(records.melody.save(round, difficulty).best)
    if (round === target && !completed) {
      setShowNotice(true)
      onWin()
    }
    if (round === song.pitches.length) setScreen('finished')
    else {
      setIndex(0)
      setRound(round + 1)
      setStage('lead')
    }
  }

  return <Game>
    <GameHeader title={games.melody.title} scoreLabel="Раунд" score={round} record={best || null}
      extra={{ label: 'Собрано нот', value: score }}
      onPause={playing ? pause : undefined} />
    <Board>
      <Wheel role="group" aria-label="Музыкальные секторы">
        {colors.map((color, i) => <button key={color} aria-label={color}
          data-lit={playing && stage === 'note' && active === String(i + 1)}
          disabled={!playing || stage !== 'input'} onClick={() => press(String(i + 1))}>{i + 1}</button>)}
      </Wheel>
      <p role="status">{playing && (stage === 'input' ? 'Твой ход' : 'Запомни последовательность')}</p>
      {playing && showNotice && <Notice role="status">Открытка твоя!</Notice>}
      {!playing && <Overlay>
        {screen === 'ready' && <EasyModeToggle role={role} difficulty={difficulty}
          onChange={next => { setDifficulty(next); setBest(records.melody.read(next)) }} />}
        {screen === 'paused' && <h2>Пауза</h2>}
        {screen === 'finished' && <>
          <h2>{resultTitle({ replay: attempt.replay, won: score >= target, improved: attempt.best !== null && score > attempt.best })}</h2>
          <p>{song.title} · Собрано нот — {score} из {song.pitches.length}</p>
        </>}
        <GameOverlayActions phase={screen} onPlay={play} onFinish={endAttempt}
          onPostcard={onPostcard} completed={completed}>
          <p>Послушай мелодию и запомни, в каком порядке загораются цветные секторы. Когда увидишь «Твой ход», нажми на них в том же порядке.</p>
          <p>В каждом раунде добавляется одна нота. Повторяй всю цепочку с самого начала.</p>
          <p>Для победы повтори цепочку из {target} нот. Потом можешь доиграть мелодию до конца. Первая ошибка завершит попытку.</p>
        </GameOverlayActions>
      </Overlay>}
    </Board>
  </Game>
}
