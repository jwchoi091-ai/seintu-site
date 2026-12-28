import { Link } from 'react-router-dom'
import PageBanner from '../components/PageBanner'
import { brand, business, img, services } from '../data/site'

/** 회사소개 — 농장 이야기 · 하는 일 · 위치 */
export default function About() {
  return (
    <>
      <PageBanner title="회사소개" lead="꽃나무를 직접 키우는 충남 계룡의 농장입니다." image="hero-garden" />

      <section className="rn-sec story">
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
            <article key={s.title}>
              <img src={img(s.image)} alt="" loading="lazy" />
              <div>
                <h3>
                  {s.title}
                  {s.preparing && <em>준비 중</em>}
                </h3>
                <p>{s.desc}</p>
              </div>
            </article>
          ))}
          <Link to="/contact" className="svc-cta">
            <strong>우리 집 마당에는 어떤 나무가 좋을까요?</strong>
            <span>상담 신청하기</span>
          </Link>
        </div>
      </section>

      <section className="rn-sec visit">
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
