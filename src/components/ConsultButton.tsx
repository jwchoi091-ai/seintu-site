import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { business } from '../data/site'
import { ChatIcon, CloseIcon, PhoneIcon } from './icons'

/** 우측 하단의 작은 상담 버튼. 누르면 전화·카카오톡·상담 신청이 펼쳐진다. */
export default function ConsultButton() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(false), [pathname])
  if (pathname === '/contact') return null

  const tel = business.tel.replace(/[^0-9]/g, '')
  const hasKakao = business.kakaoChannel !== '#'

  return (
    <div className="cb" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      {open && (
        <div className="cb-panel" id="consult-panel">
          <strong>무엇이든 편하게 물어보세요</strong>
          {tel ? (
            <a href={`tel:${tel}`}>
              <PhoneIcon /> {business.tel}
            </a>
          ) : (
            <p>
              <PhoneIcon /> 전화번호 준비 중
            </p>
          )}
          {hasKakao ? (
            <a href={business.kakaoChannel} target="_blank" rel="noreferrer">
              <ChatIcon /> 카카오톡 상담
            </a>
          ) : (
            <p>
              <ChatIcon /> 카카오톡 준비 중
            </p>
          )}
          <Link to="/contact" className="rn-btn">
            상담 신청하기
          </Link>
        </div>
      )}
      <button
        type="button"
        className="cb-btn"
        aria-expanded={open}
        aria-controls="consult-panel"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <CloseIcon /> : <ChatIcon />}
        {open ? '닫기' : '상담'}
      </button>
    </div>
  )
}
