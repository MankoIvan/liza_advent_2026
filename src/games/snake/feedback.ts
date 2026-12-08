type Sound = 'turn' | 'chocolate' | 'soap' | 'lost'

export function playSound(context: AudioContext | null, sound: Sound) {
  if (context?.state !== 'running') return
  const notes = {
    lost: [392, 311.13, 293.66, 196],
    turn: [420],
    chocolate: [659, 831, 988],
    soap: [247, 175, 123],
  }[sound]
  const length = { turn: 0.045, chocolate: 0.12, soap: 0.12, lost: 0.28 }[sound]
  notes.forEach((frequency, i) => {
    const start = context.currentTime + i * length * 0.7
    const tone = context.createOscillator()
    const gain = context.createGain()
    tone.type = sound === 'soap' ? 'triangle' : 'sine'
    tone.frequency.value = frequency
    gain.gain.setValueAtTime(0, start)
    gain.gain.linearRampToValueAtTime(sound === 'turn' ? 0.045 : 0.12, start + 0.008)
    gain.gain.exponentialRampToValueAtTime(0.001, start + length)
    tone.connect(gain).connect(context.destination)
    tone.start(start)
    tone.stop(start + length)
    tone.onended = () => { tone.disconnect(); gain.disconnect() }
  })
}

// Eight bars in 3/4. Zero leaves a beat of silence between phrases.
const melody = [
  76, 0, 79, 78, 74, 0, 71, 74, 78, 76, 0, 0,
  72, 76, 79, 81, 79, 76, 74, 71, 69, 67, 0, 0,
]
const bass = [55, 50, 55, 52, 48, 53, 50, 55]

export function startMusic(context: AudioContext) {
  const beat = 0.48
  const rate = 22050
  const buffer = context.createBuffer(1, Math.round(melody.length * beat * rate), rate)
  const samples = buffer.getChannelData(0)

  function addNote(note: number, atBeat: number, beats: number, volume: number) {
    const offset = Math.round(atBeat * beat * rate)
    const length = Math.min(Math.round(beats * beat * rate), samples.length - offset)
    const frequency = 440 * 2 ** ((note - 69) / 12)
    for (let i = 0; i < length; i++) {
      const phase = 2 * Math.PI * frequency * i / rate
      const envelope = Math.min(i / (rate * 0.018), 1) * (1 - i / length) ** 3
      samples[offset + i] += volume * envelope * (Math.sin(phase) + 0.18 * Math.sin(phase * 2))
    }
  }

  melody.forEach((note, i) => { if (note) addNote(note, i, 1.8, 0.019) })
  bass.forEach((note, bar) => addNote(note, bar * 3, 2.9, 0.012))

  const source = context.createBufferSource()
  source.buffer = buffer
  source.loop = true
  source.connect(context.destination)
  source.start()
  return () => {
    source.stop()
    source.disconnect()
  }
}
