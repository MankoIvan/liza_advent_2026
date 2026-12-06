import { createGlobalStyle } from 'styled-components'

export const GlobalStyle = createGlobalStyle`
  :root {
    color-scheme: dark;
    --night: #151c16;
    --paper: #f7ecd4;
    --ink: #2e2119;
    --gold: #f3d18f;
    --wine: #672627;
    font: 16px/1.45 system-ui, sans-serif;
    color: var(--paper);
    background: var(--night);
  }

  * { box-sizing: border-box; }
  body { margin: 0; }
  button { font: inherit; cursor: pointer; }
  button:focus-visible { outline: 3px solid #ffdf98; outline-offset: 4px; }
  button, img { -webkit-tap-highlight-color: transparent; }
  h1, h2, p, figure { margin: 0; }
`
