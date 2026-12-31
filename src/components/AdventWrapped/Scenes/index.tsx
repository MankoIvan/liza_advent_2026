import { useEffect, useState, type CSSProperties } from 'react'
import { album, picture, type Personal } from '../album'
import { Keepsake } from '../Keepsake'
import history from '../history.json'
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

function Delivery({ hold }: { hold: () => void }) {
  const [delivered, setDelivered] = useState(false)
  return <button className="delivery" onClick={() => { hold(); setDelivered(!delivered) }}>
    <span className="ticket" aria-live="polite">
      <small>✦ GitHub Pages ✦</small>
      {delivered ? <>
        <b>Доставлено ♥</b>
        <i>Читаешь? Значит, дождался!</i>
      </> : <>
        <time dateTime="PT1H7M31S">1:07:31</time>
        <i>и всё ещё в очереди…</i>
      </>}
      <span className="stub">Лизе лично</span>
    </span>
    <span className="action">{delivered ? 'Вернуть талон' : 'Чем всё кончилось?'}</span>
  </button>
}

function Quiz({ scene, hold }: { scene: Extract<Scene, {answer: number}>; hold: () => void }) {
  const [choice, setChoice] = useState<number>()
  return <div className="quiz">
    <div>{scene.options.map(n => <button key={n} aria-pressed={choice === n} aria-disabled={choice !== undefined}
      data-answer={choice !== undefined && n === scene.answer}
      onClick={() => { if (choice === undefined) { hold(); setChoice(n) } }}>{n}</button>)}</div>
    <p aria-live="polite">{choice === undefined ? 'Выбери одно число' :
      choice === scene.answer ? 'Точно! Как ты догадалась?' : `А вот и ответ — ${scene.answer}!`}</p>
  </div>
}

function Drafts({ hold }: Pick<Props, 'hold'>) {
  const [index, turn] = useState(0)
  return <button className="drafts" onClick={() => { hold(); turn((index+1)%3) }}>
    <span aria-live="polite">
      {index === 0 && <img src={picture('bullfinch')} alt="Снегирь с письмом у заснеженного дома" draggable={false} />}
      {index === 1 && <span className="ideas">✧ Распутай гирлянду<br/>✧ Найди отличия<br/>✧ Реши нонограмму</span>}
      {index === 2 && <span className="snacks"><img src={picture('first-pingui')} alt="Первый Kinder Pingui" />
        <img src={picture('first-soap')} alt="Первое хозяйственное мыло" /></span>}
      <i>{['Кто принёс письмо', 'Игры, оставшиеся на бумаге', 'Первое меню Змейки'][index]}</i>
    </span>
    <span className="pager">{index+1} / 3 · Листать ↻</span>
  </button>
}

function Awards({ awards, hold }: Pick<Personal, 'awards'> & Pick<Props, 'hold'>) {
  const [index, choose] = useState(0)
  const award = awards[index]
  function step(delta: number) {
    hold()
    choose((index + delta + awards.length) % awards.length)
  }
  return <div className="awards">
    <div aria-live="polite">
      <div className="medal">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d={games[award.game.id].icon} /></svg>
      </div>
      <strong>{award.title}</strong>
      <span>{award.game.name}</span>
      {award.result ? <i>{award.result}</i> : <i aria-hidden="true">✧&ensp;✦&ensp;✧</i>}
      {award.legacy && <small>За победу до учёта очков</small>}
    </div>
    {awards.length > 1 && <div className="turns">
      <button onClick={() => step(-1)} aria-label="Предыдущая награда">←</button>
      <span>{index+1} / {awards.length}</span>
      <button onClick={() => step(1)} aria-label="Следующая награда">→</button>
    </div>}
  </div>
}

function Favorite({ personal: {winner, vote}, hold }: Pick<Props, 'personal' | 'hold'>) {
  const [picking, setPicking] = useState(!winner)
  if (picking || !winner) return <div className="album ballot">
    <div>{album.map(game => <button key={game.id} aria-label={game.name}
      onClick={() => { hold(); vote(game); setPicking(false) }}>
      <img src={game.src} alt="" draggable={false} />
    </button>)}</div>
  </div>
  return <div className="trophy">
    <svg viewBox="0 0 220 205" role="img" aria-label="Золотой кубок">
      <defs>
        <linearGradient id="gold">
          <stop stopColor="#b66a24"/><stop offset=".32" stopColor="#fff3a7"/>
          <stop offset=".65" stopColor="#f4b437"/><stop offset="1" stopColor="#ae5916"/>
        </linearGradient>
      </defs>
      <g fill="none" stroke="#b87725" strokeWidth="8">
        <path d="M56 32H16Q15 95 75 96M164 32h40q1 63-59 64"/>
      </g>
      <path fill="url(#gold)" stroke="#ae5916" d="M44 16h132q-3 91-55 104v28l28 15H71l28-15v-28Q47 107 44 16Z"/>
      <rect x="36" y="9" width="148" height="13" rx="6" fill="url(#gold)"/>
      <path fill="#8a2237" d="M68 162h84l9 23H59Z"/>
      <rect x="51" y="185" width="118" height="10" rx="4" fill="url(#gold)"/>
      <path d={games[winner.id].icon} transform="translate(82 37) scale(2.35)" stroke="#752537" strokeWidth="1.6" fill="none" strokeLinejoin="round" strokeLinecap="round"/>
    </svg>
    <strong aria-live="polite">{winner.name}</strong>
    <button onClick={() => { hold(); setPicking(true) }}>Выбрать другую</button>
  </div>
}

type Props = { personal: Personal; scene: Scene; hold: () => void; muted: boolean }
function Artwork({ scene, hold, muted, personal }: Props) {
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
    case 'midnight': return <figure className="ledger">
      <figcaption>До открытия <i>мин · сек</i></figcaption>
      {history.changes.map(({game, date, seconds}) =>
        <div key={date}><small>{date}.12</small> {game}
          <b>{seconds < 0 && '−'}{Math.floor(Math.abs(seconds)/60)}:{String(Math.abs(seconds)%60).padStart(2,'0')}</b>
        </div>)}
      <em>По времени правок в Git</em>
    </figure>
    case 'guess-pages':
    case 'guess-map': return <Quiz scene={scene} hold={hold} />
    case 'checks': return <div className="checks">
      <Count value={history.testCount} /><i>автотест</i>
      <div>{['Открыть окошко', 'Свернуть игру', 'Вернуться к змейке'].map((step,i) =>
        <span key={step} style={vars(i)}>✓ {step}</span>)}</div>
    </div>
    case 'drafts': return <Drafts hold={hold} />
    case 'awards': return <Awards awards={personal.awards} hold={hold} />
    case 'favorite': return <Favorite personal={personal} hold={hold} />
    case 'keepsake': return <Keepsake personal={personal} hold={hold} />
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
    case 'deploy': return <Delivery hold={hold} />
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
    const sources = next.id === 'album' || next.id === 'favorite' ? album.map(g => g.src) : next.art.map(picture)
    for (const src of sources) {
      const image = new Image()
      image.decoding = 'async'
      image.src = src
    }
  }, [index])
  return <Plate><Artwork {...props} /></Plate>
}
