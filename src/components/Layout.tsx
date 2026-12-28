import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import SiteHeader from './SiteHeader'
import SiteFooter from './SiteFooter'
import ConsultButton from './ConsultButton'

/** 화면을 옮기면 맨 위부터 보이게 한다 (해시 이동은 제외) */
function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0)
    else document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [pathname, hash])
  return null
}

/** 모든 화면이 함께 쓰는 틀 (상단 메뉴 · 하단 정보 · 상담 버튼) */
export default function Layout() {
  return (
    <>
      <a href="#main" className="sr-only">
        본문 바로가기
      </a>
      <ScrollToTop />
      <SiteHeader />
      <main id="main">
        <Outlet />
      </main>
      <SiteFooter />
      <ConsultButton />
    </>
  )
}
