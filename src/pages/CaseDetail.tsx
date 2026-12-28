import { Link, useParams } from 'react-router-dom'
import CaseCard from '../components/CaseCard'
import PageBanner from '../components/PageBanner'
import { cases, img } from '../data/site'
import NotFound from './NotFound'

const stages = ['심기 전', '심는 중', '완성']

export default function CaseDetail() {
  const { id } = useParams()
  const item = cases.find((c) => c.id === id)
  if (!item) return <NotFound />

  const facts: [string, string][] = [
    ['공간', item.kind],
    ['심은 나무', item.trees || '작성 예정'],
    ['지역', item.region || '작성 예정'],
    ['시기', item.date || '작성 예정'],
  ]
  const others = cases.filter((c) => c.id !== item.id)
  const more = [...others.filter((c) => c.kind === item.kind), ...others.filter((c) => c.kind !== item.kind)].slice(0, 3)

  return (
    <>
      <PageBanner title={item.title} lead={`${item.kind} 식재사례`} image={item.image} />
      <section className="rn-sec">
        <div className="cd">
          <figure>
            <img src={img(item.image)} alt={item.title} />
            {item.sample && <figcaption>분위기를 보기 위한 예시 사진입니다.</figcaption>}
          </figure>
          <div>
            <dl>
              {facts.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <p>{item.story || '어떤 자리였는지, 왜 이 나무를 골랐는지 이곳에 적을 예정입니다.'}</p>
            <Link to="/contact" className="rn-btn">
              비슷한 식재 상담하기
            </Link>
          </div>
        </div>
      </section>
      <section className="rn-sec cd-stages">
        <h2>이렇게 바뀌었습니다</h2>
        <div className="grid3">
          {stages.map((s, i) => (
            <figure key={s}>
              {item.photos?.[i] ? (
                <img src={img(item.photos[i])} alt={s} loading="lazy" />
              ) : (
                <div className="cd-empty">사진 준비 중</div>
              )}
              <figcaption>{s}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="rn-sec is-tint">
        <div className="rn-head">
          <h2>다른 식재사례</h2>
        </div>
        <div className="grid3">
          {more.map((c) => (
            <CaseCard key={c.id} item={c} />
          ))}
        </div>
        <Link to="/cases" className="rn-more">
          목록으로 돌아가기
        </Link>
      </section>
    </>
  )
}
