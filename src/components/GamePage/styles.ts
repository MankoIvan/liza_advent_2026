import styled from 'styled-components'

export const Page = styled.main`
  display: flex;
  flex-direction: column;
  min-height: 100svh;
  padding-inline: clamp(16px, 5vw, 60px);
  outline: none;
  &[data-layout="compact"] { padding-inline: 6px; }
  &[data-layout="compact"] > header { min-height: 50px; }

`

export const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  min-height: 67px;
  border-bottom: 1px solid #d9bd793d;
  color: #e4d5b0;
`

export const BackButton = styled.button`
  min-height: 44px;
  padding: 4px 12px;
  border: 1px solid #a68f62;
  border-radius: 3px;
  color: var(--gold);
  background: transparent;

  &:hover { background: #2c3526; }
`

export const Content = styled.div`
  display: grid;
  flex: 1;
  align-content: center;
  justify-items: center;
  width: 100%;
  max-width: 1280px;
  margin-inline: auto;
  padding-block: clamp(20px, 4svh, 40px);
  text-align: center;
  [data-layout="compact"] > & { align-content: start; padding-block: 8px; }
`

export const Title = styled.h1`
  font: 400 clamp(34px, 7vw, 66px)/1.06 Georgia, serif;
  letter-spacing: -.025em;
  text-wrap: balance;
`
