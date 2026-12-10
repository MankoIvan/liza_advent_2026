import styled from 'styled-components'

export const Page = styled.main`
  padding: 16px clamp(12px, 2vw, 32px) 24px;
  background: var(--night);
  min-height: 100svh;
  h1 { padding-inline: 56px; margin-bottom: 18px; font: 400 clamp(25px, 4vw, 34px)/44px Georgia, serif; }
`

export const SignOutButton = styled.button`
  display: block;
  min-height: 44px;
  margin: 12px auto 0;
  padding: 0 12px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--gold);
  font-size: 14px;
  &:hover { background: #394334; }
`

export const List = styled.ol`
  list-style: none;
  display: grid;
  gap: 6px;
  margin: 0;
  padding: 0;
`

export const Row = styled.li`
  position: relative;
  --spark-inset: 3px 8px;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 5px 8px 5px 16px;
  border: 1px solid #9b8354;
  border-radius: 6px;
  background: var(--day-available);
  color: var(--paper);
  &[aria-current='date'] { border-color: var(--gold); background: var(--day-today); }
  &[data-won='true'] {
    background: var(--day-done);
    &:not([aria-current='date']) { border-color: #88a67c; }
  }
  &[aria-disabled='true'] { background: var(--day-locked); border-color: #515647; color: #c4c7b8; }
`

export const Day = styled.div`
  flex: 1;
  > span { display: block; font-size: 13px; }
`

export const DayHeading = styled.div`
  display: flex;
  align-items: baseline;
  gap: 6px;
  white-space: nowrap;

  strong { font: 400 21px/1.2 Georgia, serif; }

  [role='timer']::before {
    content: '·';
    margin-inline-end: 6px;
  }
`

export const Action = styled.button`
  position: relative;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 1px solid currentColor;
  border-radius: 6px;
  color: inherit;
  background: transparent;
  &:enabled:hover { background: #aa8a4a30; }
  &:disabled { cursor: default; }
  &:disabled svg { opacity: .5; }
  &:focus-visible { outline: 2px solid currentColor; outline-offset: 1px; }
  img { position: absolute; width: 16px; bottom: 4px; right: 4px; }
`
