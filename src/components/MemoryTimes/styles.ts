import styled from 'styled-components'

export const Times = styled.dl`
  display: flex;
  justify-content: center;
  gap: clamp(28px, 8vw, 54px);
  margin: 14px 0 0;

  dt {
    color: #e4d5b0;
    font-size: 14px;
  }

  dd {
    margin: 0;
    color: var(--gold);
    font-size: 23px;
    font-variant-numeric: tabular-nums;
  }
`
