import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { brand, mainNav, storeUrl } from '../data/site'
import { CloseIcon, MenuIcon } from './icons'

/** 로고 + 주메뉴. 휴대폰에서는 '메뉴' 버튼을 누르면 오른쪽에서 밀려 나온다. */
export default function SiteHeader() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const toggleRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => setOpen(false), [pathname])

  const close = () => {
    setOpen(false)
    toggleRef.current?.focus({ preventScroll: true })
  }
  useEffect(() => {
    if (!open) return
    closeRef.current?.focus({ preventScroll: true })
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={open ? 'hd is-open' : 'hd'} id="top">
      <div className="hd-in">
        <Link to="/" className="hd-logo">
          <strong>{brand.name}</strong>
        </Link>
        <button
          ref={toggleRef}
          type="button"
          className="hd-toggle"
          aria-expanded={open}
          aria-controls="main-menu"
          onClick={() => setOpen(true)}
        >
          <MenuIcon />
          메뉴
        </button>
        <div className="hd-drawer">
          <div className="hd-dim" onClick={close} />
          <button ref={closeRef} type="button" className="hd-close" aria-label="메뉴 닫기" onClick={close}>
            <CloseIcon />
          </button>
          <nav id="main-menu" className="hd-nav" aria-label="주메뉴">
            {mainNav.map((n) =>
              n.href === '/shop' && storeUrl ? (
                <a key={n.href} href={storeUrl} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
                  {n.label}
                </a>
              ) : (
                <NavLink key={n.href} to={n.href} end={n.href === '/'} onClick={() => setOpen(false)}>
                  {n.label}
                </NavLink>
              ),
            )}
          </nav>
        </div>
      </div>
    </header>
  )
}
