import { useEffect, useRef, useState } from 'react'
import type { Personal } from '../album'
import { makeCard } from './card'
import { Print } from './styles'

type Props = { personal: Personal; hold: () => void }

export function Keepsake({ personal: { awards, winner, cardFile }, hold }: Props) {
  const preview = useRef<HTMLDialogElement>(null)
  const [attempt, retry] = useState(0)
  const [card, setCard] = useState<{ file: File; url: string }>()
  const [failed, setFailed] = useState(false)
  const [shareError, setShareError] = useState(false)
  useEffect(() => {
    let closed = false
    let url: string
    // Reuse the same render across visits, but keep the URL scoped to this preview.
    const pending = cardFile.current ??= makeCard({ awards, winner })
    pending.then(file => {
      if (closed) return
      url = URL.createObjectURL(file)
      setCard({file, url})
    }).catch(() => {
      if (cardFile.current === pending) cardFile.current = null
      if (!closed) setFailed(true)
    })
    return () => {
      closed = true
      if (url) URL.revokeObjectURL(url)
    }
  }, [awards, winner, cardFile, attempt])

  if (failed) return <Print>
    <p>Не удалось собрать открытку.</p>
    <button onClick={() => { hold(); setFailed(false); retry(attempt+1) }}>Попробовать ещё раз</button>
  </Print>
  if (!card) return <Print role="status">Собираю открытку…</Print>
  const files = [card.file]
  return <Print>
    <button className="preview" aria-label="Увеличить открытку" aria-haspopup="dialog"
      onClick={() => { hold(); preview.current?.showModal() }}>
      <img src={card.url} alt="Открытка со всеми играми декабря" />
    </button>
    <dialog ref={preview} aria-label="Декабрь для Лизы">
      <img src={card.url} alt="Пятнадцать игр и результаты за декабрь" />
      <button onClick={() => preview.current?.close()}>К итогам</button>
    </dialog>
    <div>
      <a href={card.url} download={card.file.name} onClick={hold}>Скачать PNG</a>
      {navigator.canShare?.({ files }) && <button onClick={async () => {
        hold()
        try {
          await navigator.share({ files })
        } catch (error) {
          if (!(error instanceof DOMException && error.name === 'AbortError')) setShareError(true)
        }
      }}>Поделиться</button>}
    </div>
    {shareError && <small role="status">Можно скачать PNG и отправить его из файлов.</small>}
  </Print>
}
