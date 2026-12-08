export type GameProps = {
  completed: boolean
  onWin: () => void
  onPostcard?: (returnToGame?: true) => void
}
