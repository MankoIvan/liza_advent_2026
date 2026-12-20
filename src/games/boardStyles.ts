import styled, { keyframes } from 'styled-components'

export const Game = styled.section`
  display: grid;
  gap: 10px;
  width: min(100%, 560px);
  p { color: #e4d5b0; }
`

const revealResult = keyframes`
  from { opacity: 0; visibility: hidden; }
  to { opacity: 1; visibility: visible; }
`

export const Overlay = styled.section`
  position: absolute;
  inset: 0;
  display: grid;
  align-content: center;
  justify-items: center;
  gap: 10px;
  padding: 12px;
  z-index: 1;
  background: #101c16db;
  @media (prefers-reduced-motion: no-preference) {
    [data-won='true'] > & { animation: ${revealResult} 280ms ease-out 650ms backwards; }
  }
  h2 { font: 400 clamp(26px, 6vw, 40px)/1.1 Georgia, serif; }
  button { min-width: 158px; }
  button:first-of-type { background: var(--gold); color: var(--ink); }
  button:disabled { opacity: .6; }
`

export const Reaction = styled.strong`
  position: absolute;
  transform: translate(-50%, -50%) rotate(-8deg);
  font: italic 900 clamp(24px, 6vw, 34px)/1.1 Georgia, serif;
  color: #dc1616;
  -webkit-text-stroke: 3px #fff2cc;
  paint-order: stroke fill;
  text-shadow: 0 3px 4px #431100;
  @media (prefers-reduced-motion: reduce) { translate: none !important; }
`
