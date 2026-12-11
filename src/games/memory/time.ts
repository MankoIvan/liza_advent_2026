export function formatMemoryTime(tenths: number, precision: 'seconds' | 'tenths' = 'seconds') {
  const minutes = Math.floor(tenths / 600)
  const seconds = String(Math.floor(tenths / 10) % 60).padStart(2, '0')
  const time = `${minutes}:${seconds}`
  return precision === 'tenths' ? `${time},${tenths % 10}` : time
}
