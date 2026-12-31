import styled from 'styled-components'

export const Print = styled.div`
  display: grid;
  place-items: center;
  gap: .85em;
  width: 100%;
  && img {
    width: auto;
    height: min(52dvh, var(--size) * 1.06);
    aspect-ratio: 2/3;
    box-shadow: .2em .5em 1em #19041070;
    user-select: auto;
    -webkit-user-select: auto;
  }
  div { display: flex; justify-content: center; gap: .45em; flex-wrap: wrap; }
  && button:not(.preview), a {
    display: inline-flex; align-items: center; justify-content: center;
    font: 600 clamp(13px,1.9vmin,18px) system-ui,sans-serif;
    min-height: 44px; padding: 0 .85em; border: 1px solid var(--shine); border-radius: 30px;
  }
  a { text-decoration: none; background: var(--shine); color: var(--base); }
  .preview { cursor: zoom-in; }
  dialog {
    background: transparent; padding: 0; border: 0; color: var(--cream);
    max-width: 100vw; max-height: 100dvh;
    &::backdrop { background: #100b13f5; }
    button { margin: 8px 0; }
  }
  && dialog img { height: min(145vw, 100dvh - 84px); }
  @media (max-aspect-ratio: 1/1) {
    && img { height: min(40dvh, var(--size)); }
  }
  @media (max-height: 690px) and (orientation: portrait), (max-height: 500px) {
    && img { height: min(32dvh, var(--size)); }
    div { gap: .3em; }
    && button:not(.preview), a { padding: 0 .55em; }
  }
`
