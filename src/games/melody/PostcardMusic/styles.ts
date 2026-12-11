import styled from 'styled-components'

export const Frames = styled.div`
  display: grid;
  img {
    grid-area: 1 / 1;
    opacity: 0;
    @media (prefers-reduced-motion: no-preference) { transition: opacity .45s ease-in-out; }
  }
  img[data-current='true'] { opacity: 1; }
`

export const Player = styled.button`
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  margin: 10px auto 0;
  padding: 0;
  border: 1px solid #aa8555;
  border-radius: 50%;
  background: #fff3d4;
  color: #422917;
`
