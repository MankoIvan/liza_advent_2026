import { useLayoutEffect, useRef } from 'react'
import { cancelRender, continueRender, delayRender, staticFile, useCurrentFrame } from 'remotion'
import { Score } from './Score'
import { paint } from './paint'
import board from './board.json'

const cache = new Map<string, Promise<HTMLImageElement>>()
function picture(name: string) {
  let image = cache.get(name)
  if (!image) {
    const img = new Image()
    img.src = staticFile('art/' + name + '.png')
    image = img.decode().then(() => img)
    cache.set(name, image)
  }
  return image
}

export function Film({ lettering }: { lettering: boolean }) {
  const frame = useCurrentFrame()
  return (
    <>
      <Panel lettering={lettering} frame={frame} />
      <Score />
    </>
  )
}
export function Panel({ lettering, frame }: { lettering: boolean; frame: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => {
    const handle = delayRender('Panel ' + frame)
    const shot = board.findLastIndex((p) => frame >= p.start)
    const key = board[shot].art
    let current = true
    Promise.all([
      picture(key),
      [4, 6, 7, 8, 9].includes(shot) ? picture('star') : null,
      shot === 14 && lettering ? picture('lettering') : null,
    ])
      .then(([illustration, star, letters]) => {
        if (current) paint(ref.current!.getContext('2d')!, frame, shot, illustration, star, letters)
        continueRender(handle)
      })
      .catch(cancelRender)
    return () => {
      current = false
    }
  }, [frame, lettering])
  return <canvas width={1080} height={1920} ref={ref} />
}
