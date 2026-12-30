import { Html5Audio, Sequence, staticFile } from 'remotion'

// Timeline and source offsets are in frames. The music takes a breath at the tree.
type Cue = [string, number, number, number, number, number, number, number]
const cues: Cue[] = [
  // recording, in, length, source start, gain, speed, attack, release
  ['score', 48, 425, 0, 1.49, 0.84, 3, 33],
  ['score', 535, 425, 345, 1.36, 0.84, 11, 30],
  ['crystal', 0, 80, 0, 0.62, 0.75, 12, 30],
  ['fire', 19, 545, 14, 1.5, 1, 55, 72],
  ['fire', 490, 470, 44, 1.1, 1, 65, 41],
  ['paper', 118, 49, 12, 1.05, 1, 9, 7],
  ['bells', 148, 29, 3, 0.73, 0.93, 6, 5],
  ['paper', 155, 55, 111, 0.87, 1.04, 8, 7],
  ['bells', 195, 36, 3, 0.52, 0.76, 4, 9],
  ['crystal', 277, 177, 1, 1.2, 1.03, 16, 58],
  ['bells', 293, 66, 59, 0.72, 0.92, 3, 19],
  ['bells', 370, 21, 98, 0.92, 1.27, 2, 6],
  ['bells', 407, 23, 126, 0.86, 1.03, 2, 6],
  ['bells', 488, 97, 58, 0.52, 0.76, 3, 31],
  ['crystal', 490, 152, 0, 0.6, 0.84, 12, 40],
  ['crystal', 808, 152, 5, 0.64, 0.82, 14, 47],
]
// Limit gain steps to keep Remotion’s FFmpeg volume expression below its nesting limit.
export function Score() {
  return (
    <>
      {cues.map(([file, start, length, offset, gain, rate, attack, release]) => (
        <Sequence key={file + start} from={start} durationInFrames={length}>
          <Html5Audio
            src={staticFile('audio/' + file + '.wav')}
            trimBefore={offset}
            playbackRate={rate}
            volume={(f) =>
              (1.24 * gain * Math.round(28 * Math.min(1, f / attack, Math.max(0, length - f - 1) / release))) / 28
            }
          />
        </Sequence>
      ))}
    </>
  )
}
