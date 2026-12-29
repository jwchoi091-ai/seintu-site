/** 묘목 심는 순서 그림. 홈페이지 색(짙은 녹색·황토색)만 쓴 선 그림 */
import type { ReactNode } from 'react'

function Scene({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 240 160" fill="none" stroke="var(--rn-pine)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="240" height="160" fill="var(--rn-tint)" stroke="none" />
      {children}
    </svg>
  )
}

const soil = 'var(--rn-accent-soft)'

/** 구덩이와 삽 */
const Dig = () => (
  <Scene>
    <path d="M0 104h66c4 30 18 40 48 40s44-10 48-40h78v56H0z" fill={soil} stroke="none" />
    <path d="M0 104h66c4 30 18 40 48 40s44-10 48-40h78" />
    <path d="M176 104c6-18 40-18 48 0" fill={soil} />
    <path d="M136 22 114 84M126 18l20 8" />
    <path d="m103 80 22 8-8 24c-10 2-20-4-22-10z" fill="#fff" />
  </Scene>
)

/** 뿌리를 다듬는 묘목과 가위 */
const Trim = () => (
  <Scene>
    <path d="M96 18v84M96 48l18-16M96 64 76 46" />
    <path d="M90 84h12M90 91h12" stroke="var(--rn-accent)" strokeWidth="4" />
    <path d="M96 102c-4 14-20 16-28 32M96 102c0 16-4 24-4 38M96 102c4 14 16 18 26 30" />
    <path d="m128 136 44-30M130 116l42 18" />
    <circle cx="182" cy="100" r="11" fill="#fff" />
    <circle cx="183" cy="139" r="11" fill="#fff" />
  </Scene>
)

/** 접목 부위(황토색 띠)가 땅 바로 위로 보이게 심은 묘목 */
const Plant = () => (
  <Scene>
    <path d="M0 104h240v56H0z" fill={soil} stroke="none" />
    <path d="M0 104h240" />
    <path d="M120 16v94M120 46l20-17M120 64 98 45M120 78l16-12" />
    <path d="M120 110c-6 10-20 12-28 24M120 110v32M120 110c6 10 20 12 28 24" />
    <path d="M112 90h16M112 97h16" stroke="var(--rn-accent)" strokeWidth="4" />
    <path d="M62 60v28M54 80l8 9 8-9M178 60v28M170 80l8 9 8-9" stroke="var(--rn-accent)" />
  </Scene>
)

/** 둘레에 둑을 쌓고 물 주기 */
const Water = () => (
  <Scene>
    <path d="M0 112h240v48H0z" fill={soil} stroke="none" />
    <path d="M0 112h38c6-14 20-14 26 0h72c6-14 20-14 26 0h78" fill={soil} />
    <path d="M100 18v92M100 46l18-16M100 64 80 46" />
    <path d="M176 34h38v34h-38zM176 60l-26-22M182 34c0-16 26-16 26 0" fill="#fff" />
    <path d="m146 50-3 8M138 62l-3 8M150 66l-3 8M136 82l-3 8" stroke="var(--rn-accent)" />
  </Scene>
)

export const plantingDrawings = [Dig, Trim, Plant, Water] as const
