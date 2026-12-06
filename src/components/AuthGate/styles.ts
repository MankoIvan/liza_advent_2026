import styled from 'styled-components'

export const Page = styled.main`
  display: grid;
  min-height: 100svh;
  padding: 24px;
  place-items: center;
`

export const Form = styled.form`
  display: grid;
  gap: 20px;
  width: min(100%, 390px);
  padding: clamp(24px, 6vw, 42px);
  border: 1px solid #a68f62;
  background: #22362a;

  h1 {
    font: 400 clamp(34px, 8vw, 48px)/1.05 Georgia, serif;
    letter-spacing: -.025em;
    text-wrap: balance;
  }
`

export const Field = styled.div`
  display: grid;
  gap: 8px;
`

export const Input = styled.input`
  width: 100%;
  min-height: 46px;
  padding: 8px 12px;
  border: 1px solid #a68f62;
  border-radius: 3px;
  background: var(--night);
  color: var(--paper);
  font: inherit;

  &:focus-visible { outline: 2px solid var(--gold); outline-offset: 3px; }
`

export const Submit = styled.button`
  min-height: 46px;
  padding: 8px 12px;
  border: 0;
  border-radius: 3px;
  background: var(--gold);
  color: var(--night);
  font-weight: 650;

  &:disabled { cursor: wait; }
`

export const Error = styled.p`
  color: #ffd2be;
  font-size: 14px;
`
