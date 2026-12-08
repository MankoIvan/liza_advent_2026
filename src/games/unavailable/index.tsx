import { Title } from '../../components/GamePage/styles'
import { games } from '../registry'

export default function UnavailableGame() {
  return <Title id="game-page-title">{games.unavailable.title}</Title>
}
