import { Link, useParams } from 'react-router-dom'
import {
  products,
  business,
  shippingInfo,
  plantingGuide,
  plantingGuideSeedling,
  speciesFeatures,
  speciesStory,
  deliverySteps,
  careTips,
} from '../data/site'
import Placeholder from '../components/Placeholder'
import {
  IlloBloomHero,
  storyIllos,
  guideIllos,
  guideSeedlingIllos,
  deliveryIcons,
} from '../components/illustrations'
import { priceLabel, statusKey } from './Products'
import {
  ArrowRight,
  Blossom,
  SproutIcon,
  TruckIcon,
  ChatIcon,
  PhoneIcon,
  SmsIcon,
} from '../components/icons'
import styles from './ProductDetail.module.css'

/** 상품 상세 */
export default function ProductDetail() {
  const { id } = useParams()
  const product = products.find((p) => p.id === id)

  if (!product) {
    return (
      <section className="section">
        <div className={`container ${styles.missing}`}>
          <Blossom size={48} />
          <h1>상품을 찾을 수 없습니다</h1>
          <p>주소가 바뀌었거나 판매가 종료된 상품일 수 있습니다.</p>
          <Link to="/products" className="btn btn-primary">
            전체 상품 보기
          </Link>
        </div>
      </section>
    )
  }

  const isQuote = product.price === null
  const soldOut = product.status === '품절'
  const hasOptions = !!product.options?.length
  const hasStore = business.smartStore !== '#'

  // 1년생 묘목(뿌리 채)이면 묘목용 식재 가이드로 교체
  const guide = product.bareRoot ? plantingGuideSeedling : plantingGuide
  const guideIllustrations = product.bareRoot ? guideSeedlingIllos : guideIllos

  const specHint = [product.grade, product.form !== '-' ? product.form : '']
    .filter(Boolean)
    .join(' ')
  const quoteHref = `/contact?product=${encodeURIComponent(product.name)}&spec=${encodeURIComponent(
    specHint,
  )}`
  const telDigits = business.tel.replace(/[^0-9]/g, '')
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  const specs: [string, string][] = [
    ['근원 규격', product.grade],
    ['수형', product.form],
    ['수고(높이)', product.height],
  ]
  if (product.origin) specs.push(['원산지', product.origin])
  if (product.release) specs.push(['출고', product.release])

  return (
    <section className="section">
      <div className="container">
        <nav className={styles.crumb} aria-label="현재 위치">
          <Link to="/">홈</Link>
          <span aria-hidden="true">/</span>
          <Link to="/products">상품</Link>
          <span aria-hidden="true">/</span>
          <span>{product.name}</span>
        </nav>

        <p className="note">준비 중인 화면입니다. 가격과 재고는 확정 전이니 상담으로 확인해 주세요.</p>
        <div className={styles.top}>
          {/* 이미지 */}
          <div className={styles.gallery}>
            <Placeholder label="상품 대표 사진 준비중" ratio="4 / 3" seed={3} />
            <div className={styles.thumbs}>
              {[0, 1, 2, 3, 4].map((n) => (
                <Placeholder key={n} label="" ratio="1 / 1" seed={n + 5} />
              ))}
            </div>
          </div>

          {/* 정보 */}
          <div className={styles.info}>
            <div className={styles.tags}>
              <span>{product.grade}</span>
              {product.form !== '-' && <span>{product.form}</span>}
              <span className={`${styles.status} ${styles[statusKey[product.status]]}`}>
                {product.status}
              </span>
            </div>

            <h1 className={styles.name}>{product.name}</h1>
            <p className={styles.summary}>{product.summary}</p>

            {hasOptions ? (
              /* 규격 옵션표 (대형목 대표상품) */
              <div className={styles.optionBox}>
                <div className={styles.optionHead}>
                  <span>규격 선택</span>
                  <span className={styles.optionNote}>규격·수량·식재에 따라 견적</span>
                </div>
                <table className={styles.optionTable}>
                  <thead>
                    <tr>
                      <th>규격</th>
                      <th>수고</th>
                      <th>가격</th>
                    </tr>
                  </thead>
                  <tbody>
                    {product.options!.map((o) => (
                      <tr key={o.spec}>
                        <td>{o.spec}</td>
                        <td>{o.height}</td>
                        <td className={styles.optPrice}>{priceLabel(o.price)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <>
                <div className={styles.priceRow}>
                  <span className={`${styles.price} tnum`}>{priceLabel(product.price)}</span>
                  {isQuote && (
                    <span className={styles.priceNote}>규격·수량·식재에 따라 달라집니다</span>
                  )}
                </div>
                <table className={styles.specs}>
                  <tbody>
                    {specs.map(([k, v]) => (
                      <tr key={k}>
                        <th scope="row">{k}</th>
                        <td>{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </>
            )}

            <div className={styles.actions}>
              {isQuote ? (
                <Link to={quoteHref} className="btn btn-blossom">
                  견적 문의하기 <ArrowRight width={18} height={18} />
                </Link>
              ) : (
                <a
                  href={business.smartStore}
                  className={`btn btn-primary ${soldOut ? styles.disabled : ''}`}
                  aria-disabled={soldOut}
                >
                  {soldOut ? '품절' : '스토어에서 구매하기'}
                </a>
              )}
              {isQuote ? (
                telDigits && (
                  <a href={`tel:${telDigits}`} className="btn btn-ghost">
                    전화 문의
                  </a>
                )
              ) : (
                <Link to={quoteHref} className="btn btn-ghost">
                  견적·문의하기
                </Link>
              )}
            </div>
            <p className={styles.notice}>
              ※ 결제는 네이버 스마트스토어에서 진행됩니다. 대형목·대량 분양은 견적 문의를 이용해
              주세요.
            </p>
          </div>
        </div>

        {/* 상품 이야기 */}
        <div className={styles.block}>
          <h2 className={styles.blockTitle}>
            <Blossom size={22} /> 상품 이야기
          </h2>
          <p className={styles.story}>{product.description}</p>

          <div className={styles.storyHero}>
            <IlloBloomHero />
          </div>

          {speciesStory.map((s, i) => {
            const Illo = storyIllos[i % storyIllos.length]
            return (
              <div key={s.title} className={`${styles.featureRow} ${i % 2 ? styles.flip : ''}`}>
                <div className={styles.featImg}>
                  <Illo />
                </div>
                <div className={styles.featText}>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              </div>
            )
          })}

          <ul className={styles.featChips}>
            {speciesFeatures.map((f) => (
              <li key={f.label}>
                <span>{f.label}</span>
                <strong>{f.value}</strong>
              </li>
            ))}
          </ul>
        </div>

        {/* 배송·출고 안내 */}
        <div className={styles.block}>
          <h2 className={styles.blockTitle}>
            <TruckIcon width={22} height={22} /> 배송 · 출고 안내
          </h2>
          <ul className={styles.shipMethods}>
            {shippingInfo.methods.map((m) => (
              <li key={m.label}>
                <span className={styles.shipLabel}>{m.label}</span>
                <span>{m.value}</span>
              </li>
            ))}
          </ul>

          <ol className={styles.deliverySteps}>
            {deliverySteps.map((d) => {
              const Ico = deliveryIcons[(d.step - 1) % deliveryIcons.length]
              return (
                <li key={d.step}>
                  <span className={styles.deliveryIcon}>
                    <Ico />
                  </span>
                  <strong>
                    {d.step}. {d.title}
                  </strong>
                  <p>{d.desc}</p>
                </li>
              )
            })}
          </ol>

          <ul className={styles.shipNotes}>
            {shippingInfo.notes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>

        {/* 식재 가이드 */}
        <div className={styles.block}>
          <h2 className={styles.blockTitle}>
            <SproutIcon width={22} height={22} /> 식재 가이드
          </h2>
          <p className={styles.blockLead}>
            나무만 파는 것이 아니라, 잘 자라도록 심는 법과 관리 노하우까지 함께 알려드립니다.
          </p>
          <ol className={styles.guideGrid}>
            {guide.map((g) => {
              const Illo = guideIllustrations[(g.step - 1) % guideIllustrations.length]
              return (
                <li key={g.step} className={styles.guideStep}>
                  <Illo />
                  <div className={styles.guideBody}>
                    <span className={styles.guideNum}>{g.step}</span>
                    <strong>{g.title}</strong>
                    <p>{g.desc}</p>
                  </div>
                </li>
              )
            })}
          </ol>

          <h3 className={styles.subTitle}>심은 뒤 관리 팁</h3>
          <div className={styles.careTips}>
            {careTips.map((c) => (
              <div key={c.title} className={styles.careCard}>
                <strong>{c.title}</strong>
                <p>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 구매 후기 (스마트스토어 연동 예정) */}
        <div className={styles.block}>
          <h2 className={styles.blockTitle}>
            <Blossom size={22} /> 구매 후기
          </h2>
          <div className={styles.reviewNotice}>
            <p>실제 구매 후기는 네이버 스마트스토어에서 확인하실 수 있습니다.</p>
            {hasStore ? (
              <a href={business.smartStore} target="_blank" rel="noreferrer" className="btn btn-primary">
                스토어 후기 보기 <ArrowRight width={16} height={16} />
              </a>
            ) : (
              <span className={styles.reviewSoon}>스마트스토어 개설 후 연동 예정</span>
            )}
          </div>
        </div>

        {/* 관련 상품 */}
        {related.length > 0 && (
          <div className={styles.block}>
            <h2 className={styles.blockTitle}>같은 카테고리의 다른 상품</h2>
            <ul className={styles.relatedGrid}>
              {related.map((p, i) => (
                <li key={p.id}>
                  <Link to={`/products/${p.id}`} className={styles.relatedCard}>
                    <Placeholder label="" ratio="4 / 3" seed={i + 9} />
                    <strong>{p.name}</strong>
                    <span className="tnum">{priceLabel(p.price)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* 문의 CTA */}
        <div className={styles.contactCta}>
          <div>
            <h2>궁금한 점이 있으신가요?</h2>
            <p>규격·수량·식재 상담을 편한 방법으로 문의해 주세요.</p>
          </div>
          <div className={styles.ctaBtns}>
            {business.kakaoChannel !== '#' && (
              <a
                href={business.kakaoChannel}
                target="_blank"
                rel="noreferrer"
                className={`btn ${styles.kakao}`}
              >
                <ChatIcon width={18} height={18} /> 카카오톡
              </a>
            )}
            <a href={`sms:${telDigits}`} className="btn btn-ghost">
              <SmsIcon width={18} height={18} /> 문자
            </a>
            <a href={`tel:${telDigits}`} className="btn btn-primary">
              <PhoneIcon width={18} height={18} /> 전화
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
