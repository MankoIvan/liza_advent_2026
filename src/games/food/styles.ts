import styled from 'styled-components'

export const Board = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 5;
  max-height: max(300px, calc(100svh - 185px));
  overflow: hidden;
  isolation: isolate;
  border: 3px double #b28e58;
  border-radius: 8px;
  background: linear-gradient(0deg, #ac8058 0 3%, transparent 3%),
    repeating-linear-gradient(90deg, #ffedcd 0 10%, #f9e3be 10% 20%);
  touch-action: none;
  user-select: none;
  > img { position: absolute; object-fit: contain; pointer-events: none; }
`

export const Dish = styled.img`
  &[data-bad='true'] { filter: drop-shadow(0 0 3px #f21b29) drop-shadow(0 0 7px #ed1726); }
  width: 13%;
  height: 10%;
  transform: translate(-50%, -50%);
`

export const Character = styled.img`
  bottom: 2%;
  height: 26%;
  width: 19%;
  object-position: center bottom;
`

export const Notice = styled.strong`
  position: absolute;
  top: 12%;
  inset-inline: 5%;
  color: #582821;
  text-shadow: 0 1px #fff;
`

export const Finished = styled.img`
  width: min(45%, 180px);
  height: min(18svh, 145px);
  object-fit: contain;
`
