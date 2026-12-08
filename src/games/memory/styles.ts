import styled, { keyframes } from 'styled-components'

export const Game = styled.section`
  display: grid;
  gap: 10px;
  width: min(100%, max(280px, 42svh), 480px);
  h1 { font-size: clamp(32px, 6vw, 46px); }
  p { color: #e4d5b0; }
`

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 6px;
  min-height: 48px;
  dl { gap: 14px; margin: 0; }
`

export const Pairs = styled.output`
  color: var(--gold);
  font-variant-numeric: tabular-nums;
`

export const Board = styled.div<{ $columns: number }>`
  position: relative;
  display: grid;
  grid-template-columns: repeat(${({ $columns }) => $columns}, minmax(0, 1fr));
  gap: 5px;
  padding: 5px;
  border: 3px double #b28e58;
  border-radius: 6px;
  background: #192b22;
`

const victoryWave = keyframes`
  45% { transform: translateY(-5px) scale(1.035); }
`

const revealResult = keyframes`
  from { opacity: 0; visibility: hidden; }
  to { opacity: 1; visibility: visible; }
`

export const Card = styled.button`
  position: relative;
  --tile-frame: #302319;
  width: 100%;
  aspect-ratio: 1;
  padding: 0;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--gold);
  font-size: clamp(24px, 6vmin, 42px);
  line-height: 1;
  perspective: 480px;
  touch-action: manipulation;

  &::before, > span {
    display: grid;
    place-items: center;
    position: absolute;
    inset: 0;
    border: 1px solid #ac925e;
    border-radius: inherit;
    backface-visibility: hidden;
  }
  &::before { content: '✧'; background: #294435; }
  > span img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
  &:enabled:hover::before { background: #345441; }
  > span { overflow: hidden; background: var(--tile-frame); border: 2px solid var(--tile-frame); transform: rotateY(-180deg); }
  &[data-open='true']::before { transform: rotateY(180deg); }
  &[data-open='true'] > span { transform: rotateY(0); }

  @media (prefers-reduced-motion: no-preference) {
    &::before, > span { transition: transform 280ms ease-in-out; }
    [data-won='true'] > & { animation: ${victoryWave} 350ms ease-in-out; }
  }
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
