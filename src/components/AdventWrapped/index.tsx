import { useLayoutEffect, useRef } from 'react'
import type { AccessRole } from '../../access'
import { useAlbum } from './album'
import { story } from './story'
import { Illustration } from './Scenes'
import { useShow } from './useShow'
import * as S from './styles'

const paths = {
  back: 'M20 12H4m7-7-7 7 7 7', next: 'M4 12h16m-7-7 7 7-7 7',
  close: 'M5 5l14 14m0-14L5 19', restart: 'M4 11a8 8 0 1 1 2 7M4 4v7h7',
  pause: 'M9 5v14m6-14v14', play: 'M7 4v16l12-8Z',
  mute: 'M3 9h4l5-4v14l-5-4H3Zm13 1 5 5m0-5-5 5',
  volume: 'M3 9h4l5-4v14l-5-4H3Zm13 0q3 3 0 6m3-9q6 6 0 12',
}

function Icon({ name }: { name: keyof typeof paths }) {
  return <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none"
    stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>
}

function Decoration() {
  return <S.Sky aria-hidden="true">
    {Array.from({ length: 44 }, (_, i) => <i key={i} style={{
      left: ((i * 42.39 + 4) % 97) + '%', top: ((i * 29.63 + i * i * .12 + 9) % 93 + 3) + '%',
      animationDelay: -i*.31+'s',
    }} />)}
    {[0,1,2,3].map(i => <svg key={i} viewBox="0 0 162 122">
      <g fill="none" stroke="currentColor" strokeWidth="1.15">
        <path d="M0 17Q86 3 145 48M27 0Q35 65 96 87M0 49Q52 66 66 116M0 7Q56 24 83 53" />
        {Array.from({length: 10}, (_, j) => <g key={j}>
          <path transform={`translate(${42+j*9},${15+j*j*.27}) rotate(${j*3})`} d="M0 0Q10 -15 25 -15M0 0Q10 10 26 15" />
          <path transform={`translate(${7+j*6},${51+j*3+j*j*.32}) rotate(${20+j*4})`} d="M0 0Q6 -8 19 -11M0 0Q5 11 22 17" />
        </g>)}
      </g>
      <g fill="currentColor"><circle cx="87" cy="67" r="4"/><circle cx="98" cy="69" r="3"/><circle cx="92" cy="59" r="3.5"/></g>
    </svg>)}
  </S.Sky>
}

type Props = { won: ReadonlySet<number>; role: AccessRole; onClose: () => void }

export default function AdventWrapped({ won, role, onClose }: Props) {
  const personal = useAlbum(won, role)
  const { index, go, automatic, scene, page, progress, paused, setPaused, quiet, sound, toggleSound, backward, still } = useShow(onClose)
  const start = useRef<{ x: number; y: number } | null>(null)
  const end = scene.id === 'film'
  const cover = scene.id === 'cover'
  useLayoutEffect(() => {
    page.current?.focus({ preventScroll: true })
  }, [page, index])

  return <S.Show data-color={scene.color} data-paused={paused} data-still={still} data-scene={scene.id}>
    <Decoration />
    <S.Top>
      <button onClick={onClose} aria-label="Закрыть итоги"><Icon name="close" /></button>
      <S.Progress aria-hidden="true">{story.map((s, i) => <div key={s.id}>
        <div ref={i === index ? progress : undefined} style={{ transform: i === index ? undefined : i < index ? 'scaleX(1)' : 'scaleX(0)' }} />
      </div>)}</S.Progress>
      <button onClick={toggleSound} aria-label={sound ? 'Выключить звук' : 'Включить звук'} aria-pressed={sound}>
        <Icon name={sound ? 'volume' : 'mute'} />
      </button>
    </S.Top>
    <S.Leaf ref={page} tabIndex={-1} aria-labelledby="wrapped-title"
      key={scene.id} data-back={backward}
      onPointerDown={e => {
        start.current = e.button === 0 && e.isPrimary && !(e.target as Element).closest('dialog, a') ? { x:e.clientX, y:e.clientY } : null
      }}
      onPointerCancel={() => { start.current = null }}
      onPointerUp={e => {
        const point = start.current
        start.current = null
        if (!point || (e.target as Element).closest('dialog, a')) return
        const dx = e.clientX-point.x
        const dy = e.clientY-point.y
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) go(index + (dx > 0 ? -1 : 1))
        else if (!(e.target as Element).closest('button') && Math.hypot(dx, dy) < 10) go(cover || e.clientX > innerWidth * .32 ? index+1 : index-1)
      }}>
      <S.Copy>
        <small>{scene.label}</small>
        <h1 id="wrapped-title" aria-live="polite">{scene.title} <em>{scene.accent}</em></h1>
        <p>{scene.text}</p>
        {'aside' in scene && <p>{scene.aside}</p>}
      </S.Copy>
      <Illustration personal={personal} index={index} scene={scene} muted={!sound} hold={() => { if (!quiet) setPaused(true) }} />
    </S.Leaf>
    <S.Bottom>
      {!cover && <button aria-label="Сначала" title="Сначала" onClick={() => go(0)}><Icon name="restart" /></button>}
      {!cover && <button aria-label="Назад" onClick={() => go(index-1)}><Icon name="back" /></button>}
      {automatic && !quiet && <button className="primary" aria-label={paused ? 'Продолжить' : 'Пауза'} onClick={() => setPaused(!paused)}>
        <Icon name={paused ? 'play' : 'pause'} />
      </button>}
      {cover && <button className="begin" onClick={() => go(1)}>Развернуть историю <Icon name="next" /></button>}
      {automatic && <button aria-label="Вперёд" onClick={() => go(index+1)}><Icon name="next" /></button>}
      {end && <button className="exit" onClick={onClose}>Закрыть</button>}
      {!cover && <span style={{ fontVariantNumeric: 'tabular-nums' }}>{index+1} / {story.length}</span>}
    </S.Bottom>
  </S.Show>
}
