import styled from 'styled-components'

const papers: Record<number, string> = {
  12: '#ffe4df, #fff6ee 46%, #f6cfca',
  13: '#e8dafa, #faf6ff 46%, #d7c3ef',
  14: '#cfebdf, #f8fff8 46%, #bce0d4',
  15: '#cde9fa, #f7fcff 46%, #b9d9f3',
}

export const Ticket = styled.article<{ $day: number }>`
  margin: 20px auto 4px;
  max-width: 345px;
  filter: drop-shadow(1px 4px 4px #45230545);
  transform: rotate(${({ $day }) => $day % 2 === 0 ? '1.2deg' : '-1.5deg'});
  --paper: ${({ $day }) => papers[$day] ?? '#fff5d8, #fffbed 46%, #f9e3b9'};
`

export const Paper = styled.div`
  --cut: calc(100% - 72px);
  padding: 12px 10px 0;
  background:
    repeating-linear-gradient(15deg, #9f672008 0 1px, transparent 1px 3px),
    linear-gradient(115deg, var(--paper));
  color: var(--wine);
  mask:
    radial-gradient(circle at top, transparent 3px, black 3.6px) top / 10px 100% repeat-x,
    radial-gradient(circle at bottom, transparent 3px, black 3.6px) bottom / 10px 100% repeat-x,
    radial-gradient(circle at left var(--cut), transparent 11px, black 12px),
    radial-gradient(circle at right var(--cut), transparent 11px, black 12px),
    radial-gradient(circle at 50% var(--cut), transparent 1.6px, black 2px) center / 8px 100% repeat-x;
  mask-composite: intersect;

  header {
    padding: 8px 0;
    background: var(--wine);
    color: #fff3d3;
    font: bold 13px/1.3 Georgia, serif;
    text-transform: uppercase;
    letter-spacing: .07em;
  }

  svg { display: block; margin: 18px auto 8px; }
  h3 { margin: 0; font: 400 clamp(24px, 6.6vw, 32px)/1.2 Georgia, serif; }
  p { padding: 0 10px 26px; color: var(--ink); font: 17px/1.35 Georgia, serif; }

  footer {
    display: flex;
    align-items: center;
    gap: 12px;
    height: 72px;
    padding: 0 6px;
    font: italic 19px Georgia, serif;

    i {
      flex: 1;
      height: 30px;
      background: repeating-linear-gradient(to right, currentColor 0 2px, transparent 2px 4px,
        currentColor 4px 5px, transparent 5px 7px, currentColor 7px 11px, transparent 11px 13px,
        currentColor 13px 14px, transparent 14px 17px);
    }

    strong { font: bold 16px monospace; letter-spacing: .06em; }
  }
`
