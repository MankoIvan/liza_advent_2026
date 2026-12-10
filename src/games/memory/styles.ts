import styled, { keyframes } from 'styled-components'

export { Game, Overlay } from '../boardStyles'

export const Board = styled.div<{ $columns: number }>`
  position: relative;
  display: grid;
  --rows: ${({ $columns }) => $columns === 2 ? 2 : 6};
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

export const Card = styled.button`
  position: relative;
  --tile-frame: #302319;
  width: 100%;
  aspect-ratio: 1;
  max-height: max(44px, calc((100svh - 234px) / var(--rows)));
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
