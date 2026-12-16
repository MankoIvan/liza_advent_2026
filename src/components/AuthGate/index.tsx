import { useEffect, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { readAccess, saveAccess, verifyPassword } from '../../access'
import type { AccessRole } from '../../access'
import { calendarTitle } from '../../calendar/dates'
import welcomePostcard from '../../assets/welcome-postcard.jpg'
import { CalendarDialog } from '../CalendarDialog'
import { Actions, SecondaryButton } from '../DayPreview/styles'
import { PrimaryButton } from '../../ui/PrimaryButton'
import * as S from './styles'

type Props = {
  initialPassword: string | null
  children: (role: AccessRole, onOpenWelcome: () => void, onSignOut: () => void, tour: TourState, entering: boolean) => ReactNode
}

export type TourState = {
  index: number | null
  onChange: (index: number | null) => void
}

type Attempt = {
  password: string
  automatic: boolean
}

const welcomeSeenKey = 'advent-welcome-seen'

function hasSeenWelcome() {
  try {
    return localStorage.getItem(welcomeSeenKey) === '1'
  } catch {
    return false
  }
}

export function AuthGate({ initialPassword, children }: Props) {
  const [role, setRole] = useState(() => initialPassword === null ? readAccess() : null)
  const [password, setPassword] = useState(initialPassword ?? '')
  const [attempt, setAttempt] = useState<Attempt | null>(
    () => initialPassword === null ? null : { password: initialPassword, automatic: true },
  )
  const [tourIndex, setTourIndex] = useState<number | null>(null)
  const [welcome, setWelcome] = useState(false)
  const [opening, setOpening] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!attempt) return

    let cancelled = false
    verifyPassword(attempt.password).then((verifiedRole) => {
      if (cancelled) return
      saveAccess(verifiedRole)
      setOpening(Boolean(verifiedRole) && !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      setWelcome(Boolean(verifiedRole) && !hasSeenWelcome())
      setRole(verifiedRole)
      setAttempt(null)
      setPassword('')
      setError(!verifiedRole && !attempt.automatic ? 'Пароль не подошёл. Попробуй ещё раз.' : '')
    }).catch(() => {
      if (cancelled) return
      saveAccess(null)
      setAttempt(null)
      setPassword('')
      setError('Не удалось проверить пароль. Открой сайт по HTTPS или через localhost.')
    })

    return () => { cancelled = true }
  }, [attempt])

  useEffect(() => {
    if (!role || !welcome || opening) return
    try {
      localStorage.setItem(welcomeSeenKey, '1')
    } catch {
      // The postcard remains available when storage is disabled.
    }
  }, [role, welcome, opening])

  function submitPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (attempt || !password) return
    setError('')
    setAttempt({ password, automatic: false })
  }

  function signOut() {
    saveAccess(null)
    setRole(null)
  }

  return (
    <>
      {role && <div inert={opening}>{children(role, () => setWelcome(true), signOut, { index: tourIndex, onChange: setTourIndex }, opening || welcome)}</div>}
      {role && welcome && !opening && (
        <CalendarDialog screen="welcome" onClose={() => setWelcome(false)}>
          <S.WelcomePicture src={welcomePostcard} alt="За ноутбуком у ёлки автор календаря думает о Лизе. На мониторе — пятнадцать окошек." />
          <h2 id="dialog-title">Лиза, это тебе!</h2>
          <S.WelcomeSubtitle>Твой адвент-календарь на 15 окошек</S.WelcomeSubtitle>
          <p>
            С 17 декабря и до самого Нового года
            открывай по окошку в нашей зимней гостиной. За каждым — игра и маленький сюрприз.
          </p>
          <p>Пусть эти две недели с календарём пройдут тепло и весело. Обнимаю!</p>
          <Actions>
            {(!window.location.hash || window.location.hash === '#list') && (
              <PrimaryButton type="button" data-initial-focus onClick={() => {
                setWelcome(false)
                setTourIndex(0)
              }}>Показать, как играть</PrimaryButton>
            )}
            <SecondaryButton type="button" data-initial-focus onClick={() => setWelcome(false)}>
              К календарю
            </SecondaryButton>
          </Actions>
        </CalendarDialog>
      )}
      {(!role || opening) && <S.Page data-opening={opening} aria-hidden={opening || undefined}>
        <S.Pocket aria-hidden="true" onAnimationEnd={() => setOpening(false)} />
        <S.Flap aria-hidden="true" />
        <S.Form aria-label={calendarTitle} inert={opening} onSubmit={submitPassword} method="post" aria-busy={attempt !== null}>
          <S.Field>
            {Array.from({ length: 6 }, (_, index) => (
              <S.Segment key={index} aria-hidden="true" data-current={index === Math.min(password.length, 5)}>
                {index < password.length ? '•' : ''}
              </S.Segment>
            ))}
            <S.Input
              aria-label="Пароль"
              type="password"
              inputMode="numeric"
              autoComplete="current-password"
              required
              value={password}
              readOnly={attempt !== null}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'access-error' : undefined}
              onChange={(event) => {
                setPassword(event.target.value)
                setError('')
              }}
            />
          </S.Field>
          {error && <S.Error id="access-error" role="alert">{error}</S.Error>}
          <S.Submit type="submit" disabled={attempt !== null}>
            {attempt ? 'Проверяем пароль…' : 'Открыть конверт'}
          </S.Submit>
        </S.Form>
      </S.Page>}
    </>
  )
}
