import { Link, useParams } from 'react-router-dom'
import PageBanner from '../components/PageBanner'
import { articles } from '../data/detail'
import { business, img, posts } from '../data/site'
import NotFound from './NotFound'

export default function BlogPost() {
  const { id } = useParams()
  const article = articles.find((a) => a.id === id)
  const post = posts.find((p) => p.title === article?.title)
  if (!article || !post) return <NotFound />

  return (
    <>
      <PageBanner title={article.title} lead={post.tag} image={post.image} />
      <article className="rn-sec art">
        <p className="art-lead">{article.lead}</p>
        <img src={img(post.image)} alt="" />
        {article.sections.map((s) => (
          <section key={s.heading}>
            <h2>{s.heading}</h2>
            {s.text.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </section>
        ))}
        <div className="blog-bar">
          <p>나무 심기나 관리가 고민이신가요?</p>
          <Link to="/contact" className="rn-btn">
            상담 신청하기
          </Link>
        </div>
      </article>
      <section className="rn-sec is-tint">
        <div className="rn-head">
          <h2>함께 읽으면 좋은 글</h2>
        </div>
        <div className="grid3">
          {articles
            .filter((a) => a.id !== id)
            .map((a) => {
              const p = posts.find((x) => x.title === a.title)!
              return (
                <Link key={a.id} to={`/blog/${a.id}`} className="post">
                  <img src={img(p.image)} alt="" loading="lazy" />
                  <em>{p.tag}</em>
                  <strong>{a.title}</strong>
                </Link>
              )
            })}
        </div>
        <a href={business.naverBlog} className="rn-more" target="_blank" rel="noreferrer">
          네이버 블로그 가기
        </a>
      </section>
    </>
  )
}
