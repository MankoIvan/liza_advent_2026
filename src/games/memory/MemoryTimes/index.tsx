import { formatMemoryTime } from '../record'
import { Times } from './styles'

type Props = {
  elapsed?: number
  best: number | null
  isRecord?: boolean
}

export function MemoryTimes({ elapsed, best, isRecord }: Props) {
  return (
    <Times>
      {elapsed !== undefined && (
        <div>
          <dt>Время</dt>
          <dd>{formatMemoryTime(elapsed)}</dd>
        </div>
      )}
      <div>
        <dt>{isRecord ? 'Новый рекорд' : 'Рекорд'}</dt>
        <dd>{best === null ? '—' : formatMemoryTime(best, 'tenths')}</dd>
      </div>
    </Times>
  )
}
