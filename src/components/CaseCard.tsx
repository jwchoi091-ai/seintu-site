import { Link } from 'react-router-dom'
import { img, type PlantingCase } from '../data/site'

export default function CaseCard({ item }: { item: PlantingCase }) {
  return (
    <Link to={`/cases/${item.id}`} className="cc">
      <span className="cc-photo">
        <img src={img(item.image)} alt="" loading="lazy" />
        {item.sample && <em>예시 사진</em>}
      </span>
      <span className="cc-text">
        <strong>{item.title}</strong>
        <span>{item.kind}</span>
      </span>
    </Link>
  )
}
