import { Link } from 'react-router-dom'
import PageBanner from '../components/PageBanner'
import { plantingDrawings } from '../components/plantingDrawings'
import { saplingOffer, treeCompare } from '../data/detail'
import { postHref } from '../data/links'
import { faqs, img, plantingGuideSeedling, storeUrl } from '../data/site'

const buyFaqs = faqs.filter((f) => /배송|결제|교환/.test(f.q))

/**
 * 수목구매. 스마트스토어 주소(site.ts의 smartStore)를 넣기 전까지 보이는 안내 화면.
 * 주소를 넣으면 상단 메뉴는 스토어로 바로 가고, 이 화면의 버튼도 살아난다.
 */
export default function Shop() {
  return (
    <>
      <PageBanner title="수목구매" lead="묘목은 스마트스토어에서, 큰 나무는 상담으로 만나 보세요." image="shop" />
      <section className="rn-sec">
        <div className="shop">
          <article>
            <img src={img('svc-sapling')} alt="" />
            <div>
              <h2>{saplingOffer.name}</h2>
              <p>
                택배로 받아 직접 심는 묘목입니다. 네이버 스마트스토어에서{' '}
                {storeUrl ? '주문과 결제를 하실 수 있습니다.' : '주문하실 수 있도록 준비하고 있습니다.'}
              </p>
              <dl>
                {saplingOffer.facts.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <p>{saplingOffer.example}</p>
              {storeUrl ? (
                <a href={storeUrl} className="rn-btn" target="_blank" rel="noreferrer">
                  스마트스토어에서 구매하기
                </a>
              ) : (
                <span className="soon">스마트스토어 준비 중</span>
              )}
            </div>
          </article>
          <article>
            <img src={img('svc-tree')} alt="" />
            <div>
              <h2>마당에 심는 큰 나무</h2>
              <p>크기와 모양, 심을 자리에 따라 운반과 식재 방법이 달라집니다. 상담으로 알맞은 나무와 비용을 안내해 드립니다.</p>
              <Link to="/contact" className="rn-btn">
                큰 나무 상담하기
              </Link>
            </div>
          </article>
        </div>
      </section>

      <section className="rn-sec is-tint">
        <div className="rn-head">
          <h2>묘목과 큰 나무, 무엇이 좋을까요?</h2>
        </div>
        <table className="cmp">
          <thead>
            <tr>
              <td />
              <th scope="col">묘목</th>
              <th scope="col">큰 나무</th>
            </tr>
          </thead>
          <tbody>
            {treeCompare.map((r) => (
              <tr key={r.label}>
                <th scope="row">{r.label}</th>
                <td>{r.sapling}</td>
                <td>{r.mature}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="rn-sec">
        <div className="rn-head">
          <h2>묘목을 받으셨다면</h2>
          <p>뿌리가 마르지 않게 되도록 빨리 심어 주세요.</p>
          <p>{saplingOffer.exchange}</p>
        </div>
        <ol className="guide">
          {plantingGuideSeedling.map((g, i) => {
            const Illo = plantingDrawings[i]
            return (
              <li key={g.step}>
                <Illo />
                <strong>{g.title}</strong>
                <span>{g.desc}</span>
              </li>
            )
          })}
        </ol>
        <Link to={postHref('새순이 돋기 전에 심는 이유')} className="rn-more">
          언제 심으면 좋을까요?
        </Link>
      </section>

      <section className="rn-sec is-tint">
        <div className="rn-head">
          <h2>구매 전에 자주 묻는 질문</h2>
        </div>
        <div className="faq">
          {buyFaqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  )
}
