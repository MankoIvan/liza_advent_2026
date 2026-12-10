import type { AccessRole } from '../access'

export type GameDifficulty = 'normal' | 'easy'

export type GameProps = {
  role: AccessRole
  completed: boolean
  onWin: () => void
  onPostcard?: () => void
}
