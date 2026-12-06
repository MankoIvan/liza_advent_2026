import styled from 'styled-components'
import { PrimaryButton } from '../CalendarDialog/styles'

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-top: 14px;

  > ${PrimaryButton} { margin-top: 0; }
`

export const SecondaryButton = styled.button`
  min-height: 44px;
  padding: 8px 17px;
  border: 1px solid #ad8569;
  border-radius: 3px;
  background: transparent;
  color: var(--wine);
  font-weight: 650;
`
