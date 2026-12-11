import { useEffect, useRef, useState } from 'react'
import { games } from '../../registry'
import { song } from '../songs'
import { ring } from '../sound'
import { Frames, Player } from './styles'

const frames = [
  games.melody.postcard.src,
  new URL('../assets/dance-2.jpg', import.meta.url).href,
  new URL('../assets/dance-3.jpg', import.meta.url).href,
  new URL('../assets/dance-4.jpg', import.meta.url).href,
]

export default function PostcardMusic() {
  const [frame, setFrame] = useState(0)
  const [playing, setPlaying] = useState(false)
  const audio = useRef<AudioContext | null>(null)

  useEffect(() => {
    const interval = window.setInterval(() => {
      if (!document.hidden) setFrame(i => (i + 1) % frames.length)
    }, 1500)
    function visibility() {
      if (document.hidden) void audio.current?.suspend()
    }
    document.addEventListener('visibilitychange', visibility)
    return () => {
      const current = audio.current
      audio.current = null
      if (current) void current.close()
      clearInterval(interval)
      document.removeEventListener('visibilitychange', visibility)
    }
  }, [])

  function toggle() {
    if (!window.AudioContext || document.hidden) return
    const existing = audio.current
    if (existing) {
      if (existing.state === 'running') void existing.suspend()
      else void existing.resume()
      return
    }
    const current = new AudioContext()
    audio.current = current
    function syncPlaying() {
      if (audio.current === current) setPlaying(current.state === 'running')
    }
    current.onstatechange = syncPlaying
    void current.resume().then(syncPlaying)
    let offset = .04
    song.pitches.forEach((pitch, i) => {
      const duration = song.beats[i] * song.beat
      const tone = ring(current, pitch, duration * .9, offset)
      offset += duration
      if (i === song.pitches.length - 1) tone?.addEventListener('ended', () => {
        if (audio.current !== current) return
        audio.current = null
        setPlaying(false)
        void current.close()
      })
    })
  }

  const label = playing ? 'Приостановить мелодию' : 'Воспроизвести мелодию'
  return <>
    <Frames role="img" aria-label={games.melody.postcard.alt}>
      {frames.map((src, i) => <img key={src} src={src} alt="" data-current={frame === i} width="1280" height="720" />)}
    </Frames>
    <Player type="button" aria-label={label} title={label} onClick={toggle}>
      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d={playing ? 'M6 4h4v16H6zM14 4h4v16h-4z' : 'M7 3v18l14-9z'} />
      </svg>
    </Player>
  </>
}
