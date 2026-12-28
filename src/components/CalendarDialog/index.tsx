import { useLayoutEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import * as S from './styles'

type Props = {
  children: ReactNode
  onClose: () => void
  screen: 'day' | 'postcard' | 'welcome' | 'rules' | 'coupons' | 'profile'
}

export function CalendarDialog({ children, onClose, screen }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    dialog.showModal()
    return () => dialog.close()
  }, [])

  useLayoutEffect(() => {
    dialogRef.current?.querySelector<HTMLElement>('[data-initial-focus]')?.focus()
  }, [screen])

  return (
    <S.Dialog
      ref={dialogRef}
      aria-labelledby={screen === 'coupons' ? 'coupons-title' : 'dialog-title'}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return
        const bounds = event.currentTarget.getBoundingClientRect()
        if (
          event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom
        ) onClose()
      }}
    >
      <S.Inner $postcard={screen === 'postcard'}>
        <S.CloseButton type="button" aria-label="Закрыть" onClick={onClose}>×</S.CloseButton>
        {children}
      </S.Inner>
    </S.Dialog>
  )
}
