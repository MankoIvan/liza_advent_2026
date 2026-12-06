import { useEffect, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { readAccess, saveAccess, verifyPassword } from '../../access'
import type { AccessRole } from '../../access'
import { calendarTitle } from '../../calendar'
import * as S from './styles'

type Props = {
  initialPassword: string | null
  children: (role: AccessRole) => ReactNode
}

type Attempt = {
  password: string
  automatic: boolean
}

export function AuthGate({ initialPassword, children }: Props) {
  const [role, setRole] = useState(() => initialPassword === null ? readAccess() : null)
  const [password, setPassword] = useState(initialPassword ?? '')
  const [attempt, setAttempt] = useState<Attempt | null>(
    () => initialPassword === null ? null : { password: initialPassword, automatic: true },
  )
  const [error, setError] = useState('')

  useEffect(() => {
    if (!attempt) return

    let cancelled = false
    verifyPassword(attempt.password).then((verifiedRole) => {
      if (cancelled) return
      saveAccess(verifiedRole)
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

  function submitPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (attempt || !password) return
    setError('')
    setAttempt({ password, automatic: false })
  }

  if (role) return children(role)

  return (
    <S.Page>
      <S.Form onSubmit={submitPassword} method="post" aria-busy={attempt !== null}>
        <h1>{calendarTitle}</h1>
        <S.Field>
          <label htmlFor="access-password">Пароль</label>
          <S.Input
            id="access-password"
            type="password"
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
          {attempt ? 'Проверяем пароль…' : 'Войти'}
        </S.Submit>
      </S.Form>
    </S.Page>
  )
}
