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
        <Ticket key={day} $rose={day === 12}>
          <Paper>
            <header>День {day} · {decemberDate(day)} декабря</header>
            <svg aria-hidden="true" width="56" height="48" viewBox="0 0 56 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
              {day === 12 ? (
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
