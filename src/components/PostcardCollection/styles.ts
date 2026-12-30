import styled from 'styled-components'
import { ViewButton } from '../../App/styles'

export const Album = styled.main`
  min-height: 100svh;
  padding-bottom: max(36px, env(safe-area-inset-bottom));
  background: radial-gradient(ellipse at top, #2d3a2c, transparent 480px), var(--night);

  body:has(& dialog[open]) { overflow: hidden; }
`

export const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 1;
  padding: 16px 60px;
  background: #151c16fa;
  border-bottom: 1px solid #b9976066;
  text-align: center;
  h1 { font: 400 clamp(20px, 5.8vw, 32px)/44px Georgia, serif; }
`

export const Home = styled(ViewButton)`
  top: 50%;
  translate: 0 -50%;
`

export const Day = styled.section`
  width: min(880px, 92%);
  margin: 26px auto 0;
  text-align: center;

  h2 { font: 400 clamp(23px, 5vw, 30px)/1.25 Georgia, serif; }
  span {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 4px;
    color: var(--gold);
    font: 500 13px/1.4 system-ui, sans-serif;
    letter-spacing: .045em;
  }
  span::before, span::after {
    content: '';
    flex: 1;
    height: 1px;
    background: linear-gradient(90deg, transparent, #bc975b);
  }
  span::after { transform: scaleX(-1); }
`

export const Pair = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(10px, 3vw, 22px);
  margin-top: 12px;

  button {
    background: #fff5df;
    border: 1px solid #d4b780;
    border-radius: 3px;
    padding: clamp(3px, .9vw, 7px);
    box-shadow: 0 5px 13px #070e0990;
    cursor: zoom-in;
  }
  button:hover { box-shadow: 0 0 0 2px var(--gold); }
  img { display: block; width: 100%; height: auto; aspect-ratio: auto 16 / 9; }
`

export const Viewer = styled.dialog`
  margin: 0;
  padding: 0;
  border: 0;
  width: 100%;
  height: 100dvh;
  max-width: none;
  max-height: none;
  background: #080b09f5;
  overscroll-behavior: contain;
  &[open] { display: grid; place-items: center; }
  &::backdrop { background: #080b09; }
  img { width: 100%; max-height: 100dvh; object-fit: contain; }
  button {
    position: absolute;
    top: max(12px, env(safe-area-inset-top));
    right: max(12px, env(safe-area-inset-right));
    width: 44px;
    height: 44px;
    border: 1px solid #f3d18fa6;
    border-radius: 50%;
    background: #151c16dc;
    color: var(--paper);
    font: 28px/1 system-ui, sans-serif;
  }
`

export const Wrapped = styled.button`
  display: block;
  width: min(92%, 430px);
  margin: 22px auto 0;
  padding: 14px;
  color: #ffe6af;
  background: #651a28;
  border: 1px solid #bc975b;
  border-radius: 30px;
  font: 18px/1.3 Georgia, serif;
`
