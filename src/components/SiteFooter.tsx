import { Link } from 'react-router-dom'
import { brand, business, mainNav } from '../data/site'

const show = (v: string) => v || '준비 중'

/** 하단 정보. 비어 있는 사업자 정보는 '준비 중'으로 보인다. */
export default function SiteFooter() {
  const info: [string, string][] = [
    ['대표자', show(business.owner)],
    ['사업자등록번호', show(business.bizNo)],
    ['통신판매업 신고번호', show(business.mailOrderNo)],
  ]
  return (
    <footer className="ft">
      <div className="ft-in">
        <div>
          <strong className="ft-name">{brand.name}</strong>
          <address>
            <span>주소: {business.address}</span>
            <span>전화: {show(business.tel)}</span>
            <span>
              이메일: <a href={`mailto:${brand.email}`}>{brand.email}</a>
            </span>
          </address>
        </div>
        <nav aria-label="하단 메뉴">
          {mainNav.map((n) => (
            <Link key={n.href} to={n.href}>
              {n.label}
            </Link>
          ))}
        </nav>
        <ul className="ft-biz">
          {info.map(([k, v]) => (
            <li key={k}>
              {k}: {v}
            </li>
          ))}
          <li>
            <Link to="/credits">사진 출처</Link>
          </li>
        </ul>
      </div>
    </footer>
  )
}
