import { decemberDate } from '../../calendar/dates'
import { CalendarDialog } from '../CalendarDialog'
import { Paper, Ticket } from './styles'

type Props = {
  tickets: { day: number; message: string }[]
  onClose: () => void
}

export function Coupons({ tickets, onClose }: Props) {
  return (
    <CalendarDialog screen="coupons" onClose={onClose}>
      <h2 id="coupons-title">Купоны</h2>
      {tickets.map(({ day, message }) => (
        <Ticket key={day} $day={day}>
          <Paper>
            <header>День {day} · {decemberDate(day)} декабря</header>
            <svg aria-hidden="true" width="56" height="48" viewBox="0 0 56 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
              {day === 15 ? (
                <g strokeLinecap="round">
                  <path d="M15 31a9 9 0 0 1-1-18 13 13 0 0 1 25 2 8 8 0 1 1 2 16Z" fill="#fffdf7" />
                  <path d="M28 25C8 13 24 8 28 15C32 8 48 13 28 25Z" fill="#f3a5ab" />
                  <path d="M9 37h21a4 4 0 1 1-4 4m9-4h9a4 4 0 0 0 4-4M14 42h6" />
                </g>
              ) : day === 14 ? (
                <g fill="currentColor" stroke="none" transform="rotate(-12 28 24)">
                  <ellipse cx="10" cy="21" rx="5" ry="7" transform="rotate(-25 10 21)" />
                  <ellipse cx="21" cy="11" rx="5.5" ry="8" />
                  <ellipse cx="35" cy="11" rx="5.5" ry="8" />
                  <ellipse cx="46" cy="21" rx="5" ry="7" transform="rotate(25 46 21)" />
                  <path d="M28 22C20 22 9 35 13 41S24 43 28 43S39 47 43 41S36 22 28 22Z" />
                </g>
              ) : day === 13 ? (
                <g strokeLinecap="round">
                  <path d="M15 19 10 8l12 3 6-9 7 9 11-4-5 12" fill="#fff9ef" />
                  <path d="M12 17h32l3 28H9z" fill="#e1cef6" />
                  <path d="M20 21v-7a8 8 0 0 1 16 0v7" />
                  <path d="M18 21h4m12 0h4M36 21l-5 5" />
                  <g transform="rotate(15 29 33)">
                    <path d="M22 28l4-4h6l4 4v13H22z" fill="#fff9ef" />
                    <path d="M30 36v-8l3 2" />
                    <ellipse cx="28" cy="36" rx="2" ry="1.5" fill="currentColor" />
                  </g>
                </g>
              ) : day === 12 ? (
                <g strokeLinecap="round">
                  <path d="M10 22v15a18 7 0 0 0 36 0V22M24 28v16m8-16v16" />
                  <ellipse cx="28" cy="16" rx="20" ry="6" />
                  <path d="M8 16v6a20 6 0 0 0 40 0v-6M24 22v6m8-6v6" />
                  <path d="M28 14C19-6 4 7 18 12ZM28 14C37-6 52 7 38 12Z" fill="#ffe4df" />
                  <path d="m28 14-8 5m8-5 8 5" />
                </g>
              ) : (
                <path d="M6 16h44v8H6zM10 24v20h36V24M24 16v28h8V16M28 16C6 16 11 -6 22 6Q26 10 28 16C50 16 45 -6 34 6Q30 10 28 16Z" />
              )}
            </svg>
            <h3>Купон на подарок</h3>
            <p>{message}</p>
            <footer>
              <span>Для Лизы</span>
              <i aria-hidden="true" />
              <strong>№ {String(day).padStart(3, '0')}</strong>
            </footer>
          </Paper>
        </Ticket>
      ))}
    </CalendarDialog>
  )
}
