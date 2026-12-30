import { AbsoluteFill } from 'remotion'
import { Panel } from './Film'
import board from './board.json'

export function Board() {
  return (
    <AbsoluteFill
      style={{ background: '#151526', padding: '53px 70px', color: '#f9e3be', fontFamily: 'Georgia,serif' }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 50 }}>
        <div style={{ fontSize: 70, fontStyle: 'italic' }}>Последнее окошко</div>
        <div style={{ fontSize: 24, letterSpacing: 4, color: '#dca15e' }}>
          ДЕКАБРЬ ДЛЯ ЛИЗЫ  /  15 ПЛАНОВ  /  32 С
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,360px)', gap: '39px 40px' }}>
        {board.map(({ label, hero, start }, i) => (
          <div key={hero}>
            <div style={{ width: 360, height: 640, overflow: 'hidden' }}>
              <div style={{ transformOrigin: 'left top', transform: 'scale(0.3333333333)' }}>
                <Panel frame={hero} lettering />
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 13, marginTop: 17, fontSize: 29 }}>
              <span style={{ color: '#e4ae6d', fontSize: 24, fontFamily: 'monospace' }}>
                {String(i + 1).padStart(2, '0')}
              </span>
              {label}
            </div>
            <div style={{ color: '#c6b7b1', fontSize: 21, marginTop: 8, marginLeft: 43, fontFamily: 'monospace' }}>
              кадры {start}–{(board[i + 1]?.start ?? 960) - 1}
            </div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  )
}
