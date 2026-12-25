import { useEffect, useEffectEvent } from 'react'

export function useGamePause(playing: boolean, pause: () => void, pauseOnEscape = true) {
  const pauseAttempt = useEffectEvent(pause)

  useEffect(() => {
    if (!playing) return
    function onKey(event: KeyboardEvent) {
      if (pauseOnEscape && event.key === 'Escape') {
        event.preventDefault()
        pauseAttempt()
      }
    }
    function onVisibility() {
      if (document.hidden) pauseAttempt()
    }
    function onNavigate() { pauseAttempt() }
    window.addEventListener('keydown', onKey)
    window.addEventListener('popstate', onNavigate)
    document.addEventListener('visibilitychange', onVisibility)
    onVisibility()
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('popstate', onNavigate)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [playing, pauseOnEscape])
}
