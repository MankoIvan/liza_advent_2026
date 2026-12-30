import { useEffect, useRef, useState, type ReactNode } from 'react'
import * as S from './styles'

const film = `${import.meta.env.BASE_URL}outro/star.mp4`

export function Outro({ children, muted }: { children: ReactNode; muted: boolean }) {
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
    player.muted = muted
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
        <S.Close type="button" onClick={() => dialog.current?.close()} aria-label="К итогам">
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 5l14 14M19 5 5 19" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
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
            <p>Лиза, с Новым годом! Фильм пока не загрузился.</p>
            <button type="button" onClick={() => dialog.current?.close()}>Вернуться к итогам</button>
          </S.Error>
        )}
      </S.Cinema>
    </S.Poster>
  )
}
