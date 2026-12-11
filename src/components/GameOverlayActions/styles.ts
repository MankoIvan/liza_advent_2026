import styled from 'styled-components'
import { BackButton } from '../GamePage/styles'

export const PostcardButton = styled(BackButton)`
  position: relative;
  img {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    pointer-events: none;
  }
  &:disabled { cursor: default; }
`
