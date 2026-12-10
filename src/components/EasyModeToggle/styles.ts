import styled from 'styled-components'

export const Label = styled.label`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 36px;
  padding-inline: 8px;
  color: var(--paper);
  cursor: pointer;

  input {
    width: 18px;
    height: 18px;
    margin: 0;
    accent-color: var(--gold);
  }

  input:focus-visible { outline: 2px solid var(--gold); outline-offset: 3px; }
`
