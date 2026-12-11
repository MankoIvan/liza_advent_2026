import styled, { keyframes } from 'styled-components'

export const Board = styled.div`
  position: relative;
  width: min(100%, max(280px, (100svh - 380px) * 4 / 3));
  justify-self: center;
  padding: 6px;
  border: 1px solid #b58c52;
  border-radius: 10px;
  background: #412c1c;
  overflow: hidden;

  @media (prefers-reduced-motion: no-preference) {
    &&[data-won='true'] > section { animation-delay: 1650ms; }
  }

  > img {
    display: block;
    width: 100%;
    aspect-ratio: 4 / 3;
    border-radius: 5px;
  }
`

export const Answers = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-auto-rows: 1fr;
  gap: 6px;
  margin-top: 6px;

  button {
    min-height: 58px;
    padding: 6px;
    border: 1px solid #d7ad70;
    border-radius: 5px;
    background: #ffedc8;
    color: #402214;
    font: bold clamp(15px, 4vw, 19px)/1.15 Georgia, serif;
    text-wrap: balance;
    touch-action: manipulation;
    &:focus-visible { outline: 2px solid white; }
  }
`

const fly = keyframes`
  from { offset-distance: 0%; }
  85% { opacity: 1; }
  to { offset-distance: 100%; opacity: 0; }
`

const land = keyframes`
  from { transform: scale(0) rotate(-35deg); }
  65% { transform: scale(1.2) rotate(8deg); }
  to { transform: scale(1); }
`

export const Flight = styled.svg`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  background: #10231d99;
  color: #ffda75;
  fill: currentColor;
  pointer-events: none;
  @media (prefers-reduced-motion: reduce) { display: none; }

  path, circle { filter: drop-shadow(0 2px 2px #382008); }
  .plane {
    fill: #fff9dc;
    animation: ${fly} 1300ms ease-in-out both;
  }
  .star {
    transform-box: fill-box;
    transform-origin: center;
    animation: ${land} 420ms ease-out 1180ms both;
  }
`
