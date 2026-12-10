import { useEffect, useState } from 'react'
import { GameHeader } from '../../components/GameHeader'
import { EasyModeToggle } from '../../components/EasyModeToggle'
import { BackButton } from '../../components/GamePage/styles'
import { Game, Overlay } from '../boardStyles'
import { games } from '../registry'
import type { GameDifficulty, GameProps } from '../types'
import { deal } from './game'
import { Answers, Board, Flight } from './styles'

const route = 'M22 170C78 175 162 95 119 79S98 169 180 124S227 48 284 42'

type Phase = 'ready' | 'playing' | 'paused' | 'finished'
const recordKeys = { normal: 'advent-record-cities', easy: 'advent-record-cities-admin' }

function readBest(key: string, limit: number) {
  try {
    const saved = localStorage.getItem(key)
    if (saved !== null && /^\d+$/.test(saved) && Number(saved) <= limit) return Number(saved)
  } catch { /* Storage is optional. */ }
  return null
}

export default function Cities({ role, completed, onWin, onPostcard }: GameProps) {
  const [difficulty, setDifficulty] = useState<GameDifficulty>(role === 'admin' ? 'easy' : 'normal')
  const recordKey = recordKeys[difficulty]
  const [cards, setCards] = useState(() => deal(difficulty === 'easy'))
  const [index, setIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [phase, setPhase] = useState<Phase>('ready')
  const [best, setBest] = useState(() => readBest(recordKey, cards.length))
  const [message, setMessage] = useState('')
  const card = cards[index]
  const won = phase === 'finished' && score === cards.length
  const playing = phase === 'playing'

  function changeDifficulty(next: GameDifficulty) {
    const nextCards = deal(next === 'easy')
    setDifficulty(next)
    setCards(nextCards)
    setBest(readBest(recordKeys[next], nextCards.length))
  }

  useEffect(() => {
    if (!playing) return
    function onKey(event: KeyboardEvent) { if (event.key === 'Escape') setPhase('paused') }
    function onVisibility() { if (document.hidden) setPhase('paused') }
    window.addEventListener('keydown', onKey)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [playing])

  function play() {
    if (phase === 'finished') {
      setCards(deal(difficulty === 'easy'))
      setIndex(0)
      setScore(0)
    }
    setPhase('playing')
  }

  function answer(option: string) {
    if (!playing) return
    const total = score + Number(option === card.city)
    setScore(total)
    if (index + 1 < cards.length) {
      setIndex(index + 1)
      return
    }

    const previous = readBest(recordKey, cards.length) ?? best
    const improved = previous !== null && total > previous
    if (previous === null || improved) {
      setBest(total)
      try { localStorage.setItem(recordKey, String(total)) } catch { /* Keep the in-game record. */ }
    }
    const won = total === cards.length
    setMessage(won && !completed ? 'Открытка твоя!' : improved ? 'Новый рекорд!' : won ? 'Всё верно!' : 'Попробуй ещё!')
    setPhase('finished')
    if (won) onWin()
  }

  return <Game>
    <GameHeader title={games.cities.title} scoreLabel="Вопрос" score={`${index + 1} из ${cards.length}`}
      record={best} onPause={playing ? () => setPhase('paused') : undefined} />
    <Board data-won={won}>
      <img key={card.src} src={card.src} alt={card.alt} />
      <Answers role="group" aria-label="Варианты ответа">
        {card.options.map(option => <button key={option} disabled={!playing}
          onClick={() => answer(option)}>{option}</button>)}
      </Answers>
      {won && <Flight viewBox="0 0 320 220" aria-hidden="true">
        <circle cx="22" cy="170" r="5" />
        <path d={route}
          fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="5 7" strokeLinecap="round" />
        <path className="plane" style={{ offsetPath: `path('${route}')` }}
          d="M22 0Q21 -3 15 -3L5 -3 -7 -18H-12L-6 -3 -15 -2 -20 -8H-23L-21 0 -23 8H-20L-15 2 -6 3 -12 18H-7L5 3 15 3Q21 3 22 0"
          stroke="#78421c" strokeLinejoin="round" />
        <path className="star" d="M284 20L290 35 307 36 294 47 298 63 284 54 270 63 274 47 261 36 278 35Z"
          stroke="#fff4c9" strokeWidth="2" />
      </Flight>}
      {!playing && <Overlay>
        {phase === 'paused' && <h2>Пауза</h2>}
        {phase === 'finished' && <>
          <h2>{message}</h2>
          <p>Верных ответов — {score} из {cards.length}</p>
        </>}
        {phase === 'ready' && <EasyModeToggle role={role} difficulty={difficulty} onChange={changeDifficulty} />}
        <BackButton onClick={play}>{phase === 'paused' ? 'Продолжить' : phase === 'finished' ? 'Сыграть ещё' : 'Начать игру'}</BackButton>
        <BackButton disabled={!onPostcard} onClick={onPostcard}>Открыть открытку</BackButton>
      </Overlay>}
    </Board>
    <p>{difficulty === 'easy' ? 'Угадай место по рисунку.' : 'Угадай все 10 мест по рисункам. Выбирай один из четырёх ответов. Результат узнаешь в конце.'}</p>
  </Game>
}
