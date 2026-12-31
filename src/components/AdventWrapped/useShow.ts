import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react'
import { playSound } from '../../games/audio'
import { story } from './story'

const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const subscribe = (notify: () => void) => {
  reduced.addEventListener('change', notify)
  return () => reduced.removeEventListener('change', notify)
}

const last = story.length - 1
const interactive = new Set(['album', 'pirates', 'deploy', 'drafts', 'favorite', 'awards', 'keepsake', 'guess-pages', 'guess-map'])
export function useShow(onClose: () => void) {
  const quiet = useSyncExternalStore(subscribe, () => reduced.matches)
  const [index, setIndex] = useState(0)
  const [paused, changePause] = useState(false)
  const [sound, setSound] = useState(false)
  const [backward, setBackward] = useState(false)
  const [still, setStill] = useState(false)
  const page = useRef<HTMLElement>(null)
  const progress = useRef<HTMLDivElement>(null)
  const audio = useRef<AudioContext | null>(null)
  const elapsed = useRef(0)
  const automatic = index > 0 && index < last
  const scene = story[index]

  function setPaused(value: boolean) {
    // Finish entrances so the paused page remains readable, even mid-transition.
    if (value) setStill(true)
    changePause(value)
  }

  function go(to: number) {
    if (to < 0 || to > last || to === index) return
    elapsed.current = 0
    setBackward(to < index)
    setStill(paused && to !== 0)
    if (to === 0) setPaused(false)
    setIndex(to)
    if (sound) playSound(audio.current, to === last ? 'good' : 'turn')
  }

  function toggleSound() {
    if (!sound && window.AudioContext) {
      const ctx = audio.current ??= new AudioContext()
      void ctx.resume().then(() => playSound(ctx, 'turn'))
    } else {
      void audio.current?.suspend()
    }
    setSound(!sound)
  }

  useEffect(() => () => { void audio.current?.close() }, [])

  useLayoutEffect(() => {
    const bar = progress.current
    const stage = page.current
    if (!stage || !bar) return
    const count = stage.querySelector<HTMLElement>('[data-count]')
    const duration = interactive.has(scene.id) ? 16000 : 11500
    const target = Number(count?.dataset.count)
    let finished = false
    const paint = () => {
      if (count && !finished) {
        const t = quiet || still || paused ? 1 : Math.min(1, elapsed.current / 1000)
        finished = t === 1
        const value = Math.round(target * (1 - (1 - t) ** 3))
        count.textContent = value.toLocaleString('ru-RU')
      }
      bar.style.transform = 'scaleX(' + (automatic && !quiet ? elapsed.current / duration : 1) + ')'
    }
    paint()
    if (!automatic || quiet || paused) return
    let previous = performance.now()
    let animation = requestAnimationFrame(tick)
    function tick(now: number) {
      elapsed.current += Math.max(0, now - previous)
      previous = now
      paint()
      if (elapsed.current >= duration) go(index + 1)
      else animation = requestAnimationFrame(tick)
    }
    return () => cancelAnimationFrame(animation)
  })

  useEffect(() => {
    function hide() {
      if (document.hidden) {
        if (automatic) setPaused(true)
        void audio.current?.suspend()
      } else if (sound) void audio.current?.resume()
    }
    function key(event: KeyboardEvent) {
      if (document.querySelector('dialog[open]') || event.metaKey || event.altKey || event.ctrlKey) return
      if (event.key === 'ArrowRight') go(index + 1)
      else if (event.key === 'ArrowLeft') go(index - 1)
      else if (event.key === 'Home') go(0)
      else if (event.key === 'End') go(last)
      else if (event.key === 'Escape') onClose()
      else if (event.key === ' ' && !(event.target instanceof HTMLButtonElement)) {
        if (index === 0) go(1)
        else if (automatic && !quiet) setPaused(!paused)
      } else return
      event.preventDefault()
    }
    window.addEventListener('keydown', key)
    document.addEventListener('visibilitychange', hide)
    return () => {
      window.removeEventListener('keydown', key)
      document.removeEventListener('visibilitychange', hide)
    }
  })

  return { page, progress, scene, index, go, automatic, paused, setPaused, quiet, sound, toggleSound, backward, still }
}
