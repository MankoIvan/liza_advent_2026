import { useEffect, useRef, useState } from 'react'
import { EasyModeToggle } from '../../components/EasyModeToggle'
import { GameHeader } from '../../components/GameHeader'
import { BackButton } from '../../components/GamePage/styles'
import { Game, Overlay } from '../boardStyles'
import { games } from '../registry'
import type { GameProps, GameDifficulty } from '../types'
import { song } from './songs'
import { ring } from './sound'
import { Board, Notice, Wheel } from './styles'

type Stage = 'lead' | 'note' | 'gap' | 'input'
type Screen = 'ready' | 'playing' | 'paused' | 'finished'
const colors = ['Красный', 'Зелёный', 'Жёлтый', 'Синий']
const recordKey = (difficulty: GameDifficulty) => 'advent-record-melody' + (difficulty === 'easy' ? '-admin' : '')

function readBest(difficulty: GameDifficulty) {
  try {
    const n = Number(localStorage.getItem(recordKey(difficulty)))
    if (Number.isInteger(n) && n > 0 && n <= 38) return Math.min(n, song.pitches.length)
  } catch { /* Storage is optional. */ }
  return 0
}

export default function Melody({ role, completed, onWin, onPostcard }: GameProps) {
  const [difficulty, setDifficulty] = useState<GameDifficulty>(role === 'admin' ? 'easy' : 'normal')
  const [screen, setScreen] = useState<Screen>('ready')
  const [stage, setStage] = useState<Stage>('lead')
  const [round, setRound] = useState(1)
  const [index, setIndex] = useState(0)
  const [best, setBest] = useState(() => readBest(difficulty))
  const [previous, setPrevious] = useState(best)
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

  useEffect(() => {
    if (!playing) return
    function pause() {
      void audio.current?.suspend()
      setScreen('paused')
    }
    function key(event: KeyboardEvent) { if (event.key === 'Escape') pause() }
    function visibility() { if (document.hidden) pause() }
    window.addEventListener('keydown', key)
    document.addEventListener('visibilitychange', visibility)
    return () => {
      window.removeEventListener('keydown', key)
      document.removeEventListener('visibilitychange', visibility)
    }
  }, [playing])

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

  function play() {
    if (!audio.current && window.AudioContext) audio.current = new AudioContext()
    void audio.current?.resume().catch(() => {})
    if (screen !== 'paused') {
      remaining.current = null
      setPrevious(best)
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
    if (round > best) {
      setBest(round)
      try { localStorage.setItem(recordKey(difficulty), String(Math.max(round, readBest(difficulty)))) } catch { /* Keep the in-game record. */ }
    }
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
      onPause={playing ? () => { void audio.current?.suspend(); setScreen('paused') } : undefined} />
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
          onChange={next => { setDifficulty(next); setBest(readBest(next)) }} />}
        {screen === 'paused' && <h2>Пауза</h2>}
        {screen === 'finished' && <>
          <h2>{score === song.pitches.length ? 'Браво!' : score > previous ? 'Новый рекорд!' : 'Попробуй ещё!'}</h2>
          <p>{song.title} · Собрано нот — {score} из {song.pitches.length}</p>
        </>}
        <BackButton onClick={play}>{screen === 'ready' ? 'Начать игру' : screen === 'paused' ? 'Продолжить' : 'Сыграть ещё'}</BackButton>
        <BackButton disabled={!onPostcard} onClick={onPostcard}>Открыть открытку</BackButton>
      </Overlay>}
    </Board>
    <p>Послушай и повтори цвета по порядку. В каждом раунде прибавляется одна нота.
      {completed ? ' Сколько нот ты запомнишь?' : ` Повтори цепочку из ${target} нот, чтобы открыть открытку.`}</p>
  </Game>
}
