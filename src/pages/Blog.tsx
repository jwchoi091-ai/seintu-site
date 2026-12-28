import PageBanner from '../components/PageBanner'
import { business, img, posts } from '../data/site'

/** 블로그 — 글을 누르면 네이버 블로그로 이동 */
export default function Blog() {
  return (
    <>
      <PageBanner title="블로그" lead="심는 법과 돌보는 법, 농장 소식을 적습니다." image="post-2" />
      <section className="rn-sec">
        <div className="blog-bar">
          <p>전체 글은 네이버 블로그에서 보실 수 있습니다.</p>
          <a href={business.naverBlog} className="rn-btn" target="_blank" rel="noreferrer">
            네이버 블로그 가기
          </a>
        </div>
        {posts.some((p) => p.sample) && (
          <p className="note">아래 글은 화면을 보기 위한 예시 제목입니다.</p>
        )}
        <div className="blog-list">
          {posts.map((p) => (
            <a key={p.title} href={p.link || business.naverBlog} target="_blank" rel="noreferrer">
              <img src={img(p.image)} alt="" loading="lazy" />
              <span>
                <em>{p.tag}</em>
                <strong>{p.title}</strong>
                <span>{p.excerpt}</span>
              </span>
            </a>
          ))}
        </div>
      </section>
    </>
  )
}
