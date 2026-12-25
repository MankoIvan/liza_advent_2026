import { useState } from 'react'
import { Spoiler } from '../../../components/Postcard/styles'
import { colors, levels, sizes } from '../game'
import * as S from './styles'

const pencils = ['#ba4227', '#326493', '#b7790b', '#895087']
const leaves = [
  'M0 0 Q-44 -22 -27 -48 Q-14 -57 0 -46 Q14 -57 27 -48 Q44 -22 0 0Z',
  'M0 0 Q-16 -23 0 -64 Q17 -24 0 0Z',
  'M0 0 C-58 -37 -20 -65 0 -43 C22 -66 55 -35 0 0Z',
  'M0 0 Q-39 -27 0 -63 Q39 -27 0 0Z',
]

function leaf(type: number) {
  return <>
    <path d={leaves[type]} />
    <path d="M0 0Q-2 -18 0 -42" />
    {type === 0 && <path d="M-26 -25L-9 -22M26 -25L9 -22M-29 -38L-8 -33M29 -38L8 -33" />}
  </>
}

function sketchPlant(type: number, height: number) {
  if (type === 1) return <g fill="#fff6e4">
    {[-1, 1, 0].map(side => <g key={side}
      transform={`scale(1 ${height / 160}) rotate(${side * 17}) scale(1.12 ${side ? 2 : 2.5})`}>
      {leaf(type)}
    </g>)}
  </g>
  const tip = [52, 64, 49, 63][type]
  const top = height - tip
  return <g fill="#fff6e4">
    <path d={`M0 0Q-4 ${-height/2} 0 ${-top-8}`} />
    {[0, 1, 2, 3, 4].map(i => <g key={i}
      transform={`translate(0 ${-12 - i * (top - 12) / 4}) rotate(${i === 4 ? 0 : i%2 ? 47 : -47}) scale(${i === 4 ? 1 : .8})`}>
      {leaf(type)}
    </g>)}
  </g>
}

function Sketch({ index, foliage }: { index: number; foliage: boolean }) {
  const { pots, plants } = levels[index].example
  return <svg viewBox="0 0 740 492" role="img" aria-label={`Эскиз композиции ${index + 1}`}>
    <defs>
      <pattern id="hatch" width="8" height="9" patternUnits="userSpaceOnUse">
        <path d="M-1 8L9 1" stroke="#675540" strokeWidth="1.5" opacity=".45" />
      </pattern>
      <filter id="graphite" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency=".12" numOctaves="2" result="grain" />
        <feDisplacementMap in="SourceGraphic" in2="grain" scale="4" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </defs>
    <g filter="url(#graphite)" stroke="#55483b" fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 451Q404 448 729 451M21 455L700 454M29 463Q380 466 717 461" opacity=".7" />
      {sizes.map(i => {
        const height = 82 + pots[i] * 16
        const stem = 156 + plants[i] * 16
        const type = colors.plants[plants[i]]
        const ink = index === 2 && !foliage ? pencils[type] : '#55483b'
        return <g key={i} transform={`translate(${70 + 100*i} ${448-height})`}>
          <ellipse cy={height} rx="39" ry="5" fill="url(#hatch)" stroke="none" />
          <path d={`M-43 0L-31 ${height-5}Q-2 ${height+4} 31 ${height-5}L43 0M-42 10Q0 24 42 10`} stroke={ink} />
          <path d={`M42 9L30 ${height-5}L12 ${height}L26 13Z`} fill="url(#hatch)" stroke="none" />
          <ellipse rx="43" ry="9" stroke={ink} fill="url(#hatch)" />
          {foliage ? <g transform={`translate(0 ${height*.77}) scale(.65)`}>{leaf(type)}</g>
            : <path d={`M-35 ${height-20}q35 10 70 0m-70 6q35 10 70 0`} stroke={ink} />}
          {foliage ? sketchPlant(type, stem) : <>
            <path d={`M0 0Q-6 ${-stem/2} 0 ${42-stem}`} />
            {[0, 1, 2, 3].map(j => <g key={j} transform={`translate(0 ${-15-j*(stem-104)/4}) rotate(${j%2 ? 52 : -52}) scale(.56 .76)`} fill="#fff6e4">
              {leaf(3)}
            </g>)}
            <g transform={`translate(0 ${42-stem})`} stroke={ink}>
              {Array.from({length: 10}, (_, j) => <ellipse key={j} cy="-24" rx="10" ry="18" transform={`rotate(${j*36})`} />)}
              <circle r="11" fill="url(#hatch)" />
            </g>
          </>}
        </g>
      })}
    </g>
  </svg>
}

export function Hints({ found, foliage }: { found: number[]; foliage: boolean }) {
  const [active, setActive] = useState(0)
  const [shown, setShown] = useState<number[]>([])
  const visible = shown.includes(active)
  return <>
    <h2 id="dialog-title">Подсказки</h2>
    <S.Tabs role="tablist" aria-label="Композиции">
      {levels.map((_, i) => {
        const done = found.includes(i)
        return <button key={i} role="tab" id={`clue-${i}`} aria-selected={active === i}
          aria-controls="sketch" tabIndex={active === i ? 0 : -1} data-done={done}
          aria-label={`Композиция ${i+1}${done ? ', собрана' : ''}`}
          onClick={() => setActive(i)}
          onKeyDown={event => {
            const offset = event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0
            if (!offset) return
            event.preventDefault()
            const next = (i + offset + levels.length) % levels.length
            setActive(next)
            document.getElementById(`clue-${next}`)?.focus()
          }}>{done ? '★' : i + 1}</button>
      })}
    </S.Tabs>
    <S.Paper role="tabpanel" aria-labelledby={`clue-${active}`} id="sketch">
      {visible ? <Sketch index={active} foliage={foliage} />
        : <Spoiler aria-label={`Показать подсказку ${active + 1}`} onClick={() => setShown([...shown, active])} />}
    </S.Paper>
    <p style={{ visibility: visible ? 'hidden' : 'visible' }}>Коснись точек, чтобы увидеть эскиз.</p>
  </>
}
