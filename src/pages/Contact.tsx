import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageBanner from '../components/PageBanner'
import { ChatIcon, MailIcon, PhoneIcon, SmsIcon } from '../components/icons'
import { brand, business, consultSteps, faqs } from '../data/site'

const isDraft = import.meta.env.MODE === 'draft'
const serviceOptions = ['나무 구매', '나무 심기(식재)', '정기 관리', '교육·컨설팅', '조경 설계·시공 문의', '아직 잘 모르겠어요']
const placeOptions = ['단독주택·전원주택', '텃밭·농지', '상가·카페', '공공기관·단체', '기타']

/**
 * 시공 및 식재 상담. Netlify Forms로 접수한다.
 * 칸을 더하거나 이름을 바꾸면 index.html의 숨김 'quote' 폼도 똑같이 고쳐야 내용이 저장된다.
 * 상품 화면에서 넘어오면 ?product= / ?spec= 값이 문의 내용에 미리 채워진다.
 */
export default function Contact() {
  const [params] = useSearchParams()
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const product = params.get('product') ?? ''
  const spec = params.get('spec') ?? ''
  const tel = business.tel.replace(/[^0-9]/g, '')
  const hasKakao = business.kakaoChannel !== '#'

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    if (isDraft) {
      setStatus('sent')
      return
    }
    const body = new URLSearchParams()
    new FormData(form).forEach((v, k) => body.append(k, String(v)))
    setStatus('sending')
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <PageBanner
        title="시공 및 식재 상담"
        lead="심을 자리와 원하시는 내용을 알려 주시면 알맞은 나무를 안내해 드립니다."
        image="panel-contact"
      />

      <section className="rn-sec contact">
        {status === 'sent' ? (
          <div className="contact-done" role="status">
            <h2>{isDraft ? '시안이라 실제로 접수되지는 않았습니다' : '상담 신청이 접수되었습니다'}</h2>
            <p>
              {isDraft
                ? '실제 홈페이지에서는 이 자리에 접수 완료 안내가 나옵니다.'
                : '남겨 주신 내용을 확인한 뒤 연락드리겠습니다.'}
            </p>
            <button type="button" className="rn-btn" onClick={() => setStatus('idle')}>
              새로 작성하기
            </button>
          </div>
        ) : (
          <form name="quote" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={submit}>
            <h2>상담 신청서</h2>
            <input type="hidden" name="form-name" value="quote" />
            <input type="hidden" name="product" value={product} />
            <input type="hidden" name="spec" value={spec} />
            <p hidden>
              <label>
                사람이 아니면 입력: <input name="bot-field" />
              </label>
            </p>
            {product && (
              <p className="note">
                문의 상품: <strong>{product}</strong>
              </p>
            )}
            <div className="f2">
              <label>
                성함
                <input id="name" name="name" autoComplete="name" required />
              </label>
              <label>
                연락처
                <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required />
              </label>
            </div>
            <fieldset>
              <legend>어떤 도움이 필요하세요?</legend>
              <div className="chips">
                {serviceOptions.map((o, i) => (
                  <label key={o}>
                    <input type="radio" name="service" value={o} required={i === 0} />
                    <span>{o}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="f2">
              <label>
                심을 곳
                <select id="place" name="place" defaultValue="">
                  <option value="">선택해 주세요</option>
                  {placeOptions.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </label>
              <label>
                지역
                <input id="region" name="region" placeholder="예: 계룡시 엄사면" />
              </label>
            </div>
            <label>
              문의 내용
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="마당 크기, 원하는 나무, 희망하는 시기 등을 편하게 적어 주세요."
              />
            </label>
            <label className="agree">
              <input type="checkbox" id="agree" name="agree" value="동의" required />
              <span>
                상담을 위한 개인정보(성함, 연락처, 지역, 문의 내용) 수집과 이용에 동의합니다. 상담 외의
                용도로 쓰지 않습니다.
              </span>
            </label>
            {status === 'error' && (
              <p className="f-err" role="alert">
                보내지 못했습니다. 잠시 후 다시 눌러 주시거나 이메일로 문의해 주세요.
              </p>
            )}
            <button type="submit" className="rn-btn" disabled={status === 'sending'}>
              {status === 'sending' ? '보내는 중' : '상담 신청하기'}
            </button>
          </form>
        )}

        <aside>
          <h2>바로 연락하기</h2>
          <ul className="reach">
            <li>
              <PhoneIcon />
              {tel ? <a href={`tel:${tel}`}>{business.tel}</a> : <span>전화번호 준비 중</span>}
            </li>
            {tel && (
              <li>
                <SmsIcon />
                <a href={`sms:${tel}`}>문자 보내기</a>
              </li>
            )}
            <li>
              <ChatIcon />
              {hasKakao ? (
                <a href={business.kakaoChannel} target="_blank" rel="noreferrer">
                  카카오톡 상담
                </a>
              ) : (
                <span>카카오톡 준비 중</span>
              )}
            </li>
            <li>
              <MailIcon />
              <a href={`mailto:${brand.email}`}>{brand.email}</a>
            </li>
          </ul>
          <h2>상담 순서</h2>
          <ol className="steps">
            {consultSteps.map((s) => (
              <li key={s.title}>
                <strong>{s.title}</strong>
                <span>{s.desc}</span>
              </li>
            ))}
          </ol>
        </aside>
      </section>

      <section className="rn-sec is-tint">
        <div className="rn-head">
          <h2>자주 묻는 질문</h2>
        </div>
        <div className="faq">
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  )
}
