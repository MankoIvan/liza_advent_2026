import type { AccessRole } from '../access'

export type GameProps = {
  role: AccessRole
  completed: boolean
  onWin: () => void
  onPostcard?: (returnToGame?: true) => void
}
