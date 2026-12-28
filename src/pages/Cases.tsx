import { useState } from 'react'
import CaseCard from '../components/CaseCard'
import PageBanner from '../components/PageBanner'
import { caseKinds, cases } from '../data/site'

const tabs = ['전체', ...caseKinds] as const

export default function Cases() {
  const [tab, setTab] = useState<(typeof tabs)[number]>('전체')
  const list = tab === '전체' ? cases : cases.filter((c) => c.kind === tab)
  return (
    <>
      <PageBanner title="식재사례" lead="공간에 맞춰 꽃나무를 심은 모습을 모았습니다." image="case-5" />
      <section className="rn-sec">
        <div className="tabs" role="group" aria-label="공간별로 보기">
          {tabs.map((t) => (
            <button key={t} type="button" aria-pressed={t === tab} onClick={() => setTab(t)}>
              {t}
              {t === '전체' && ` (${cases.length})`}
            </button>
          ))}
        </div>
        {cases.some((c) => c.sample) && (
          <p className="note">지금 보이는 사진은 분위기를 보기 위한 예시이며, 실제 식재사례로 바뀔 예정입니다.</p>
        )}
        <div className="grid3">
          {list.map((c) => (
            <CaseCard key={c.id} item={c} />
          ))}
        </div>
      </section>
    </>
  )
}
