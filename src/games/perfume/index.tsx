import { resultTitle } from '../resultTitle'
import { useGamePause } from '../useGamePause'
import { records } from '../records'
import { GameOverlayActions } from '../../components/GameOverlayActions'
import { useState } from 'react'
import { GameHeader } from '../../components/GameHeader'
import { EasyModeToggle } from '../../components/EasyModeToggle'
import { Game, Overlay } from '../boardStyles'
import { games } from '../registry'
import type { GameDifficulty, GameProps } from '../types'
import { deal } from './game'
import { Answers, Board } from './styles'

type Phase = 'ready' | 'playing' | 'paused' | 'finished' | 'stopped'
export default function Perfume({ role, completed, onWin, onPostcard }: GameProps) {
  const [difficulty, setDifficulty] = useState<GameDifficulty>(role === 'admin' ? 'easy' : 'normal')
  const [cards, setCards] = useState(() => deal(difficulty === 'easy'))
  const [index, setIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [phase, setPhase] = useState<Phase>('ready')
  const [best, setBest] = useState(() => records.perfume.read(difficulty))
  const [message, setMessage] = useState('')
  const card = cards[index]
  const target = difficulty === 'easy' ? 1 : 7
  const playing = phase === 'playing'

  function changeDifficulty(next: GameDifficulty) {
    const nextCards = deal(next === 'easy')
    setDifficulty(next)
    setCards(nextCards)
    setBest(records.perfume.read(next))
  }

  function pause() { setPhase('paused') }
  useGamePause(playing, pause)

  function play() {
    if (phase === 'finished' || phase === 'stopped') {
      setCards(deal(difficulty === 'easy'))
      setIndex(0)
      setScore(0)
    }
    setPhase('playing')
  }

  function answer(option: typeof card.answer) {
    if (!playing) return
    const total = score + Number(option === card.answer)
    setScore(total)
    if (index + 1 < cards.length) {
      setIndex(index + 1)
      return
    }

    const result = records.perfume.save(total, difficulty)
    setBest(result.best)
    const won = total >= target
    setMessage(resultTitle({ replay: completed, won, improved: result.improved }))
    setPhase('finished')
    if (won) onWin()
  }

  return <Game>
    <GameHeader title={games.perfume.title} scoreLabel="Вопрос" score={`${index + 1} из ${cards.length}`}
      record={best} onPause={playing ? pause : undefined} />
    <Board>
      <blockquote aria-live="polite">«{card.answer.review}»</blockquote>
      <Answers role="group" aria-label="Варианты ответа">
        {card.options.map(option => <button key={option.name} disabled={!playing}
          onClick={() => answer(option)}>
          <img src={option.src} alt="" />
          <span>{option.brand}</span>
          <strong>{option.name}</strong>
        </button>)}
      </Answers>
      {!playing && <Overlay>
        {phase === 'paused' && <h2>Пауза</h2>}
        {phase === 'stopped' && <>
          <h2>{resultTitle({ replay: completed, won: false })}</h2>
          <p>Отвечено — {index} из {cards.length}. Верных ответов — {score}</p>
        </>}
        {phase === 'finished' && <>
          <h2>{message}</h2>
          <p>Верных ответов — {score} из {cards.length}</p>
        </>}
        {phase === 'ready' && <EasyModeToggle role={role} difficulty={difficulty} onChange={changeDifficulty} />}
        <GameOverlayActions phase={phase} onPlay={play} onFinish={() => setPhase('stopped')}
          onPostcard={onPostcard} completed={completed}>
          <p>Прочитай отзыв и угадай, о каком аромате он написан. Выбери один из четырёх флаконов.</p>
          <p>После выбора изменить ответ нельзя. Сколько ароматов ты узнала, увидишь в конце.</p>
          <p>Для победы нужно угадать хотя бы {target} из {cards.length}.</p>
        </GameOverlayActions>
      </Overlay>}
    </Board>
  </Game>
}
