import styled from 'styled-components'

export const Board = styled.div`
  justify-self: center;
  width: min(100%, 410px);
  padding: clamp(14px, 4vw, 24px);
  position: relative;
  overflow: hidden;
  border: 1px solid #aa8555;
  border-radius: 14px;
  background: radial-gradient(ellipse at top, #483629, #261e18);
  text-align: center;
  p { margin: 14px 0 0; min-height: 1.4em; }
`

export const Wheel = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 7px;
  aspect-ratio: 1;
  button {
    border: 1px solid #e6cb9460;
    color: #fff7de;
    font: bold clamp(22px, 6vw, 36px) Georgia, serif;
    text-shadow: 0 1px 3px #331e16;
    touch-action: manipulation;
  }
  button:nth-child(1) { border-radius: 100% 8px 8px 8px; background: #a63e44; }
  button:nth-child(2) { border-radius: 8px 100% 8px 8px; background: #397454; }
  button:nth-child(3) { border-radius: 8px 8px 8px 100%; background: #bf9239; color: #362715; text-shadow: none; }
  button:nth-child(4) { border-radius: 8px 8px 100% 8px; background: #38678a; }
  button:disabled { opacity: 1; }
  button[data-lit='true'], button:enabled:active {
    filter: brightness(1.65);
    box-shadow: inset 0 0 0 5px #fff3cc;
  }
  button:focus-visible { outline: 3px solid white; outline-offset: -6px; }
`

export const Notice = styled.strong`
  position: absolute;
  top: 12%;
  left: 50%;
  transform: translateX(-50%);
  padding: 5px 12px;
  border-radius: 6px;
  background: #fff3d4;
  color: #582821;
  pointer-events: none;
  white-space: nowrap;
`
