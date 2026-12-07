import postcard from '../../assets/postcard.jpg'
import type { PostcardContent } from '../../dayConfig'
import * as S from './styles'

export function Postcard({ title, description, hint }: PostcardContent) {
  return (
    <S.Card tabIndex={-1} data-initial-focus>
      <img
        src={postcard}
        alt="Еловая ветка, книга и золотая звезда у заснеженного окна"
        width={1040}
        height={693}
      />
      <figcaption>
        <S.Title id="dialog-title">{title}</S.Title>
        <p>{description}</p>
        {hint && <p>{hint}</p>}
      </figcaption>
    </S.Card>
  )
}
