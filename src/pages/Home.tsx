import { Link } from 'react-router-dom'
import HeroSlider from '../components/HeroSlider'
import VideoCard from '../components/VideoCard'
import { ArrowRight, Blossom } from '../components/icons'
import { brand, business, cases, consultSteps, img, posts, services, videos } from '../data/site'

const tiles = ['묘목 생산·유통', '수목 식재', '정기 관리', '수목 관리 교육·컨설팅']
  .map((t) => services.find((s) => s.title === t)!)

const panels = [
  { title: '회사소개', desc: '농장 이야기와 하는 일', href: '/about', image: 'about-farm' },
  { title: '나무구매', desc: '농장에서 키운 꽃나무', href: '/shop', image: 'shop' },
  { title: '식재 상담', desc: '알맞은 나무와 견적 안내', href: '/contact', image: 'panel-contact' },
]

export default function Home() {
  return (
    <>
      <HeroSlider />

      <section className="tiles" aria-label="하는 일">
        {tiles.map((s) => (
          <Link key={s.title} to={s.group === '나무' ? '/shop' : '/about#services'}>
            <img src={img(s.image)} alt="" />
            <strong>{s.title}</strong>
          </Link>
        ))}
      </section>

      <section className="intro">
        <h2>{brand.name}</h2>
        <div className="intro-plaque">
          <p>
            꽃나무를 키우고, 심고,
            <br />
            오래 돌보는 농장입니다.
          </p>
          <Blossom size={104} petal="var(--rn-pink)" center="var(--rn-pink-deep)" />
          <Blossom size={58} petal="var(--rn-pink-soft)" center="var(--rn-pink-deep)" />
        </div>
        <p className="intro-text">
          충남 계룡에서 수사해당을 중심으로 꽃나무를 직접 키웁니다. 어떤 나무가 좋을지, 어디에 심으면
          좋을지, 심은 뒤에는 어떻게 돌봐야 하는지 처음부터 차근차근 안내해 드립니다.
        </p>
      </section>

      <section className="panels" aria-label="바로가기">
        {panels.map((p) => (
          <Link key={p.href} to={p.href}>
            <img src={img(p.image)} alt="" loading="lazy" />
            <strong>{p.title}</strong>
            <span>{p.desc}</span>
          </Link>
        ))}
      </section>

      <section className="rn-sec">
        <div className="rn-head">
          <h2>식재사례</h2>
          <p>마당과 정원에 꽃나무가 자리 잡은 모습입니다.</p>
        </div>
        <div className="mosaic">
          {cases.slice(0, 5).map((c) => (
            <Link key={c.id} to={`/cases/${c.id}`}>
              <img src={img(c.image)} alt="" loading="lazy" />
              <span>
                <em>
                  {c.kind}
                  {c.sample && ' · 예시 사진'}
                </em>
                <strong>{c.title}</strong>
              </span>
            </Link>
          ))}
        </div>
        <Link to="/cases" className="rn-more">
          식재사례 모두 보기 <ArrowRight />
        </Link>
      </section>

      <section className="rn-sec is-tint">
        <div className="rn-head">
          <h2>동영상</h2>
          <p>농장과 식재 현장을 영상으로 전합니다.</p>
        </div>
        <div className="grid3">
          {videos.map((v) => (
            <VideoCard key={v.title} video={v} />
          ))}
        </div>
      </section>

      <section className="rn-sec">
        <div className="rn-head">
          <h2>블로그</h2>
          <p>심는 법과 돌보는 법, 농장 소식을 적습니다.</p>
        </div>
        <div className="grid4">
          {posts.map((p) => (
            <a key={p.title} className="post" href={p.link || business.naverBlog} target="_blank" rel="noreferrer">
              <img src={img(p.image)} alt="" loading="lazy" />
              <em>
                {p.tag}
                {p.sample && ' · 예시 글'}
              </em>
              <strong>{p.title}</strong>
              <span>{p.excerpt}</span>
            </a>
          ))}
        </div>
      </section>

      <section className="consult">
        <div className="consult-in">
          <h2>어떤 나무를 심을지 고민이신가요?</h2>
          <ol>
            {consultSteps.map((s) => (
              <li key={s.title}>
                <strong>{s.title}</strong>
                <span>{s.desc}</span>
              </li>
            ))}
          </ol>
          <Link to="/contact" className="rn-btn is-light">
            상담 신청하기
          </Link>
        </div>
      </section>
    </>
  )
}
