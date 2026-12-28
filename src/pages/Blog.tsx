import { Link } from 'react-router-dom'
import PageBanner from '../components/PageBanner'
import { business, img, posts } from '../data/site'
import { postHref } from '../data/links'

/** 블로그 — 글 목록. 본문은 /blog/글이름 화면에서 보인다 */
export default function Blog() {
  return (
    <>
      <PageBanner title="블로그" lead="심는 법과 돌보는 법, 농장 소식을 적습니다." image="post-2" />
      <section className="rn-sec">
        <div className="blog-bar">
          <p>더 많은 농장 이야기는 네이버 블로그에서도 만나실 수 있습니다.</p>
          <a href={business.naverBlog} className="rn-btn" target="_blank" rel="noreferrer">
            네이버 블로그 가기
          </a>
        </div>
        <div className="blog-list">
          {posts.map((p) => (
            <Link key={p.title} to={postHref(p.title)}>
              <img src={img(p.image)} alt="" loading="lazy" />
              <span>
                <em>{p.tag}</em>
                <strong>{p.title}</strong>
                <span>{p.excerpt}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
