import type { CSSProperties } from 'react'
import { defaultSparkCount } from '../../calendar'
import { Sparks } from './styles'

const sparks = Array.from({ length: defaultSparkCount }, (_, index) => {
  const angle = 2 * Math.PI * (index + Math.random()) / defaultSparkCount
  const x = Math.cos(angle)
  const y = Math.sin(angle)
  const radius = (42 + Math.random() * 6) / Math.max(Math.abs(x), Math.abs(y))
  const duration = 4 + Math.random() * 3

  return {
    '--spark-x': `${50 + x * radius}%`,
    '--spark-y': `${50 + y * radius}%`,
    '--spark-size': `${7.5 + Math.random() * 7.5}px`,
    '--spark-duration': `${duration}s`,
    '--spark-delay': `-${Math.random() * duration}s`,
  } as CSSProperties
})

export function DaySparks() {
  return (
    <Sparks aria-hidden="true">
      {sparks.map((style, index) => <span key={index} style={style} />)}
    </Sparks>
  )
}
