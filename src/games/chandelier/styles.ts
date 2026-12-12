import styled from 'styled-components'

export const Board = styled.div`
  position: relative;
  justify-self: center;
  width: min(100%, max(280px, 100svh - 260px));
  aspect-ratio: 1;
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  grid-template-rows: repeat(6, 1fr);
  padding: 5px;
  border-radius: 12px;
  background: linear-gradient(130deg, #ffdb91, #78412a 24%, #d09556 48%, #663921 72%, #ffce75);
  box-shadow: inset 0 0 0 2px #522d1d, 0 4px 12px #100905;
  overflow: hidden;
  &&[data-won='true'] > section {
    inset: 0 0 auto;
    background: #101c16ed;
    @media (prefers-reduced-motion: no-preference) { animation-delay: 1600ms; }
  }
`

export const Tile = styled.button`
  position: relative;
  padding: 0;
  border: 0;
  border-radius: 10%;
  background: radial-gradient(ellipse at 60% 80%, #403334, #251e23);
  box-shadow: inset 0 0 0 1px #211415, inset 0 2px 2px #886752, inset 0 -3px 4px #160e12;
  touch-action: manipulation;
  &:disabled { cursor: default; opacity: 1; }
  &:focus-visible { outline-offset: -3px; }
  &:enabled:active { background: #634531; }
  svg, img { position: absolute; inset: 0; width: 100%; height: 100%; }
  svg { color: #b7aca5; }
  &[data-powered='true'] {
    background: radial-gradient(#865026, #42271a);
    svg { color: #ffce50; filter: drop-shadow(0 0 3px #ffae22); }
  }
  &:last-of-type svg { clip-path: polygon(0 0, 100% 0, 100% 18%, 17% 18%, 17% 100%, 0 100%); }
  &[data-powered='false'] img { filter: grayscale(.55) brightness(.78); }
  &:last-of-type[data-powered='true'] {
    background: radial-gradient(#ffffd3, #ffbd36 35%, #ae531c 68%, #60301c);
    box-shadow: 0 0 24px #ffb638;
    img { filter: brightness(1.45) drop-shadow(0 0 5px #fff1a7); }
  }
  @media (prefers-reduced-motion: no-preference) {
    svg { transition: transform 140ms ease-out; }
  }
`
