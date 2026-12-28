import PageBanner from '../components/PageBanner'
import credits from '../data/photoCredits.json'

/** 임시 사진의 출처. 저작자 표시 조건(CC BY 2.0)이라 사진을 쓰는 동안은 이 화면을 남겨 둔다. */
export default function Credits() {
  return (
    <>
      <PageBanner title="사진 출처" lead="임시로 사용한 무료 사진의 저작자입니다." image="svc-care" />
      <section className="rn-sec">
        <p className="note">
          모든 사진은 크리에이티브 커먼즈 저작자표시 2.0(CC BY 2.0) 조건으로 공개된 사진이며, 크기를 줄여
          사용했습니다. 실제 농장과 식재 현장의 사진이 아닙니다.
        </p>
        <ul className="credits">
          {credits.map((c) => (
            <li key={c.file}>
              <a href={c.source} target="_blank" rel="noreferrer">
                {c.title || '제목 없음'}
              </a>
              <span>
                {c.author} ·{' '}
                <a href={c.license} target="_blank" rel="noreferrer">
                  CC BY 2.0
                </a>
              </span>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
