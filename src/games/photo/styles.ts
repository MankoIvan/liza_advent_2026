import styled, { keyframes } from 'styled-components'
import city from './assets/city.jpg'

export const Board = styled.div`
  position: relative;
  aspect-ratio: 1;
  overflow: hidden;
  border: 1px solid #c49854;
  border-radius: 12px;
  background: #593329 url(${city}) center / cover;
  touch-action: manipulation;
  user-select: none;
  cursor: crosshair;
`

const appear = keyframes`
  from { opacity: .2; transform: translateY(3%) scale(.94); }
`

export const Model = styled.button`
  position: absolute;
  transform: translate(-50%, -100%);
  padding: 0;
  border: 0;
  background: transparent;
  cursor: crosshair;
  -webkit-tap-highlight-color: transparent;

  display: flex;
  align-items: end;
  justify-content: center;
  svg {
    display: block;
    width: 100%;
    height: 100%;
    overflow: hidden;
    pointer-events: none;
    filter: drop-shadow(0 2px 2px #28110699);
    transform-origin: bottom;
    @media (prefers-reduced-motion: no-preference) {
      animation: ${appear} 340ms ease-out;
    }
  }
`

const expose = keyframes`
  from { opacity: 1; transform: translate(-50%, -50%) scale(.7); }
  to { opacity: 0; transform: translate(-50%, -50%) scale(1.25); }
`

export const Flash = styled.div`
  position: absolute;
  pointer-events: none;
  width: 20%;
  aspect-ratio: 1;
  border: 2px solid white;
  border-radius: 8%;
  box-shadow: 0 0 12px #fff9;
  transform: translate(-50%, -50%);
  @media (prefers-reduced-motion: no-preference) {
    background: radial-gradient(white, #fff8da99 45%, transparent 72%);
    animation: ${expose} 280ms ease-out forwards;
  }
`
