import styled from 'styled-components'
import { Dialog } from '../CalendarDialog/styles'
import { PrimaryButton } from '../../ui/PrimaryButton'

export const Overlay = styled.dialog`
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100dvh;
  max-width: none;
  max-height: none;
  padding: 0;
  border: 0;
  overflow: clip;
  background: transparent;
  color: var(--ink);
  &::backdrop { background: transparent; }
  body:has(&[open]) { overflow: hidden; }
`

export const Spot = styled.button`
  background: transparent;
  border: 0;
  padding: 0;
  position: absolute;
  &:disabled { cursor: default; }
  border-radius: 12px;
  outline: 2px solid var(--gold);
  box-shadow: 0 0 18px #ffcd73, 0 0 0 150vmax #08130ed9;
`

export const Panel = styled.div`
  position: absolute;
  width: min(350px, 100% - 24px);
  padding: 18px;
  overflow: auto;
  background: var(--paper);
  border-radius: 8px;
  box-shadow: inset 0 0 0 5px var(--paper), inset 0 0 0 6px #ceb383, 0 12px 40px #0006;
  h2 { margin: 4px 0 8px; font: 26px/1.1 Georgia, serif; }
  p { font-size: 15px; }
  button:focus-visible { outline-color: var(--wine); }
`

export const Counter = styled.span`
  color: var(--wine);
  font-weight: 650;
  font-size: 13px;
`

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 5px;
  margin-top: 12px;
  button { margin: 0; min-height: 44px; }
  button:not(${PrimaryButton}) {
    padding: 0 5px;
    background: transparent;
    border: 0;
    color: var(--wine);
    font-size: 14px;
  }
  button:first-child:not(${PrimaryButton}) { margin-right: auto; }
`


export const Example = styled(Dialog).attrs({ as: 'div' })`
  position: absolute;
  inset: 0;
  margin: auto;
  height: fit-content;
  isolation: isolate;
  overflow: auto;
  scrollbar-width: none;
  figure { animation: none; }
  [data-tour='preview'], [data-tour='picture'] {
    aspect-ratio: 16 / 9;
    max-height: 34dvh;
    object-fit: contain;
  }
`
