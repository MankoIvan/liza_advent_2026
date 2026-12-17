import styled from 'styled-components'
import { Game } from '../boardStyles'
import room from './assets/room.svg?no-inline'

export const Field = styled(Game)`
  width: min(100%, max(310px, 100svh - 215px), 560px);
  header dl { gap: clamp(6px, 2vw, 14px); }
  header dt { font-size: 12px; }
  header button { padding-inline: 8px; }
`

export const Board = styled.div`
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: 40% 60%;
  aspect-ratio: 1;
  min-height: 326px;
  width: 100%;
  overflow: hidden;
  border: 2px solid #c49854;
  border-radius: 14px;
  background: #87432c;
  user-select: none;
  touch-action: manipulation;
`

export const Scene = styled.div`
  position: absolute;
  width: 100%;
  aspect-ratio: 1;
  top: 50%;
  transform: translateY(-50%);
  background: url('${room}') center / cover;
  pointer-events: none;
`

export const Shelf = styled.div<{ $left: boolean; $upper: boolean; $active: boolean }>`
  position: absolute;
  left: ${p => p.$left ? '-2%' : '72%'};
  top: ${p => p.$upper ? '28%' : '50%'};
  width: 30%;
  height: 4%;
  transform: scaleX(${p => p.$left ? 1 : -1}) rotate(18deg);
  background: linear-gradient(#ffcd83 25%, #c3723c 26% 55%, #89401f 56%);
  border: 2px solid #532614;
  border-radius: 5px;
  box-shadow: 0 5px 4px #51231555;
  ${p => p.$active && 'border-color: #fff7af; box-shadow: 0 0 14px 4px #ffbb40;'}
`

export const Player = styled.img<{ $left?: boolean }>`
  position: absolute;
  bottom: 5%;
  left: 50%;
  width: 57%;
  max-width: none;
  transform: translateX(-50%) scaleX(${p => p.$left ? -1 : 1});
  &:nth-of-type(2) {
    width: 70%;
    left: ${p => p.$left ? 47 : 53}%;
    /* Hide the accent marks above the raised hands in both orientations. */
    clip-path: polygon(0 0, 69% 0, 69% 18.7%, 100% 18.7%, 100% 100%, 0 100%);
  }
  &:nth-of-type(3) { width: 92%; left: ${p => p.$left ? 48 : 52}%; }
`

export const Item = styled.div<{ $hit: boolean }>`
  position: absolute;
  transform: translate(-50%, -50%);
  width: 11%;
  display: grid;
  place-items: center;
  color: #fffccd;
  font: bold 26px Georgia, serif;
  filter: drop-shadow(0 2px 2px #54211299);
  ${p => p.$hit && 'text-shadow: 0 0 4px #6c2400, 0 0 12px #ffae13;'}
  img { width: 100%; }
  img[data-variant="jira"] { width: 164%; max-width: none; }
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

export const Zone = styled.button`
  position: relative;
  background: transparent;
  border: 0;
  -webkit-tap-highlight-color: transparent;
  &:focus-visible { outline: 3px solid white; outline-offset: -4px; }
`

export const Legend = styled.dl`
  display: grid;
  grid-template-columns: max-content 1fr;
  align-items: center;
  gap: 8px 16px;
  margin: 14px 0;
  dd { display: flex; gap: 8px; margin: 0; }
  img { width: 28px; height: 28px; object-fit: cover; }
`

export const TaskCount = styled.s`
  color: #dec8a4;
  text-decoration: line-through 3px #ff7666;
`

export const Deflection = styled.div`
  position: absolute;
  inset: 0;
  display: grid;
  justify-items: center;
  img {
    position: absolute;
    width: 11%;
    height: 11%;
    margin: -5.5%;
    object-fit: cover;
    @media (prefers-reduced-motion: reduce) { display: none; }
  }
  span {
    position: absolute;
    top: 4%;
    white-space: nowrap;
    color: #fff3bd;
    font: bold clamp(16px, 4.5vw, 22px) Georgia, serif;
    background: #204535;
    border: 1px solid #ffdc8c;
    padding: 5px 10px;
    border-radius: 12px;
  }
`
