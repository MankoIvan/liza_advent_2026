import styled from 'styled-components'

export const Tabs = styled.div`
  display: flex;
  gap: 5px;
  margin-top: 18px;
  button {
    flex: 1;
    min-height: 44px;
    border: 1px solid #c9ab7d;
    border-bottom: 0;
    border-radius: 9px 9px 0 0;
    color: #705039;
    background: #e7d5b5;
    font: 23px Georgia, serif;
  }
  [aria-selected=true] { background: #fff6e4; box-shadow: inset 0 3px #8b4728; }
  [data-done=true] { color: #efb52d; -webkit-text-stroke: 1px #874312; }
`

export const Paper = styled.div`
  position: relative;
  aspect-ratio: 740 / 492;
  border: 1px solid #c9ab7d;
  background: #fff6e4;
  border-radius: 0 0 6px 6px;
  svg { display: block; width: 100%; }
`
