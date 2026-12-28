import { Link } from 'react-router-dom'
import PageBanner from '../components/PageBanner'
import { img, storeUrl } from '../data/site'

/**
 * 나무구매. 스마트스토어 주소(site.ts의 smartStore)를 넣기 전까지 보이는 안내 화면.
 * 주소를 넣으면 상단 메뉴는 스토어로 바로 가고, 이 화면의 버튼도 살아난다.
 */
export default function Shop() {
  return (
    <>
      <PageBanner title="나무구매" lead="묘목은 스마트스토어에서, 큰 나무는 상담으로 만나 보세요." image="shop" />
      <section className="rn-sec">
        <div className="shop">
          <article>
            <img src={img('svc-sapling')} alt="" />
            <div>
              <h2>택배로 받는 묘목</h2>
              <p>
                집에서 직접 심을 수 있는 크기의 묘목입니다. 네이버 스마트스토어에서{' '}
                {storeUrl ? '주문과 결제를 하실 수 있습니다.' : '주문하실 수 있도록 준비하고 있습니다.'}
              </p>
              {storeUrl ? (
                <a href={storeUrl} className="rn-btn" target="_blank" rel="noreferrer">
                  스마트스토어에서 구매하기
                </a>
              ) : (
                <span className="soon">스마트스토어 준비 중</span>
              )}
            </div>
          </article>
          <article>
            <img src={img('svc-tree')} alt="" />
            <div>
              <h2>마당에 심는 큰 나무</h2>
              <p>크기와 모양, 심을 자리에 따라 운반과 식재 방법이 달라집니다. 상담으로 알맞은 나무와 비용을 안내해 드립니다.</p>
              <Link to="/contact" className="rn-btn">
                큰 나무 상담하기
              </Link>
            </div>
          </article>
        </div>
      </section>
    </>
  )
}
