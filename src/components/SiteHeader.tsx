import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { brand, mainNav, storeUrl } from '../data/site'
import { Blossom, CloseIcon, MenuIcon } from './icons'

/** 로고 + 주메뉴. 좁은 화면에서는 '메뉴' 버튼으로 펼친다. */
export default function SiteHeader() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])

  return (
    <header className="hd" id="top">
      <div className="hd-in">
        <Link to="/" className="hd-logo">
          <Blossom size={46} petal="var(--rn-pink)" center="var(--rn-pine)" />
          <strong>{brand.name}</strong>
        </Link>
        <button
          type="button"
          className="hd-toggle"
          aria-expanded={open}
          aria-controls="main-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
          {open ? '닫기' : '메뉴'}
        </button>
        <nav id="main-menu" className={open ? 'hd-nav is-open' : 'hd-nav'} aria-label="주메뉴">
          {mainNav.map((n) =>
            n.href === '/shop' && storeUrl ? (
              <a key={n.href} href={storeUrl} target="_blank" rel="noreferrer">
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
    </header>
  )
}
