import styled from 'styled-components'
import { PrimaryButton } from '../../ui/PrimaryButton'

export const Picture = styled.img`
  display: block;
  width: 100%;
  height: auto;
  margin-top: 14px;
`

export const Intro = styled.p`
  font: 400 18px/1.35 Georgia, serif;
`

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-top: 14px;

  > ${PrimaryButton} { margin-top: 0; background: var(--ink); }
`

export const SecondaryButton = styled.button`
  position: relative;

  img {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    pointer-events: none;
  }

  &:disabled {
    color: #756655;
    border-color: #bfaf98;
    cursor: default;
  }

  min-height: 44px;
  padding: 8px 17px;
  border: 1px solid #ad8569;
  border-radius: 3px;
  background: transparent;
  color: var(--wine);
  font-weight: 650;
`
