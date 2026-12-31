import styled, { createGlobalStyle, keyframes } from 'styled-components'

export const GlobalStyle = createGlobalStyle`
  :root {
    color-scheme: dark;
    --night: #151c16;
    --paper: #f7ecd4;
    --ink: #2e2119;
    --gold: #f3d18f;
    --wine: #672627;
    --day-available: #100e0ca8;
    --day-today: #782f29;
    --day-done: #324333;
    --day-locked: #343631ed;
    font: 16px/1.45 system-ui, sans-serif;
    color: var(--paper);
    background: var(--night);
  }

  * { box-sizing: border-box; }
  body { margin: 0; }
  button { font: inherit; cursor: pointer; }
  button:focus-visible { outline: 3px solid #ffdf98; outline-offset: 4px; }
  button, img { -webkit-tap-highlight-color: transparent; }
  h1, h2, p, figure { margin: 0; }
`

export const ViewButton = styled.button`
  position: absolute;
  z-index: 2;
  top: 16px;
  left: clamp(12px, 2vw, 32px);
  width: 44px;
  height: 44px;
  display: grid;
  place-items: center;
  color: var(--gold);
  border: 1px solid #c6a671;
  border-radius: 6px;
  background: #24291f;
  &:hover { background: #394334; }
`

export const CouponsButton = styled(ViewButton)`
  left: calc(clamp(12px, 2vw, 32px) + 52px);
`

export const InfoButton = styled(ViewButton)`
  left: auto;
  right: clamp(12px, 2vw, 32px);
  font: italic bold 24px/1 Georgia, serif;
`

export const CollectionButton = styled(ViewButton)`
  left: auto;
  right: calc(clamp(12px, 2vw, 32px) + 52px);
`

const wrappedGlow = keyframes`
  50% {
    border-color: #ffe4a8;
    box-shadow: 0 0 14px #ffc45b99, inset 0 0 8px #ffc45b40;
    text-shadow: 0 0 6px #ffcf77aa;
  }
`

export const WrappedButton = styled(ViewButton)`
  left: 50%;
  translate: -50% 0;
  width: min(120px, calc(100vw - 240px));
  border-radius: 30px;
  background: #651a28;
  font: 16px Georgia, serif;
  white-space: nowrap;
  @media (prefers-reduced-motion: no-preference) {
    animation: ${wrappedGlow} 2.8s ease-in-out infinite;
  }
  @media (max-width: 311px) { display: none; }
`
