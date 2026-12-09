import styled from 'styled-components'

export const Header = styled.header`
  display: grid;
  gap: 6px;
  h1 { font-size: clamp(32px, 6vw, 46px); }
`

export const Row = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 6px;
  min-height: 48px;
  text-align: left;
  dl { display: flex; flex-wrap: wrap; gap: 5px clamp(10px, 3vw, 22px); margin: 0; }
  dt { color: #e4d5b0; font-size: 13px; }
  dd { margin: 0; color: var(--gold); font: 400 clamp(18px, 4vw, 22px)/1.2 Georgia, serif; font-variant-numeric: tabular-nums; }
  [data-completed="true"] { color: #a6e7b6; }
`
