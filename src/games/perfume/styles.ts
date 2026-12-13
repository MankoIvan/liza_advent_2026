import styled from 'styled-components'

export const Board = styled.div`
  position: relative;
  overflow: hidden;
  padding: 8px;
  border: 1px solid #c49854;
  border-radius: 12px;
  background: #52212a;

  blockquote {
    display: grid;
    place-items: center;
    min-height: 7em;
    margin: 0 0 8px;
    padding: 8px 12px;
    background: linear-gradient(110deg, #f8e6bf, #fff5da 55%, #f6e1ba);
    color: #48232a;
    border-radius: 6px;
    box-shadow: inset 0 0 0 3px #f7e5c4, inset 0 0 0 4px #caa16a;
    font: italic clamp(16px, 4.7vw, 22px)/1.24 Georgia, serif;
    text-wrap: pretty;
  }
`

export const Answers = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-auto-rows: 1fr;
  gap: 8px;

  button {
    display: grid;
    justify-items: center;
    align-content: center;
    gap: 3px;
    padding: 6px 3px;
    border: 1px solid #dcb875;
    border-radius: 7px;
    background: #fffaf0;
    color: #48232a;
    line-height: 1.1;
    touch-action: manipulation;
  }
  button:enabled:active { background: #f5d89d; }
  button:focus-visible { outline: 3px solid #ffc654; }
  img {
    height: clamp(62px, calc(26svh - 85px), 168px);
    width: 100%;
    object-fit: contain;
    mix-blend-mode: multiply;
  }
  span { font-size: clamp(11px, 3vw, 14px); color: #795044; }
  strong { font: bold clamp(14px, 3.8vw, 18px)/1.1 Georgia, serif; }
`
