// Compare with the last accepted position so slow drags accumulate.
export function hasHorizontalMovement(previousX: number, clientX: number) {
  return Math.abs(clientX - previousX) >= 4
}
