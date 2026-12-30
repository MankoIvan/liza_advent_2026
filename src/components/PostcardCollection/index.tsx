import { useEffect, useLayoutEffect, useRef } from 'react'
import { days, type DayNumber } from '../../calendar/days'
import { decemberDate } from '../../calendar/dates'
import { games, type Illustration } from '../../games/registry'
import { CalendarIcon } from '../CalendarIcon'
import * as S from './styles'

type Props = {
  collected: DayNumber[]
  pictureDay?: DayNumber
  picture: 'preview' | 'postcard'
  onOpen: (picture: string) => void
  onClose: () => void
  onWrapped?: () => void
  onBack: () => void
}

export function PostcardCollection({ collected, pictureDay, picture, onOpen, onClose, onBack, onWrapped }: Props) {
  useEffect(() => {
    if (pictureDay) return
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape' && !document.querySelector('dialog[open]')) onBack()
    }
    window.addEventListener('keydown', escape)
    return () => window.removeEventListener('keydown', escape)
  }, [pictureDay, onBack])

  return <S.Album>
    <S.Header>
      <S.Home type="button" onClick={onBack} aria-label="В гостиную" title="В гостиную">
        <CalendarIcon name="room" />
      </S.Home>
      <h1>Коллекция открыток</h1>
    </S.Header>
    {onWrapped && <S.Wrapped type="button" onClick={onWrapped}>✦ Advent Wrapped · Как я делал твой декабрь</S.Wrapped>}
    {collected.map(day => {
      const game = games[days[day].game]
      return <S.Day key={day}>
        <h2><span>День {day} · {decemberDate(day)} декабря</span>{game.title}</h2>
        <S.Pair>
          {(['preview', 'postcard'] as const).map(kind => (
            <button type="button" key={kind} onClick={() => onOpen(`${day}-${kind}`)}
              aria-label={`${kind === 'preview' ? 'Карточка игры' : 'Открытка'}, день ${day}`}>
              <img loading="lazy" src={game[kind].src} alt={game[kind].alt} />
            </button>
          ))}
        </S.Pair>
      </S.Day>
    })}
    {pictureDay && <Viewer image={games[days[pictureDay].game][picture]} onClose={onClose} />}
  </S.Album>
}

function Viewer({ image, onClose }: { image: Illustration; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])

  return <S.Viewer ref={ref} aria-label={image.alt}
    onCancel={event => { event.preventDefault(); onClose() }}
    onClick={event => { if (event.target === event.currentTarget) onClose() }}>
    <img src={image.src} alt={image.alt} />
    <button type="button" aria-label="Закрыть" onClick={onClose}>×</button>
  </S.Viewer>
}
