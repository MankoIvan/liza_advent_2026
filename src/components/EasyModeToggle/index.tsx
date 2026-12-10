import type { AccessRole } from '../../access'
import type { GameDifficulty } from '../../games/types'
import { Label } from './styles'

type Props = {
  role: AccessRole
  difficulty: GameDifficulty
  onChange: (difficulty: GameDifficulty) => void
}

export function EasyModeToggle({ role, difficulty, onChange }: Props) {
  if (role !== 'admin') return null

  return (
    <Label>
      <input type="checkbox" checked={difficulty === 'easy'}
        onChange={event => onChange(event.currentTarget.checked ? 'easy' : 'normal')} />
      Легкий режим
    </Label>
  )
}
