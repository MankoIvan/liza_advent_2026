import { useRef, useState, type PointerEvent } from 'react'
import { createPortal } from 'react-dom'
import { CalendarDialog } from '../../components/CalendarDialog'
import { Hints } from './Hints'
import { EasyModeToggle } from '../../components/EasyModeToggle'
import { GameHeader } from '../../components/GameHeader'
import { GameOverlayActions } from '../../components/GameOverlayActions'
import { BackButton } from '../../components/GamePage/styles'
import { Game, Overlay } from '../boardStyles'
import { games } from '../registry'
import { resultTitle } from '../resultTitle'
import type { GameDifficulty, GameProps } from '../types'
import { useGamePause } from '../useGamePause'
import { colors, easyShelf, levels, sizes, startShelf, movePiece, type Piece } from './game'
import garden from './assets/garden.png'
import leaves from './assets/leaves.png'
import * as S from './styles'

type Mode = 'flowers' | 'foliage'
type Phase = 'ready' | 'playing' | 'paused' | 'won' | 'finished'
type Drag = Piece & { pointer: number; x: number; y: number; dx: number; moving: boolean; target: number }

// Границы рисунков на прозрачном листе 1536 × 1024.
const themes = {
  flowers: {
    label: 'Цветы',
    image: garden,
    names: ['коралловый', 'голубой', 'жёлтый', 'сиреневый'],
    plants: { edges: [6, 239, 458, 668, 888, 1105, 1312, 1533], top: 43, height: 514 },
    pots: { edges: [10, 230, 449, 666, 881, 1098, 1315, 1535], top: 631, height: 346 },
  },
  foliage: {
    label: 'Растения',
    image: leaves,
    names: ['монстера', 'сансевиерия', 'золотистая лиана', 'бордовый фикус'],
    plants: { edges: [3, 206, 436, 656, 872, 1080, 1295, 1535], top: 40, height: 526 },
    pots: { edges: [3, 224, 445, 661, 875, 1093, 1313, 1534], top: 640, height: 320 },
  },
}
const slotWidth = 100 / sizes.length
const soil = (size: number) => 0.82 + size * 0.16

// Края соседних листьев заходят в один столбец атласа на разной высоте.
// Разделители идут сверху вниз по прозрачным промежуткам в garden.png.
const flowerEdges = [
  [[6, 43], [6, 557]],
  [[239, 43], [239, 557]],
  [[465, 43], [465, 175], [451, 215], [451, 250], [455, 557]],
  [[674, 43], [674, 180], [658, 220], [658, 240], [673, 260], [673, 380], [661, 410], [661, 557]],
  [[892, 43], [892, 180], [880, 220], [880, 255], [885, 290], [885, 350], [878, 390], [878, 557]],
  [[1110, 43], [1110, 175], [1094, 220], [1094, 280], [1085, 315], [1085, 335],
    [1110, 360], [1110, 378], [1093, 403], [1093, 557]],
  [[1316, 43], [1316, 190], [1310, 218], [1310, 244], [1298, 290], [1298, 375], [1315, 415], [1315, 557]],
  [[1533, 43], [1533, 557]],
]

type Crop = { left: number; right: number; outline: number[][] }

const flowerCrops = sizes.map(i => ({
  left: Math.min(...flowerEdges[i].map(([x]) => x)),
  right: Math.max(...flowerEdges[i+1].map(([x]) => x)),
  outline: [...flowerEdges[i], ...flowerEdges[i+1].toReversed()],
}))

const leafCrops: Partial<Record<number, Crop>> = {
  1: {
    left: 202, right: 448,
    outline: [
      [202, 40], [430, 40], [430, 153], [442, 178], [440, 215],
      [424, 270], [424, 296], [448, 335], [448, 373], [425, 422],
      [425, 566], [213, 566], [213, 296], [202, 268],
    ],
  },
  2: {
    left: 426, right: 661,
    outline: [
      [426, 40], [651, 40], [651, 305], [661, 331], [661, 566],
      [432, 566], [432, 418], [447, 382], [447, 334], [426, 302],
      [426, 263], [443, 211], [443, 178], [426, 160],
    ],
  },
}

function Artwork({ kind, size, mode }: { kind: Piece['kind']; size: number; mode: Mode }) {
  const sprites = themes[mode]
  const { edges, top, height } = sprites[kind]
  const crop = kind === 'plants' ? (mode === 'foliage' ? leafCrops : flowerCrops)[size] : undefined
  const left = crop?.left ?? edges[size]
  const width = (crop?.right ?? edges[size + 1]) - left
  const outline = crop?.outline.map(([x, y]) => `${100 * (x - left) / width}% ${100 * (y - top) / height}%`)
  return <S.Art aria-hidden="true">
    <S.Sprite style={{
      backgroundImage: `url(${sprites.image})`,
      backgroundSize: `${153600 / width}% ${102400 / height}%`,
      backgroundPosition: `${100 * left / (1536 - width)}% ${100 * top / (1024 - height)}%`,
      clipPath: outline && `polygon(${outline.join(',')})`,
    }} />
    {kind === 'plants' && <S.Root viewBox="0 0 60 42">
      <path d="M29 0Q29 8 21 9T17 19L26 24L34 22L42 14Q46 8 32 6L31 0Z" fill="#88502b" stroke="#4e2c1a" strokeWidth="2" />
      <g fill="none" stroke="#64341b" strokeWidth="2.4" strokeLinecap="round">
        <path d="M29 8Q23 18 29 25T26 40M23 15Q11 18 14 27L9 33M33 14Q34 22 41 25T44 36M28 27L20 33M39 24L48 24" />
        <path d="M28 7L22 14L24 19M32 9Q39 13 32 18" stroke="#e4a354" />
      </g>
    </S.Root>}
  </S.Art>
}

export default function Plants({ role, completed, onWin, onPostcard }: GameProps) {
  const [difficulty, setDifficulty] = useState<GameDifficulty>(role === 'admin' ? 'easy' : 'normal')
  const [mode, setMode] = useState<Mode>('flowers')
  const [choice, setChoice] = useState<Mode>('flowers')
  const [phase, setPhase] = useState<Phase>('ready')
  const [shelf, setShelf] = useState(startShelf)
  const initialShelf = useRef(shelf)
  const [found, setFound] = useState<number[]>([])
  const [celebration, setCelebration] = useState<number | null>(null)
  const [showHints, setShowHints] = useState(false)
  const [selected, setSelected] = useState<Piece | null>(null)
  const [drag, setDrag] = useState<Drag | null>(null)
  const [title, setTitle] = useState('')
  const moved = useRef(false)
  const row = useRef<HTMLDivElement>(null)
  const lifted = drag?.moving ? drag : selected
  const preview = drag ? movePiece(shelf, drag, drag.target) : shelf
  const visibleMode = phase === 'ready' ? choice : mode
  const foliage = visibleMode === 'foliage'
  const easy = difficulty === 'easy'
  const goal = easy ? 1 : levels.length
  const stars = found.length
  const playing = phase === 'playing'

  function pause() {
    setShowHints(false)
    setDrag(null)
    setSelected(null)
    setPhase('paused')
  }
  useGamePause(playing, pause, !showHints)

  function begin() {
    setMode(choice)
    setFound([])
    setCelebration(null)
    initialShelf.current = easy ? easyShelf : startShelf()
    setShelf(initialShelf.current)
    setPhase('playing')
  }

  function place(piece: Piece, target: number) {
    setSelected(null)
    const next = movePiece(shelf, piece, target)
    if (next === shelf) return
    setShelf(next)
    const match = levels.findIndex((level, i) => !found.includes(i) && level.solved(next))
    setCelebration(match < 0 ? null : match)
    if (match < 0) return
    setFound([...found, match])
    if (stars + 1 === goal) {
      setTitle(resultTitle({ replay: completed, won: true }))
      setPhase('won')
      onWin()
    }
  }

  function finishCelebration() {
    if (stars < goal) {
      setShelf(initialShelf.current)
      setCelebration(null)
    }
  }

  function tap(piece: Piece) {
    if (selected?.kind === piece.kind) place(selected, piece.index)
    else setSelected(piece)
  }

  function column(event: PointerEvent) {
    const box = row.current!.getBoundingClientRect()
    return Math.floor((event.clientX - box.left) * sizes.length / box.width)
  }

  return <Game>
    <GameHeader title={games.plants.title} scoreLabel="Звёзды" score={'★'.repeat(stars) + '☆'.repeat(goal - stars)}
      onPause={playing ? pause : undefined} />
    <S.Board data-won={phase === 'won'}>
      {celebration !== null && <S.Star onAnimationEnd={finishCelebration} key={celebration} aria-hidden="true" data-paused={phase === 'paused'}>★</S.Star>}
      <S.Row key={phase === 'ready' ? 'preview' : 'shelf'} ref={row} data-solved={celebration !== null} data-paused={phase === 'paused'}
        onPointerMove={e => {
          if (drag?.pointer !== e.pointerId) return
          const dx = e.clientX - drag.x
          const moving = drag.moving || Math.hypot(dx, e.clientY - drag.y) >= 5
          if (moving) setDrag({ ...drag, dx, moving, target: column(e) })
        }}
        onPointerUp={e => {
          if (drag?.pointer !== e.pointerId) return
          setDrag(null)
          moved.current = drag.moving || Math.abs(e.clientX - drag.x) >= 5
          if (moved.current) place(drag, column(e))
        }}
        onLostPointerCapture={e => { if (drag?.pointer === e.pointerId) setDrag(null) }}>
        {sizes.map(index => <S.Slot key={index} data-target={drag?.target === index && drag.index !== index} />)}
        {sizes.flatMap(size => (['plants', 'pots'] as const).map(kind => {
          const index = shelf[kind].indexOf(size)
          const destination = preview[kind].indexOf(size)
          const plant = kind === 'plants'
          const label = plant ? (foliage ? 'Растение' : 'Цветок') : 'Горшок'
          const name = themes[visibleMode].names[colors[kind][size]]
          const held = drag?.index === index && (drag.kind === 'pots' || plant)
          const raised = lifted?.index === index && (lifted.kind === 'pots' || plant)
          const bare = raised && lifted.kind === 'plants'
          const base = plant ? soil(preview.pots[destination]) : 0
          const bottom = bare ? soil(6) + 0.62 : base + (raised ? 0.22 : 0)
          const delay = celebration === 2 ? Math.abs(3 - index) : celebration === 1 ? 0 : index
          return <S.Item key={kind + size} disabled={!playing || celebration !== null}
            aria-label={`${label} ${index+1}, ${name}, рост ${size+1}`}
            aria-pressed={selected?.kind === kind && selected.index === index}
            data-held={held} data-bare={bare} data-raised={raised}
            style={{
              height: (plant ? 1.56 + size * 0.16 : soil(size) / 0.89) * slotWidth + 'cqw',
              bottom: bottom * slotWidth + 'cqw',
              transform: held ? `translateX(calc(${index * 100}% + ${drag.dx}px))` : `translateX(${destination * 100}%)`,
              zIndex: (raised ? 3 : 0) + Number(plant),
              animationDelay: 300 + delay * 75 + 'ms',
            }}
            onClick={e => { if (!e.detail || !moved.current) tap({ kind, index }) }}
            onPointerDown={e => {
              if (!e.isPrimary || e.button !== 0 || drag) return
              moved.current = false
              e.currentTarget.setPointerCapture(e.pointerId)
              setDrag({ kind, index, pointer: e.pointerId, dx: 0, x: e.clientX, y: e.clientY, moving: false, target: index })
            }}>
            <Artwork kind={kind} size={size} mode={visibleMode} />
          </S.Item>
        }))}
      </S.Row>
      {!playing && <Overlay>
        {phase === 'ready' && <EasyModeToggle role={role} difficulty={difficulty} onChange={setDifficulty} />}
        {phase === 'paused' && <h2>Пауза</h2>}
        {(phase === 'won' || phase === 'finished') && <><h2>{title}</h2><p>Звёзд собрано — {stars} из {goal}</p></>}
        {phase !== 'paused' && <S.Modes aria-label="Режим игры">
          {(['flowers', 'foliage'] as const).map(option => <label key={option}>
            <input type="radio" name="plants-mode" checked={choice === option} onChange={() => setChoice(option)} />
            <span><Artwork kind="plants" size={2} mode={option} /></span>
            {themes[option].label}
          </label>)}
        </S.Modes>}
        <GameOverlayActions phase={phase} completed={completed} onPostcard={onPostcard}
          onPlay={() => phase === 'paused' ? setPhase('playing') : begin()}
          onFinish={() => {
            setTitle(resultTitle({ replay: completed, won: false }))
            setPhase('finished')
          }}>
          <p>Выбери цветы или комнатные растения. {easy
            ? 'Для победы достаточно одной звезды за любую из трёх композиций.'
            : 'Собери три звезды в одном режиме, чтобы открыть открытку.'}</p>
          <p>Потяни за горшок, чтобы перенести его вместе с растением. Потяни за само растение, чтобы пересадить его. Соседи сдвинутся и освободят место.</p>
          <p>Можно и двумя касаниями. Выбери растение, затем коснись растения на нужном месте. С горшками так же.</p>
          {!easy && <p>На одной полке спрятаны три разных способа навести порядок. Ищи их в любом порядке. За каждое новое решение получишь звезду. После первых двух звёзд растения и горшки вернутся на исходные места.</p>}
          {easy && <p>В лёгком режиме до победы остался один ход.</p>}
        </GameOverlayActions>
      </Overlay>}
    </S.Board>
    {playing && <BackButton aria-haspopup="dialog" onClick={() => setShowHints(true)}>Подсказки</BackButton>}
    {showHints && createPortal(
      <CalendarDialog screen="rules" onClose={() => setShowHints(false)}>
        <Hints found={found} foliage={foliage} />
      </CalendarDialog>, document.body)}
  </Game>
}
