import styled from 'styled-components'

export const Timer = styled.span`
  display: inline-block;
  white-space: nowrap;
  font: 600 12px/1.3 system-ui, sans-serif;
  font-variant-numeric: tabular-nums;

  &[data-final='true'] {
    font-size: 18px;
    color: #ffe5a8;
  }

  @media (prefers-reduced-motion: no-preference) {
    transition: font-size .35s ease-out;
  }
`
