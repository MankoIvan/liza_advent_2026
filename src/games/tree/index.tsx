import { resultTitle } from '../resultTitle'
import { useRef, useState, type PointerEvent } from 'react'
import { EasyModeToggle } from '../../components/EasyModeToggle'
import { GameHeader } from '../../components/GameHeader'
import { GameOverlayActions } from '../../components/GameOverlayActions'
import { Game, Overlay } from '../boardStyles'
import { games } from '../registry'
import type { GameDifficulty, GameProps } from '../types'
import { useGamePause } from '../useGamePause'
import ball from './assets/ball.png'
import bell from './assets/bell.png'
import cane from './assets/cane.png'
import gingerbread from './assets/gingerbread.png'
import horse from './assets/horse.png'
import lights from './assets/lights.png'
import snow from './assets/snow.png'
import soldier from './assets/soldier.png'
import star from './assets/star.png'
import sweet from './assets/sweet.png'
import * as S from './styles'

const toys = [
  { src: ball, name: 'Шар', size: 14 },
  { src: bell, name: 'Колокольчик', size: 15 },
  { src: star, name: 'Звезда', size: 21 },
  { src: snow, name: 'Снежинка', size: 14 },
  { src: lights, name: 'Гирлянда', size: 35 },
  { src: sweet, name: 'Конфета', size: 17 },
  { src: soldier, name: 'Щелкунчик', size: 16 },
  { src: gingerbread, name: 'Пряник', size: 16 },
  { src: horse, name: 'Лошадка', size: 17 },
  { src: cane, name: 'Леденец', size: 15 },
]
const minimum = 5
const compliments = ['Прекрасно!', 'Замечательно!', 'Красиво!', 'Чудесно!', 'Волшебно!', 'Как нарядно!', 'Загляденье!']
type Phase = 'ready' | 'playing' | 'paused' | 'won' | 'finished'
type Decoration = { toy: typeof toys[number]; x: number; y: number }
type Drag = Decoration & { original?: Decoration; pointer: number; startX: number; startY: number }

const starter = [
  { toy: toys[0], x: 41, y: 29 },
  { toy: toys[3], x: 63, y: 44 },
  { toy: toys[7], x: 30, y: 62 },
  { toy: toys[1], x: 71, y: 77 },
]

// Полуширина каждого яруса в процентах от ширины рисунка.
function onBranches({ x, y }: Decoration) {
  const width = y < 28 ? 5 + y : y < 47 ? y - 10 : y < 66 ? y - 22 : y - 34
  return y >= 0 && y <= 86 && Math.abs(x - 50) <= Math.min(48, width)
}

function position({ x, y, toy }: Decoration) {
  return { left: x + '%', top: y + '%', width: toy.size + '%' }
}

export default function Tree({ role, completed, onWin, onPostcard }: GameProps) {
  const [phase, setPhase] = useState<Phase>('ready')
  const [difficulty, setDifficulty] = useState<GameDifficulty>(role === 'admin' ? 'easy' : 'normal')
  const [items, setItems] = useState<Decoration[]>([])
  const [drag, setDrag] = useState<Drag | null>(null)
  const [praise, setPraise] = useState<{ item: Decoration; index: number } | null>(null)
  const nextPraise = useRef(0)
  const [message, setMessage] = useState('')
  const tree = useRef<HTMLDivElement>(null)
  const tray = useRef<HTMLDivElement>(null)
  const playing = phase === 'playing'

  function pause() {
    setPraise(null)
    setDrag(null)
    setPhase('paused')
  }
  useGamePause(playing, pause)

  function play() {
    if (phase !== 'paused') setItems(difficulty === 'easy' ? starter : [])
    setPhase('playing')
  }

  function finish() {
    if (!playing || items.length < minimum) return
    setPraise(null)
    setDrag(null)
    setMessage(resultTitle({ replay: completed, won: true }))
    setPhase('won')
    onWin()
  }

  function point(event: PointerEvent) {
    const rect = tree.current!.getBoundingClientRect()
    return { x: (event.clientX - rect.left) / rect.width * 100, y: (event.clientY - rect.top) / rect.height * 100 }
  }

  function grab(event: PointerEvent, toy: Decoration['toy'], original?: Decoration) {
    if (!playing || drag || !event.isPrimary || event.button !== 0) return
    event.currentTarget.setPointerCapture(event.pointerId)
    setDrag({ toy, original, pointer: event.pointerId, startX: event.clientX, startY: event.clientY,
      ...point(event) })
  }

  function drop(event: PointerEvent) {
    if (!playing || drag?.pointer !== event.pointerId) return
    setDrag(null)
    const item = { toy: drag.toy, ...point(event) }
    const tapped = Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) < 5
    if (tapped) return
    if (onBranches(item)) {
      setItems([...items.filter(i => i !== drag.original), item])
      setPraise({ item, index: nextPraise.current++ % compliments.length })
    } else if (drag.original && event.clientY >= tray.current!.getBoundingClientRect().top) {
      if (praise?.item === drag.original) setPraise(null)
      setItems(items.filter(i => i !== drag.original))
    }
  }

  return <Game>
    <GameHeader title={games.tree.title} scoreLabel="Игрушек на ёлке" score={items.length}
      onPause={playing ? pause : undefined} />
    <S.Board data-won={phase === 'won'}
      onPointerMove={event => {
        if (drag?.pointer === event.pointerId) setDrag({ ...drag, ...point(event) })
      }}
      onPointerUp={drop}
      onLostPointerCapture={event => { if (drag?.pointer === event.pointerId) setDrag(null) }}>
      <S.Paper>
        <S.Tree ref={tree} aria-label="Ёлка" role="group">
          {items.map((item, index) => <S.Ornament key={index} style={position(item)}
            hidden={drag?.original === item} aria-label={item.toy.name + ' на ёлке'}
            onPointerDown={event => grab(event, item.toy, item)}>
            <img src={item.toy.src} alt="" />
          </S.Ornament>)}
          {drag && <S.Ghost style={position(drag)} src={drag.toy.src} alt="" />}
          {praise && <S.Praise key={praise.index} role="status" onAnimationEnd={() => setPraise(null)}
            style={{
              left: `clamp(88px - 50cqw + 50%, ${praise.item.x}%, 50cqw - 88px + 50%)`,
              top: `max(29px, ${praise.item.y - praise.item.toy.size * .39}%)`,
            }}>
            {compliments[praise.index]}
          </S.Praise>}
        </S.Tree>
      </S.Paper>
      <S.Box ref={tray}>
        {toys.map(toy => <S.Toy key={toy.name} disabled={!playing}
          onPointerDown={event => grab(event, toy)}>
          <img src={toy.src} alt={toy.name} />
        </S.Toy>)}
      </S.Box>
      {phase !== 'playing' && <Overlay>
        {phase === 'ready' && <EasyModeToggle role={role} difficulty={difficulty} onChange={setDifficulty} />}
        {phase === 'paused' && <h2>Пауза</h2>}
        {phase === 'won' && <h2>{message}</h2>}
        {phase === 'finished' && <><h2>{resultTitle({ replay: completed, won: false })}</h2><p>Игрушек на ёлке — {items.length}</p></>}
        <GameOverlayActions phase={phase} onPlay={play} onFinish={() => setPhase('finished')}
          onPostcard={onPostcard} completed={completed}>
          <p>Перетащи игрушку из коробки на ветку. Одну и ту же игрушку можно брать из коробки сколько угодно раз.</p>
          <p>Чтобы перевесить украшение, перетащи его на другую ветку. Чтобы снять, верни в коробку.</p>
          <p>Когда на ёлке будет хотя бы {minimum} игрушек, нажми «Готово». Можешь не спешить и украсить всю ёлку!</p>
        </GameOverlayActions>
      </Overlay>}
    </S.Board>
    {playing && <S.Done disabled={items.length < minimum} onClick={finish}>Готово</S.Done>}
  </Game>
}
