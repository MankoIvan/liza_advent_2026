import { useEffect, useRef, useState, type ReactNode } from 'react'
import * as S from './styles'

const film = `${import.meta.env.BASE_URL}outro/star.mp4`

export function Outro({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const player = video.current
    function pauseWhenHidden() {
      if (document.hidden) player?.pause()
    }
    document.addEventListener('visibilitychange', pauseWhenHidden)
    return () => {
      player?.pause()
      document.removeEventListener('visibilitychange', pauseWhenHidden)
    }
  }, [])

  function show() {
    const player = video.current
    if (!player) return
    dialog.current?.showModal()
    if (!player.src || failed) {
      setFailed(false)
      player.src = film
    }
    // On mobile, play must run in the same gesture as the button press.
    void player.play().catch(() => {
      if (player.error) setFailed(true)
    })
  }

  return (
    <S.Poster>
      {children}
      <S.Play type="button" aria-haspopup="dialog" onClick={show}>
        <span aria-hidden="true">▶</span> Смотреть финал
      </S.Play>
      <S.Cinema
        ref={dialog}
        aria-label="Последнее окошко"
        onCancel={(event) => event.stopPropagation()}
        onClose={() => video.current?.pause()}
      >
        <S.Close type="button" onClick={() => dialog.current?.close()} aria-label="К открытке">
          ×
        </S.Close>
        <video
          ref={video}
          controls
          playsInline
          preload="none"
          aria-label="Новогодний мультфильм для Лизы"
          onError={() => setFailed(true)}
        />
        {failed && (
          <S.Error role="alert">
            Не удалось загрузить фильм. <a href={film}>Открыть MP4</a>
          </S.Error>
        )}
      </S.Cinema>
    </S.Poster>
  )
}
