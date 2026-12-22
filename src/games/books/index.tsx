import { useState } from 'react'
import source from '../../../book_quiz.md?raw'
import { EasyModeToggle } from '../../components/EasyModeToggle'
import { GameHeader } from '../../components/GameHeader'
import { GameOverlayActions } from '../../components/GameOverlayActions'
import { BackButton } from '../../components/GamePage/styles'
import { Overlay } from '../boardStyles'
import { records } from '../records'
import { games } from '../registry'
import { resultTitle } from '../resultTitle'
import { shuffled } from '../shuffled'
import type { GameDifficulty, GameProps } from '../types'
import { useGamePause } from '../useGamePause'
import { matches, readBooks } from './game'
import { Board, Cover, Form, Hint, Page, Illustration, Serial, Answer } from './styles'

const books = readBooks(source)
type Phase = 'ready' | 'playing' | 'paused' | 'finished'

export default function Books({ role, completed, onWin, onPostcard }: GameProps) {
  const [difficulty, setDifficulty] = useState<GameDifficulty>(role === 'admin' ? 'easy' : 'normal')
  const [phase, setPhase] = useState<Phase>('ready')
  const [deck, setDeck] = useState(() => shuffled(books))
  const [score, setScore] = useState(0)
  const [best, setBest] = useState(() => records.books.read(difficulty))
  const [initialBest, setInitialBest] = useState(best)
  const [replay, setReplay] = useState(completed)
  const [hint, setHint] = useState(false)
  const [input, setInput] = useState('')
  const [feedback, setFeedback] = useState<'idle' | 'wrong' | 'correct'>('idle')
  const book = deck[0]
  const target = difficulty === 'easy' ? 1 : 10
  const playing = phase === 'playing'
  const correct = feedback === 'correct'

  function pause() { setPhase('paused') }
  useGamePause(playing, pause)

  function deal(cards: typeof deck) {
    setDeck(cards)
    setInput('')
    setHint(false)
    setFeedback('idle')
  }

  function play() {
    if (phase !== 'paused') {
      setInitialBest(best)
      setReplay(completed)
      setScore(0)
      if (phase === 'finished') deal(shuffled(books))
    }
    setPhase('playing')
  }

  function next() {
    if (!playing) return
    if (deck.length > 1) return deal(deck.slice(1))
    const cards = shuffled(books)
    if (cards[0] === book) cards.push(cards.shift()!)
    deal(cards)
  }

  function check() {
    if (!playing || correct || !input.trim()) return
    if (!matches(book, input)) return setFeedback('wrong')
    setFeedback('correct')
    setScore(score + 1)
    setBest(records.books.save(score + 1, difficulty).best)
    if (score + 1 === target) onWin()
  }

  return <Cover>
    <GameHeader title={games.books.title} scoreLabel="Угадано" score={score >= target ? score : `${score} / ${target}`}
      record={best} onPause={playing ? pause : undefined} />
    <Board>
      <Illustration src={games.books.preview.src} alt="" />
      <Page key={book.title} data-turn={playing}>
        <Serial><strong>{book.category}</strong><span>№ {String(books.length - deck.length + 1).padStart(2, '0')}</span></Serial>
        <blockquote aria-live="polite">{book.summary}</blockquote>
        {hint ? <span aria-label="Подсказка">{book.hint}</span> :
          <Hint disabled={!playing} onClick={() => setHint(true)}><i aria-hidden="true">?</i>Открыть подсказку</Hint>}
      </Page>
      {correct ? <Form as="div" data-feedback="correct">
        <Answer role="status">
          <b>{score === target && !replay ? 'Открытка твоя! Нажми «Пауза».' : 'Верно!'}</b>
          <div>«{book.title}»</div><span>{book.author}</span>
        </Answer>
        <BackButton disabled={!playing} onClick={next}>Следующая книга <i aria-hidden="true">→</i></BackButton>
      </Form> : <Form data-feedback={feedback} onSubmit={event => { event.preventDefault(); check() }}>
        <label htmlFor="book-title" aria-live="polite">{feedback === 'wrong' ? 'Не угадала. Попробуй ещё!' : 'Твой ответ'}</label>
        <input id="book-title" aria-label="Название книги" disabled={!playing} value={input}
          maxLength={120} autoComplete="off" enterKeyHint="go" placeholder="Название книги"
          onChange={event => { setInput(event.target.value); setFeedback('idle') }} />
        <BackButton type="button" disabled={!playing} onClick={next}>Пропустить</BackButton>
        <BackButton type="submit" disabled={!playing || !input.trim()}>Проверить</BackButton>
      </Form>}
      {!playing && <Overlay>
        {phase === 'paused' && <h2>Пауза</h2>}
        {phase === 'finished' && <>
          <h2>{resultTitle({ replay, won: score >= target, improved: initialBest !== null && score > initialBest })}</h2>
          <p>Угадано книг — {score}</p>
        </>}
        {phase === 'ready' && <EasyModeToggle role={role} difficulty={difficulty}
          onChange={mode => { setDifficulty(mode); setBest(records.books.read(mode)) }} />}
        <GameOverlayActions phase={phase} onPlay={play} onFinish={() => setPhase('finished')}
          onPostcard={onPostcard} completed={completed}>
          <p>Угадай {target === 1 ? 'одну книгу' : '10 книг'} по пересказам. Впиши название и нажми «Проверить». Для серии укажи часть.</p>
          <p>Нужен намёк? Открой подсказку с эмодзи. Можно пробовать сколько угодно или пропустить книгу без штрафа.</p>
          <p>После победы игра продолжается. На паузе можно открыть открытку или завершить игру.</p>
        </GameOverlayActions>
      </Overlay>}
    </Board>
  </Cover>
}
