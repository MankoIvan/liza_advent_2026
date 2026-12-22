import styled, { css, keyframes } from 'styled-components'
import { Game, Overlay } from '../boardStyles'

const slide = keyframes`
  from { opacity: 0; transform: translateX(14px); }
  to { opacity: 1; transform: none; }
`
const uncover = keyframes`
  from { clip-path: inset(0 100% 0 0); }
  to { clip-path: inset(0); }
`
const stamp = keyframes`
  from { transform: scale(1.6) rotate(-14deg); opacity: 0; }
  80% { transform: scale(.96) rotate(-6deg); }
  to { transform: rotate(-6deg); opacity: 1; }
`
const shake = keyframes`
  25%, 75% { transform: translateX(-4px); }
  50% { transform: translateX(4px); }
`
const smallPrint = css`
  font: bold 12px/1.3 'Courier New', monospace;
  letter-spacing: .075em;
  text-transform: uppercase;
`

export const Cover = styled(Game)`
  @media (max-height: 680px) {
    && h1 { font-size: clamp(23px, 7vw, 32px); }
  }
`

export const Board = styled.div`
  --red: #992c1d;
  --print: #311d13;
  --page: #fff1d3;
  --rule: #b89569;
  --margin: clamp(15px, 5vw, 30px);
  position: relative;
  display: grid;
  grid-template-rows: minmax(64px, 1fr) auto auto;
  height: clamp(365px, 100svh - 210px, 640px);
  min-height: min-content;
  overflow: clip;
  border: 3px double #c8a871;
  border-radius: 4px;
  background: var(--page);
  > ${Overlay} { backdrop-filter: blur(3px); }
  @media (max-height: 680px) { height: max(365px, 100svh - 166px); }
`

export const Illustration = styled.img`
  display: block;
  width: 100%;
  height: 100%;
  min-height: 0;
  object-fit: cover;
  object-position: 50% 43%;
  border-bottom: 2px solid var(--print);
`

export const Serial = styled.div`
  ${smallPrint}
  color: var(--red);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 6px;
  padding-bottom: 9px;
  border-bottom: 1px solid var(--rule);
  span { white-space: nowrap; }
  @media (max-width: 355px) { font-size: 11px; letter-spacing: .025em; }
`

export const Page = styled.div`
  color: var(--print);
  padding: clamp(14px, 2.5svh, 26px) var(--margin) 0;
  display: grid;
  grid-template-rows: auto 1fr auto;
  align-items: center;
  blockquote {
    margin: 16px 0;
    font: 400 clamp(20px, min(5.75vw, 2.9svh), 29px)/1.29 Georgia, serif;
    text-align: left;
    letter-spacing: -.012em;
    min-height: 5.16em;
    display: grid;
    align-items: center;
  }
  > span { font-size: 27px; line-height: 44px; letter-spacing: .12em; }
  @media (prefers-reduced-motion: no-preference) {
    &[data-turn=true] { animation: ${slide} .28s ease-out; }
    &[data-turn=true] > span { animation: ${uncover} .38s ease-out; }
  }
  @media (max-height: 680px) {
    padding-top: 10px;
    blockquote { font-size: 17px; margin: 8px 0; line-height: 1.23; min-height: 4.92em; }
  }
`

export const Hint = styled.button`
  min-height: 44px;
  justify-self: center;
  border: none;
  color: var(--red);
  background: none;
  text-decoration: underline dashed;
  text-underline-offset: 5px;
  font: italic 17px Georgia, serif;
  & i { display: inline-block; width: 18px; margin-right: 7px;
    border: 1px solid; border-radius: 50%; font: bold 14px/18px Georgia, serif; }
`

export const Form = styled.form`
  color: var(--print);
  display: grid;
  grid-template-columns: 2fr 3fr;
  column-gap: clamp(8px, 3vw, 14px);
  margin: 12px var(--margin) 0;
  padding-block: 14px clamp(16px, 3svh, 30px);
  border-top: 1px dashed var(--rule);
  text-align: left;
  label, input, button:only-of-type { grid-column: 1 / -1; }
  label { ${smallPrint} color: #75543c; }
  input {
    border: 0;
    border-radius: 0;
    background: transparent;
    border-bottom: 2px solid var(--print);
    font: italic 21px Georgia, serif;
    min-width: 0;
    padding: 0;
    color: var(--print);
    height: 46px;
    margin-bottom: 18px;
    scroll-margin-block: 80px;
    &::placeholder { color: #927758; }
    &:focus { outline: none; border-color: var(--red); }
  }
  &[data-feedback=wrong] label { color: var(--red); }
  button {
    padding-inline: 4px;
    text-align: center;
    &:focus-visible { outline: 2px solid var(--print); outline-offset: 2px; }
  }
  button:not(:last-child) {
    color: var(--red);
    border: 1px solid var(--red);
    background: transparent;
    &:enabled:hover { background: #f7dfb8; }
    &:enabled:active { background: #edcb99; }
  }
  button:last-child {
    border: 0;
    background: var(--red);
    color: var(--page);
    font-weight: bold;
    min-height: 48px;
  }
  button:disabled { opacity: .72; }
  @media (prefers-reduced-motion: no-preference) {
    &[data-feedback=wrong] input { animation: ${shake} .28s; }
  }
  @media (max-height: 680px) {
    margin-top: 4px; padding-block: 8px 12px;
    input { height: 40px; margin-bottom: 10px; }
    button { font-size: 15px; }
    button:last-child { min-height: 44px; }
  }
`

export const Answer = styled.div`
  grid-column: 1 / -1;
  text-align: center;
  margin-bottom: 14px;
  b {
    display: inline-block;
    ${smallPrint}
    border: 2px solid;
    padding: 3px 7px;
    color: #296047;
    transform: rotate(-6deg);
    @media (prefers-reduced-motion: no-preference) { animation: ${stamp} .32s ease-out; }
  }
  div { margin: 9px 0 2px; font: bold 21px Georgia, serif; }
  span { font: italic 16px Georgia, serif; }
`
