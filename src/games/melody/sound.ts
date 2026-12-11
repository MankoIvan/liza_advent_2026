const frequency = (pitch: number) => 440 * 2 ** ((pitch - 69) / 12)

export function ring(context: AudioContext | null, pitch: number, seconds: number, offset = 0) {
  if (!context || context.state === 'closed') return
  const tone = context.createOscillator()
  const gain = context.createGain()
  const start = context.currentTime + offset
  tone.type = 'triangle'
  tone.frequency.value = frequency(pitch)
  gain.gain.setValueAtTime(.001, start)
  gain.gain.exponentialRampToValueAtTime(.23, start + .008)
  gain.gain.exponentialRampToValueAtTime(.001, start + seconds)
  tone.connect(gain).connect(context.destination)
  tone.start(start)
  tone.stop(start + seconds)
  tone.onended = () => { tone.disconnect(); gain.disconnect() }
  return tone
}
