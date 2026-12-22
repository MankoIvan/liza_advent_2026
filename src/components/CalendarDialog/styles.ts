import styled, { css } from 'styled-components'

export const Dialog = styled.dialog`
  width: min(515px, calc(100% - 24px));
  max-height: calc(100dvh - 24px);
  padding: 0;
  border: 1px solid #b99760;
  border-radius: 5px;
  background: var(--paper);
  color: var(--ink);
  box-shadow: 0 24px 80px #111a13a0;

  &::backdrop { background: #0e1710d7; }
`

export const Inner = styled.div<{ $postcard?: boolean }>`
  position: relative;
  margin: 8px;
  padding: 30px clamp(15px, 5vw, 28px) 20px;
  border: 1px solid #d0b78d;
  text-align: center;

  h2 {
    margin: 0 0 9px;
    font: 400 clamp(29px, 8vw, 45px)/1.05 Georgia, serif;
    letter-spacing: -.025em;
  }

  p { margin-top: 8px; }
  ${({ $postcard }) => $postcard && css`
    display: flex;
    flex-direction: column;
    align-items: center;
    /* Оставляем место для отступов окна и обеих рамок. */
    max-height: calc(100dvh - 42px);

    > :last-child { flex-shrink: 0; }

    @media (max-height: 650px) {
      padding: 18px 10px 8px;
      h2 { font-size: 26px; margin-bottom: 4px; }
      p { margin-top: 0; }
      > :last-child { margin-top: 6px; }
    }
  `}

  button:focus-visible { outline-color: #8c492c; }
`

export const CloseButton = styled.button`
  position: absolute;
  z-index: 1;
  right: 3px;
  top: 3px;
  width: 44px;
  height: 44px;
  border: 0;
  border-radius: 50%;
  color: var(--ink);
  background: var(--paper);
  font-size: 27px;
  line-height: 1;
`

export const DateText = styled.p`
  color: #70423a;
  font-size: 14px;
`
