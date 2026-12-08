import styled from 'styled-components'

export const Instructions = styled.p`
  margin-top: 10px;
  color: #e4d5b0;
`

export const Status = styled.div`
  min-height: 22px;
  color: #e4d5b0;
  font-size: 14px;
`

export const Board = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(10px, 1.6vw, 20px);
  width: min(100%, clamp(290px, 69svh, 620px));
  margin-block: clamp(20px, 5svh, 48px) 16px;
`

export const Card = styled.button`
  aspect-ratio: 1;
  border: 1px solid #b28e58;
  border-radius: 5px;
  background: #22362a;
  color: var(--gold);
  font-size: clamp(36px, 8vmin, 80px);
  line-height: 1;

  &[data-open='true'] {
    background: #eee0bd;
    color: var(--wine);
  }

  &[data-matched='true'] {
    background: #e0e7ce;
    color: #234531;
    border-color: #79937a;
  }
`
