import { Link } from 'react-router-dom'
import PageBanner from '../components/PageBanner'
import { brand, business, img, services } from '../data/site'
import { serviceHref } from '../data/links'

const promises = [
  { title: '있는 그대로 보여 드립니다', desc: '나무의 굵기와 키, 가지 모양을 실제 상태 그대로 안내합니다.', image: 'post-1' },
  { title: '자리에 맞는 나무를 권합니다', desc: '큰 나무보다 그 자리에서 잘 자랄 나무를 먼저 생각합니다.', image: 'case-3' },
  { title: '심은 뒤까지 안내합니다', desc: '물주기와 가지치기처럼 꼭 필요한 관리법을 함께 알려 드립니다.', image: 'case-4' },
]

/** 주소를 바꾸지 않고 같은 화면 안에서만 이동 */
const jump = (e: React.MouseEvent<HTMLAnchorElement>) => {
  e.preventDefault()
  document.getElementById(e.currentTarget.hash.slice(1))?.scrollIntoView({ behavior: 'smooth' })
}

/** 회사소개 — 농장 이야기 · 하는 일 · 위치 */
export default function About() {
  return (
    <>
      <PageBanner title="회사소개" lead="꽃나무를 직접 키우는 충남 계룡의 농장입니다." image="hero-garden" />

      <nav className="subnav" aria-label="회사소개">
        <a href="#story" onClick={jump}>농장 이야기</a>
        <a href="#services" onClick={jump}>하는 일</a>
        <a href="#visit" onClick={jump}>오시는 길</a>
      </nav>

      <section className="rn-sec story" id="story">
        <img src={img('about-farm')} alt="분홍 꽃이 핀 꽃사과 나뭇가지" />
        <div>
          <h2>엄마의 꿈에서 시작했습니다</h2>
          <p>
            언젠가 고향에 돌아가 살고 싶다던 엄마의 꿈. 그 꿈을 이루려고 엄마가 가장 좋아하는 꽃나무인
            수사해당을 고향 땅에 심으면서 {brand.name}의 이야기가 시작되었습니다.
          </p>
          <p>
            나무만 보내 드리고 끝내지 않습니다. 심을 자리에 맞는 나무를 함께 고르고, 잘 자라도록 심는
            법과 돌보는 법까지 알려 드립니다.
          </p>
        </div>
      </section>

      <section className="rn-sec is-tint" id="services">
        <div className="rn-head">
          <h2>하는 일</h2>
          <p>나무를 키우는 일에서 심고 돌보는 일까지 이어집니다.</p>
        </div>
        <div className="svc">
          {services.map((s) => (
            <Link key={s.title} to={serviceHref(s.title)} className="svc-item">
              <img src={img(s.image)} alt="" loading="lazy" />
              <div>
                <h3>
                  {s.title}
                  {s.preparing && <em>준비 중</em>}
                </h3>
                <p>{s.desc}</p>
                <span>자세히 보기</span>
              </div>
            </Link>
          ))}
          <Link to="/contact" className="svc-cta">
            <strong>우리 집 마당에는 어떤 나무가 좋을까요?</strong>
            <span>상담 신청하기</span>
          </Link>
        </div>
      </section>

      <section className="rn-sec">
        <div className="rn-head">
          <h2>나무를 대하는 마음</h2>
        </div>
        <div className="promise">
          {promises.map((p) => (
            <div key={p.title}>
              <img src={img(p.image)} alt="" loading="lazy" />
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rn-sec is-tint visit" id="visit">
        <div>
          <h2>오시는 길</h2>
          <p>
            {business.address}에 있습니다. 상세 주소와 지도는 준비 중이며, 방문을 원하시면 먼저 상담
            신청을 남겨 주세요.
          </p>
          <Link to="/contact" className="rn-btn">
            방문 상담 신청하기
          </Link>
        </div>
      </section>
    </>
  )
}
