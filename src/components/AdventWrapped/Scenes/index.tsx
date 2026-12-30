import { useEffect, useState, type CSSProperties } from 'react'
import { dayNumbers, days } from '../../../calendar/days'
import { games } from '../../../games/registry'
import { calendarYear } from '../../../calendar/dates'
import face from '../../../games/snake/assets/face.png'
import cake from '../../../games/snake/assets/pingui.png'
import pose from '../../../games/work/assets/upper.png'
import star from '../../../games/tree/assets/star.png'
import { Outro } from '../../Outro'
import { pages, story, type Scene } from '../story'
import data from '../wrapped-data.json'
import { Plate } from './styles'

const files = import.meta.glob<string>('../art/*.jpg', { eager: true, import: 'default' })
const picture = (name: string) => files[`../art/${name}.jpg`]
const album = dayNumbers.map(day => {
  const id = days[day].game
  return { day, name: games[id].title, src: picture(id === 'work' ? 'desk' : id + '-mini') }
})
const offset = (new Date(calendarYear, 11, 1).getDay() + 6) % 7
const vars = (i: number) => ({ '--i': i } as CSSProperties)

function Count({ value }: { value: number }) {
  return <strong aria-label={String(value)}><span aria-hidden="true" data-count={value}>{value}</span></strong>
}

function Album({ hold }: { hold: () => void }) {
  const [index, choose] = useState(0)
  return <div className="album">
    <div>{album.map((game, i) => <button key={game.day} style={vars(i)} aria-pressed={i === index}
      aria-label={game.name} onClick={() => { hold(); choose(i) }}>
      <img src={game.src} alt="" draggable={false} />
    </button>)}</div>
    <p aria-live="polite">№{album[index].day} · {album[index].name}</p>
  </div>
}

function Heat() {
  return <figure className="calendar">
    <figcaption>Декабрь <i>{calendarYear}</i></figcaption>
    <div>{['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map(d => <small key={d}>{d}</small>)}
      {data.heat.map((n, i) => <span key={i} style={{ ...vars(i), gridColumnStart: i ? undefined : offset + 1 }}
        data-level={n === 0 ? 0 : n < 3 ? 1 : n < 6 ? 2 : 3}
        aria-label={`${i + 1} декабря, коммитов — ${n}`} title={`Коммитов — ${n}`}>{i+1}</span>)}
    </div>
    <b>Всего коммитов · {data.commits}</b>
  </figure>
}

function Portrait({ name, alt }: { name: string; alt: string }) {
  return <div className="arch">
    <img alt={alt} src={picture(name)} draggable={false} />
    <svg viewBox="0 0 100 100" aria-hidden="true">
      {Array.from({ length: 28 }, (_, i) => <circle key={i} cx={(i*61)%100} cy={(i*41)%100}
        r={i%4 ? .33 : .7} style={vars(i)} />)}
    </svg>
  </div>
}

function Pirates({ hold }: { hold: () => void }) {
  const [after, change] = useState(false)
  return <button className="pirates" onClick={() => { hold(); change(!after) }}>
    <img className="photo" key={String(after)} src={picture(after ? 'round' : 'pirates')}
      alt={after ? 'Окончательные круглые коты' : 'Первый лист с усатыми пиратами'} />
    <span>{after ? '↶ Вернуть бандитов' : 'Сделать помилее ↗'}</span>
  </button>
}

type Props = { scene: Scene; hold: () => void; muted: boolean }
function Artwork({ scene, hold, muted }: Props) {
  const photo = (alt: string) => <img className="photo" src={picture(scene.art[0]!)} alt={alt} draggable={false} />
  switch (scene.id) {
    case 'cover': return <Portrait name="cover" alt="Лиза у ёлки развязывает золотой бант" />
    case 'idea': return <div className="note">
      <small>{data.idea} МСК</small>
      <p>План на декабрь</p>
      <s>Раздать подарки</s>
      <div>{data.firstBatch} <em>+</em> {data.firstBatch}</div>
      <i>идей для игр</i>
      <img src={star} alt="" />
    </div>
    case 'album': return <Album hold={hold} />
    case 'heat': return <Heat />
    case 'night': return <div className="night">
      <time>{data.latest}</time>
      <div><div className="face"><img src={face} alt="Змейка жуёт" /></div>
        <img src={cake} alt="Kinder Pingui" /></div>
    </div>
    case 'paper': return <div className="stack">
      <div><small>Декабрь для Лизы</small><Count value={pages} /><i>страниц</i></div>
    </div>
    case 'team': return <div className="snapshot">{photo('Иван за ноутбуком думает о Лизе')}<i>Отдел «давай ещё»</i></div>
    case 'tokens': return <div className="orbit">
      {[0,1,2].map(i => <div key={i} style={vars(i)} />)}
      <Count value={data.tokenMillions} /><i>млн токенов</i>
    </div>
    case 'map': return <div className="stamp">
      {photo('Красная площадь с карточки Москвы')}
      <i>Москва</i><b>×{data.squares}</b>
    </div>
    case 'hands': return <div className="office">{photo('У Лизы в офисе четыре руки')}
      <img className="pose" src={pose} alt="В игре снова две" /></div>
    case 'books': return <div className="checkout">{photo('Иван читает бесконечный чек, Лиза расставляет книги')}
      <span>«{data.quotes.hand}»</span></div>
    case 'pirates': return <Pirates hold={hold} />
    case 'boss': return <div className="boss">{photo('Огромный кот в крошечной коробке')}</div>
    case 'tree': return <div className="tree">{photo('Лиза показывает нарисованную ёлку')}
      <div>{data.treeDays.map((day,i) => <span key={day} style={vars(i)}>{day}</span>)}</div></div>
    case 'letter': return <Portrait name="look" alt="Лиза поднимает взгляд на Ваню" />
    case 'film': return <div className="cinema"><Outro muted={muted}>
      <Portrait name="window" alt="В окне заснеженного дома горит свет" />
    </Outro></div>
  }
}

export function Illustration({ index, ...props }: Props & { index: number }) {
  useEffect(() => {
    const next = story[index+1]
    if (!next) return
    const sources = next.id === 'album' ? album.map(g => g.src) : next.art.map(picture)
    for (const src of sources) {
      const image = new Image()
      image.decoding = 'async'
      image.src = src
    }
  }, [index])
  return <Plate><Artwork {...props} /></Plate>
}
