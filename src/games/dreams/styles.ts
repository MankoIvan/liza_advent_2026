import styled from 'styled-components'
import { Game } from '../boardStyles'
import evening from './assets/evening.jpg'

export const Stage = styled(Game)`
  width: min(100%, 460px, max(260px, (100svh - 202px) / 1.4));
`

export const Board = styled.div`
  position: relative;
  aspect-ratio: 5 / 7;
  overflow: hidden;
  border-radius: 14px;
  box-shadow: 0 0 0 1px #c49854;
  background: #49376f url(${evening}) center / 100% 100%;
  touch-action: none;
  user-select: none;
  -webkit-touch-callout: none;
  g[data-kind="moving"] { filter: hue-rotate(175deg); }
  > svg { display: block; width: 100%; pointer-events: none; }
`
