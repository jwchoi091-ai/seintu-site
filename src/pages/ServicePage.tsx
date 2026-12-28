import { Link, useParams } from 'react-router-dom'
import PageBanner from '../components/PageBanner'
import { serviceDetails } from '../data/detail'
import { img, services } from '../data/site'
import NotFound from './NotFound'

/** 좁은 화면에서 지금 보는 항목이 가운데 오도록 가로로만 옮긴다 */
const showInRow = (a: HTMLAnchorElement | null) => {
  const row = a?.parentElement
  if (a && row) row.scrollLeft = a.offsetLeft - (row.clientWidth - a.clientWidth) / 2
}

/** 하는 일 7가지의 상세 화면 */
export default function ServicePage() {
  const { id } = useParams()
  const detail = serviceDetails.find((d) => d.id === id)
  const base = services.find((s) => s.title === detail?.title)
  if (!detail || !base) return <NotFound />

  return (
    <>
      <PageBanner title={detail.title} lead={base.desc} image={base.image} />
      <nav className="subnav" aria-label="하는 일">
        {serviceDetails.map((d) => (
          <Link key={d.id} to={`/services/${d.id}`} aria-current={d.id === id ? 'page' : undefined}
            ref={d.id === id ? showInRow : undefined}
          >
            {d.title}
          </Link>
        ))}
      </nav>

      <section className="rn-sec sv-top">
        <img src={img(base.image)} alt="" />
        <div>
          {base.preparing && <em className="badge">준비 중</em>}
          <h2>{detail.title}</h2>
          <p>{detail.intro}</p>
          <h3>이런 분께 알맞습니다</h3>
          <ul className="ticks">
            {detail.fit.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="rn-sec is-tint">
        <div className="rn-head">
          <h2>{detail.id === 'care' ? '계절마다 하는 일' : '진행 순서'}</h2>
        </div>
        <ol className="flow">
          {detail.steps.map((s) => (
            <li key={s.title}>
              <strong>{s.title}</strong>
              <span>{s.desc}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="rn-sec ask">
        <div>
          <h2>상담 전에 알려 주시면 좋습니다</h2>
          <ul className="ticks">
            {detail.prepare.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
        <Link to="/contact" className="rn-btn">
          {base.preparing ? '미리 문의하기' : '상담 신청하기'}
        </Link>
      </section>
    </>
  )
}
