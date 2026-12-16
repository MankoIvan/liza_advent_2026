type AttemptResult = {
  replay: boolean
  won: boolean
  improved?: boolean
}

export function resultTitle({ replay, won, improved = false }: AttemptResult) {
  if (replay) return improved ? 'Новый рекорд!' : 'Игра окончена'
  return won ? 'Ты победила!' : 'Игра окончена'
}
