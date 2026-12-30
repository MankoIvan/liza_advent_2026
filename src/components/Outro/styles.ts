import styled from 'styled-components'

export const Poster = styled.div`
  position: relative;
  flex: none;
  width: 100%;
`

export const Play = styled.button`
  position: absolute;
  bottom: 6px;
  left: 50%;
  transform: translateX(-50%);
  min-height: 44px;
  padding: 6px 15px;
  border: 1px solid #ffdc92;
  border-radius: 24px;
  background: #651a28f5;
  color: #fff3da;
  font:
    600 16px/1.1 Georgia,
    serif;
  white-space: nowrap;
  box-shadow: 0 2px 8px #30101980;

  span {
    color: #ffda7c;
    margin-right: 4px;
  }

  @media (max-height: 480px) and (orientation: landscape) {
    position: static;
    transform: none;
    padding: 4px;
    font-size: 13px;
    white-space: normal;
  }
`

export const Cinema = styled.dialog`
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100dvh;
  max-width: none;
  max-height: none;
  margin: 0;
  padding: 0;
  border: none;
  color: #ffefd6;
  background: #140c10;
  &::backdrop {
    background: #140c10;
  }

  video {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
`

export const Close = styled.button`
  position: absolute;
  z-index: 1;
  top: max(8px, env(safe-area-inset-top));
  right: max(8px, env(safe-area-inset-right));
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  && {
    padding: 0;
    border: 1px solid #ffdf97;
    color: #fff1d2;
    background: #2a1019d9;
  }
`

export const Error = styled.div`
  position: absolute;
  inset: 40% 10% auto;
  padding: 20px;
  background: #140c10;
  && button {
    margin-top: 16px;
    padding: 6px 12px;
    border: 1px solid var(--shine);
    border-radius: 26px;
    background: #241519;
    color: var(--cream);
  }
`
