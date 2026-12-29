/**
 * 사이트 전역 콘텐츠 (단일 출처)
 * 모든 문구·수치는 ABOUT 문서에서 가져옴. 페이지/컴포넌트는 이 파일만 참조한다.
 * 추후 스마트스토어·앱 연동 시에도 이 데이터를 공유 소스로 사용한다.
 */

export const brand = {
  /** 이름은 프로젝트 맨 위 .env 파일의 VITE_BRAND_NAME 한 줄에서 바꾼다  */
  name: import.meta.env.VITE_BRAND_NAME as string,
  tagline: '충남 계룡 · 수사해당 꽃나무',
  // 한 줄 포지셔닝
  positioning:
    '언젠가 고향에 돌아가 살고 싶다던 엄마의 꿈을 이루기 위해, 엄마가 좋아하는 꽃나무 수사해당화를 고향 땅에 심어 가꾸는 농장입니다.',
  email: 'jwchoi091@gmail.com',
  reference: 'https://www.danong.co.kr/index.html',
} as const

/**
 * 사업자 정보 (푸터 법적 표시용)
 * 빈칸('')이면 화면에 '준비 중'으로 표시된다. 가짜 값을 넣지 말고, 확정되면 실제 값을 입력한다.
 */
export const business = {
  company: brand.name,
  owner: '', // 대표자명
  bizNo: '', // 사업자등록번호
  mailOrderNo: '', // 통신판매업 신고번호
  address: '충남 계룡시', // 상세 주소 확정 후 교체
  tel: '', // 예: '010-1234-5678'
  smartStore: '#', // 네이버 스마트스토어 URL (개설 후 교체)
  kakaoChannel: '#', // 카카오톡 채널 URL (개설 후 교체)
  naverBlog: 'https://blog.naver.com/momsdream_treefarm', // 네이버 블로그 (주소 바뀌면 이 한 줄만 교체)
} as const

/** 상단 주메뉴. 묘목 상품(/products)·앨범·일정·공지 화면은 남아 있고 메뉴에서만 뺐다. */
export interface NavItem {
  label: string
  href: string
  children?: { label: string; href: string }[]
}

export const mainNav: NavItem[] = [
  { label: '홈', href: '/' },
  { label: '회사소개', href: '/about' },
  { label: '수목구매', href: '/shop' }, // smartStore 주소를 넣으면 스마트스토어로 바로 연결
  { label: '식재사례', href: '/cases' },
  { label: '블로그', href: '/blog' },
  { label: '동영상', href: '/videos' },
  { label: '시공 및 식재 상담', href: '/contact' },
]

/** 스마트스토어 주소. 아직 없으면 빈 값 */
export const storeUrl = (business.smartStore as string) === '#' ? '' : business.smartStore

/** 상품 카테고리 (R = 근원 규격 등급) */
export interface ProductCategory {
  /** 필터 식별자 (URL ?cat= 값) */
  slug: string
  label: string
  desc: string
  featured?: boolean
}

export const productCategories: ProductCategory[] = [
  { slug: 'all', label: '전체보기', desc: '농장의 모든 수사해당화', featured: true },
  { slug: 'r10', label: 'R10점 이상', desc: '대형 조경수급 성목' },
  { slug: 'r8', label: 'R8 ~ R10', desc: '풍성한 수형의 중대형목' },
  { slug: 'r5', label: 'R5 ~ R7', desc: '정원·마당에 알맞은 크기' },
  { slug: 'r5under', label: 'R5점 미만', desc: '입문용·소형 묘목' },
  { slug: 'single', label: '외목대', desc: '곧은 외줄기 단정한 수형' },
  { slug: 'multi', label: '다간', desc: '여러 줄기 자연스러운 수형' },
  { slug: 'supplies', label: '원예자재', desc: '식재·관리에 필요한 자재' },
]

/**
 * 상품 (더미 데이터)
 * ⚠️ 사진·가격·재고는 예시값. 추후 실제 데이터로 교체하고, 파트 5에서 구글 시트와 연동.
 * price: null = 견적 문의 상품 (대형목 등)
 */
/** 규격 옵션 (대형목 대표상품의 규격별 표) */
export interface ProductOption {
  spec: string // 규격 (예: R9, R11)
  height: string // 수고
  stock: number
  price: number | null // null = 견적
}

export interface Product {
  id: string
  name: string
  /** ProductCategory.slug 참조 */
  category: string
  grade: string // 근원 규격 (예: R12)
  form: string // 수형 (외목대 / 다간 등)
  height: string // 수고
  price: number | null // null = 견적
  stock: number
  status: '판매중' | '예약분양' | '품절'
  summary: string
  description: string
  /** 출고시기 */
  release?: '즉시출고' | '예약분양'
  /** 원산지 */
  origin?: string
  /** 규격 옵션표 (있으면 대표상품으로 규격별 선택 표시) */
  options?: ProductOption[]
  /** 뿌리 채로 나오는 1년생 묘목 여부 (분 없음) — 식재 가이드가 묘목용으로 바뀜 */
  bareRoot?: boolean
}

export const products: Product[] = [
  {
    id: 'r12-jogyeong',
    name: '수사해당화 조경수급 성목 (규격 선택)',
    category: 'r10',
    grade: 'R9~R12',
    form: '외목대·다간',
    height: '약 2.4~3.0m',
    price: null,
    stock: 21,
    status: '판매중',
    release: '예약분양',
    origin: '국내산 · 농장 직송',
    summary: '대형 조경 현장에 어울리는 풍성한 수형의 성목입니다. 원하시는 규격을 골라 견적을 문의하세요.',
    description:
      '오랜 기간 농장에서 정성껏 가꾼 대형 조경수급 수사해당화입니다. 관공서·공원·전원주택 조경에 적합하며, 식재 및 운반은 별도 견적으로 협의합니다.',
    options: [
      { spec: 'R9 외목대', height: '약 2.4m', stock: 6, price: null },
      { spec: 'R11 다간', height: '약 2.8m', stock: 5, price: null },
      { spec: 'R12 외목대', height: '약 3.0m', stock: 8, price: null },
      { spec: 'R12 다간(특)', height: '약 3.2m', stock: 2, price: null },
    ],
  },
  {
    id: 'r11-dagan',
    name: '수사해당화 R11 다간목',
    category: 'r10',
    grade: 'R11',
    form: '다간',
    height: '약 2.8m',
    price: null,
    stock: 5,
    status: '판매중',
    summary: '여러 줄기가 자연스럽게 뻗은 다간 성목.',
    description:
      '자연스러운 다간 수형으로 정원의 중심목으로 손색이 없습니다. 봄철 만개 시 풍성한 꽃을 감상할 수 있습니다.',
  },
  {
    id: 'r9-jeongwon',
    name: '수사해당화 R9 정원목',
    category: 'r8',
    grade: 'R9',
    form: '외목대',
    height: '약 2.4m',
    price: 180000,
    stock: 14,
    status: '판매중',
    release: '즉시출고',
    origin: '국내산 · 농장 직송',
    summary: '마당·정원에 알맞은 균형 잡힌 중대형목.',
    description:
      '전원주택 마당이나 정원에 알맞은 크기의 수사해당화입니다. 단정한 외목대 수형으로 어디에 심어도 잘 어울립니다.',
  },
  {
    id: 'r8-dagan',
    name: '수사해당화 R8 다간목',
    category: 'r8',
    grade: 'R8',
    form: '다간',
    height: '약 2.2m',
    price: 160000,
    stock: 11,
    status: '판매중',
    summary: '풍성한 수형의 다간 중대형목.',
    description: '여러 줄기가 어우러져 볼륨감 있는 수형을 자랑합니다. 식재 후 관리가 비교적 수월합니다.',
  },
  {
    id: 'r6-madang',
    name: '수사해당화 R6 마당목',
    category: 'r5',
    grade: 'R6',
    form: '외목대',
    height: '약 1.8m',
    price: 90000,
    stock: 22,
    status: '판매중',
    release: '즉시출고',
    origin: '국내산 · 농장 직송',
    summary: '작은 마당에도 부담 없는 인기 규격.',
    description:
      '가장 많이 찾는 규격으로, 작은 마당이나 텃밭 가장자리에 심기 좋습니다. 가성비가 뛰어납니다.',
  },
  {
    id: 'r5-multi',
    name: '수사해당화 R5 다간 묘목',
    category: 'r5',
    grade: 'R5',
    form: '다간',
    height: '약 1.6m',
    price: 70000,
    stock: 30,
    status: '판매중',
    release: '즉시출고',
    origin: '국내산 · 농장 직송',
    summary: '입문용으로 적당한 다간 묘목.',
    description: '처음 수사해당화를 키워보는 분께 추천하는 다간 묘목입니다.',
  },
  {
    id: 'r1-myomok',
    name: '수사해당화 R1 접목 1년생 묘목',
    category: 'r5under',
    grade: 'R1',
    form: '접목 1년생',
    height: '1.5m로 잘라 발송',
    price: 10000,
    stock: 60,
    status: '판매중',
    release: '즉시출고',
    origin: '국내산 · 농장 직송',
    bareRoot: true,
    summary: '분 없이 뿌리 채로 나오는 1년생 접목 묘목. 부담 없이 시작하는 입문용입니다.',
    description:
      '접목한 지 1년 된 어린 묘목으로, 분(흙덩이) 없이 뿌리 채로 보내드립니다. 값이 저렴해 여러 그루를 심거나 처음 키워보시는 분께 좋습니다. 뿌리가 마르지 않게 받은 즉시 심어 주세요.',
  },
  {
    id: 'r3-myomok',
    name: '수사해당화 R3 분달이',
    category: 'r5under',
    grade: 'R3',
    form: '외목대',
    height: '약 1.2m',
    price: 35000,
    stock: 0,
    status: '품절',
    summary: '소형 분달이 (다음 시즌 예약).',
    description:
      '가장 작은 규격의 분달이(뿌리분 포함)입니다. 현재 재고가 소진되어 다음 식재 시즌 예약 분양으로 진행됩니다.',
  },
  {
    id: 'spring-reserve',
    name: '봄 식재 예약 분양 (R5~R7 모둠)',
    category: 'r5',
    grade: 'R5~R7',
    form: '혼합',
    height: '1.6~2.0m',
    price: null,
    stock: 40,
    status: '예약분양',
    summary: '봄 식재 시즌 사전 예약 상품.',
    description:
      '봄 식재 시즌에 맞춰 미리 예약받는 모둠 상품입니다. 규격·수량은 상담을 통해 조정합니다.',
  },
  {
    id: 'supply-stake',
    name: '지주대 세트 (식재 자재)',
    category: 'supplies',
    grade: '-',
    form: '-',
    height: '-',
    price: 12000,
    stock: 120,
    status: '판매중',
    summary: '식재 시 나무를 지지하는 지주대 세트.',
    description: '갓 심은 나무가 뿌리내릴 때까지 지지해 주는 지주대 세트입니다.',
  },
  {
    id: 'supply-soil',
    name: '상토·영양제 패키지',
    category: 'supplies',
    grade: '-',
    form: '-',
    height: '-',
    price: 18000,
    stock: 85,
    status: '판매중',
    summary: '식재·활착을 돕는 상토와 영양제.',
    description: '식재 직후 활착을 돕는 상토와 영양제를 묶은 패키지입니다.',
  },
]

/**
 * 농장 일정 (달력용 더미 데이터)
 * ⚠️ month/day만 저장하고 연도는 화면에서 '올해'로 적용 → 매년 그대로 노출.
 * 실제 일정은 추후 교체.
 */
export interface FarmEvent {
  month: number // 1~12
  day: number
  title: string
  desc: string
  /** 일정 유형 (색 구분) */
  type: '식재' | '교육' | '개방' | '출고'
}

export const farmEvents: FarmEvent[] = [
  { month: 3, day: 2, title: '봄 식재 시즌 시작', desc: '예약 분양 출고 개시', type: '출고' },
  { month: 3, day: 15, title: '정원 식재 적기', desc: '봄 식재 권장 기간 시작', type: '식재' },
  { month: 3, day: 23, title: '소형목 출고일', desc: 'R5~R7 모둠 출고', type: '출고' },
  { month: 4, day: 10, title: '수사해당화 만개 · 농장 개방', desc: '꽃이 가득 핀 농장 방문 가능', type: '개방' },
  { month: 4, day: 20, title: '주말 농장 개방', desc: '사전 예약 방문', type: '개방' },
  { month: 5, day: 11, title: '식재 교육 (초급)', desc: '심는 법·물 주기·지주대 실습', type: '교육' },
  { month: 5, day: 25, title: '식재 교육 (중급)', desc: '수형 관리·전정 실습', type: '교육' },
  { month: 6, day: 7, title: '여름 관리 안내', desc: '병해충·가지 정리 요령 교육', type: '교육' },
  { month: 10, day: 5, title: '가을 식재 시즌', desc: '가을 식재 적기 시작', type: '식재' },
  { month: 10, day: 19, title: '다음 봄 예약 접수', desc: '예약 분양 신청 시작', type: '출고' },
  { month: 11, day: 8, title: '대형목 굴취·납품', desc: '조경 납품용 대형 성목 출고', type: '출고' },
  { month: 11, day: 22, title: '월동 관리 교육', desc: '겨울나기 준비 안내', type: '교육' },
]

/** 숫자로 보는 신뢰 */
export interface Stat {
  value: number
  unit: string
  label: string
  /** 표시할 때 이 단위로 내림 (예: 1000 → 15200을 15000으로 표기) */
  roundTo: number
  /** '그 이상'을 뜻하는 '+' 표기 여부 */
  plus?: boolean
}

export const stats: Stat[] = [
  { value: 20000, unit: '주', label: '보유 나무', roundTo: 1000, plus: true },
  { value: 15000, unit: '주', label: '식재 이력', roundTo: 1000, plus: true },
  { value: 200, unit: '명', label: '누적 교육 인원', roundTo: 100, plus: true },
]

/** 통계 표시값 — roundTo 단위로 내림한 숫자 (예: 15200 → 15000) */
export const flooredStat = (s: Stat) => Math.floor(s.value / s.roundTo) * s.roundTo

/** 콘텐츠 미리보기 (앨범 / 블로그 / 농장 일정) */
export interface ContentLink {
  eyebrow: string
  title: string
  desc: string
  href: string
}

export const contentLinks: ContentLink[] = [
  {
    eyebrow: '앨범',
    title: '농장과 식재 현장의 기록',
    desc: '농장·식재 현장·교육 현장의 사진을 모았습니다. 계절마다 달라지는 수사해당화를 만나보세요.',
    href: '/album',
  },
  {
    eyebrow: '블로그',
    title: '카탈로그 · 농장블로그',
    desc: '규격별 카탈로그와 농장 일상, 재배 노하우를 글로 정리해 공유합니다.',
    href: '/blog',
  },
  {
    eyebrow: '농장 일정',
    title: '월별 식재 · 교육 일정',
    desc: '월별 농장의 식재 일정과 교육 일정을 한눈에 확인하고 미리 신청할 수 있습니다.',
    href: '/schedule',
  },
]

/**
 * 배송·출고 안내 (상품 상세 공용)
 * ⚠️ 더미 문구 — 실제 배송 정책 확정 후 교체.
 */
export const shippingInfo = {
  methods: [
    { label: '소형·묘목', value: '택배 배송' },
    { label: '중·대형목', value: '화물·용달 (크기·지역별 차등)' },
  ],
  notes: [
    '대형목 운반·하차·식재는 별도 견적으로 협의합니다.',
    '즉시출고 상품은 결제 확인 후 순차 발송, 예약분양은 식재 시즌에 맞춰 출고됩니다.',
  ],
} as const

/** 식재 가이드 (상품 상세 공용) — 심는 법 스텝 */
export interface PlantingStep {
  step: number
  title: string
  desc: string
}

export const plantingGuide: PlantingStep[] = [
  { step: 1, title: '구덩이 파기', desc: '뿌리분보다 1.5~2배 넓고 깊게 파고, 바닥을 부드럽게 풀어 줍니다.' },
  { step: 2, title: '심고 흙 채우기', desc: '나무를 곧게 세운 뒤 흙을 채우고, 뿌리 사이 빈 공간이 없게 눌러 줍니다.' },
  { step: 3, title: '물집 만들고 물주기', desc: '둘레에 흙 둑을 쌓아 물집을 만들고, 첫 물은 충분히 흠뻑 줍니다.' },
  { step: 4, title: '지주대 고정', desc: '바람에 흔들리지 않도록 지주대를 세워 묶고, 활착까지 주기적으로 관리합니다.' },
]

/** 1년생 묘목(뿌리 채) 식재 가이드 — bareRoot 상품에 사용 */
export const plantingGuideSeedling: PlantingStep[] = [
  { step: 1, title: '구덩이 파기', desc: '뿌리를 펴서 넣을 만큼 넉넉히 파고, 바닥을 부드럽게 풀어 줍니다.' },
  { step: 2, title: '접목 테이프 제거 및 뿌리 정리', desc: '접목 부위의 테이프를 벗겨 내고, 상하거나 부러진 뿌리 끝을 전지가위로 정리합니다.' },
  { step: 3, title: '심고 흙 채우기', desc: '묘목을 곧게 세우고 접목 부위가 땅 바로 위로 보이는 깊이로 심은 뒤, 뿌리 사이 빈 공간이 없게 흙을 채워 눌러 줍니다.' },
  { step: 4, title: '물 흠뻑 주기', desc: '둘레에 물집을 만들고 첫 물을 충분히 흠뻑 줍니다. 이후 관리는 일반 나무와 같습니다.' },
]

/** 수사해당화 특징 요약 (상품 상세 공용) */
export const speciesFeatures: { label: string; value: string }[] = [
  { label: '개화 시기', value: '4~5월' },
  { label: '수형', value: '외목대 · 다간' },
  { label: '환경', value: '양지 · 반양지' },
  { label: '특성', value: '낙엽활엽 소교목' },
  { label: '내한성', value: '강함 · 전국 식재' },
  { label: '용도', value: '정원수 · 조경수' },
]

/** 상품 이야기 리치 블록 (상품 상세 공용) — 이미지와 번갈아 배치 */
export interface StoryBlock {
  title: string
  desc: string
}

export const speciesStory: StoryBlock[] = [
  {
    title: '봄이면 온 가지에 분홍 꽃',
    desc: '수사해당화는 4~5월이면 늘어진 가지마다 연분홍 꽃이 폭포처럼 피어납니다. 만개한 나무 한 그루가 마당 전체의 분위기를 바꿉니다. 꽃이 진 뒤에도 단정한 잎과 수형으로 사계절 보기 좋습니다.',
  },
  {
    title: '정직하게 분류한 규격',
    desc: '근원경(R)과 수고·수형을 실측해 있는 그대로 안내합니다. 사진과 규격이 다르지 않도록 농장에서 직접 확인하고 보내드립니다. 처음 심는 분께는 환경에 맞는 규격을 함께 골라 드립니다.',
  },
  {
    title: '심는 곳을 가리지 않는 수형',
    desc: '외목대는 곧고 단정하게, 다간은 여러 줄기로 풍성하게 — 마당·정원·전원주택·조경 현장 어디에 심어도 잘 어울립니다. 작은 묘목부터 대형 조경수급 성목까지 폭넓게 준비되어 있습니다.',
  },
]

/** 배송 과정 (상품 상세 공용) */
export const deliverySteps: { step: number; title: string; desc: string }[] = [
  { step: 1, title: '주문·견적 확인', desc: '스토어 주문 또는 견적 상담으로 규격·수량을 확정합니다.' },
  { step: 2, title: '굴취·분뜨기', desc: '출고 직전 농장에서 뿌리분을 정성껏 떠서 준비합니다.' },
  { step: 3, title: '포장·상차', desc: '가지와 뿌리분이 상하지 않게 포장해 상차합니다.' },
  { step: 4, title: '배송', desc: '소형은 택배, 대형목은 화물·용달로 안전하게 보냅니다.' },
  { step: 5, title: '수령·식재', desc: '받으신 뒤 되도록 빠르게 식재하고 물을 충분히 줍니다.' },
]

/** 심은 뒤 관리 팁 (상품 상세 공용) */
export const careTips: { title: string; desc: string }[] = [
  { title: '물주기', desc: '심은 직후 한 달은 흙이 마르지 않게, 이후 여름 가뭄철엔 주 1~2회 흠뻑 줍니다.' },
  { title: '거름·전정', desc: '이른 봄에 밑거름을 주고, 꽃이 진 뒤 웃자란 가지를 정리하면 수형이 좋아집니다.' },
  { title: '월동', desc: '첫 겨울은 뿌리 주변을 짚·낙엽으로 멀칭해 보온하면 활착에 도움이 됩니다.' },
]

/** 자주 묻는 질문 (문의 페이지) — 사장님이 이 배열만 고치면 됨 */
export interface Faq {
  q: string
  a: string
}

export const faqs: Faq[] = [
  {
    q: '나무는 어떻게 배송되나요?',
    a: '묘목은 택배로 보내 드리며, 5주 이상 구매하실 수 있고 배송비는 20주마다 10,000원입니다(20주까지 10,000원, 21~40주 20,000원). 큰 나무는 화물차로 운반하며, 크기와 지역에 따라 비용이 달라 상담할 때 안내해 드립니다.',
  },
  {
    q: '규격의 R은 무슨 뜻인가요?',
    a: 'R은 근원경(나무 밑둥의 지름)을 뜻합니다. 예를 들어 R8은 밑둥 지름이 약 8cm라는 의미로, 숫자가 클수록 더 크고 성숙한 나무입니다. 같은 년생이라도 자란 정도에 따라 R이 다를 수 있어, 실제 측정값으로 안내합니다.',
  },
  {
    q: '심는 것(식재 시공)도 해주시나요?',
    a: '대형목은 굴취·운반·식재까지 협의해 진행할 수 있습니다. 현장 조건에 따라 비용이 달라지므로 상담 신청에서 "나무 심기(식재)"를 선택해 상담해 주세요.',
  },
  {
    q: '농장에 방문해서 직접 보고 살 수 있나요?',
    a: '방문 전에 상담 신청을 남겨 주시면 가능한 날짜를 안내해 드립니다.',
  },
  {
    q: '결제는 어디서 하나요?',
    a: '택배로 보내는 묘목은 네이버 스마트스토어에서 결제하실 수 있도록 준비하고 있습니다. 큰 나무와 식재는 상담 후 협의해 진행합니다.',
  },
  {
    q: '나무 상태가 좋지 않으면 교환되나요?',
    a: '도착 후 3일 이내에 나무 상태를 사진으로 보내 주시면 상담 후 교환해 드립니다.',
  },
  {
    q: '심은 뒤 관리가 어렵지 않나요?',
    a: '식재 방법과 물 주기·지주대 설치 등 기본 관리법을 함께 안내해 드립니다. 교육이나 관리 상담이 필요하시면 문의 내용에 적어 주세요.',
  },
]

/** 히어로 하단 공지 티커 */
export const notices: string[] = [
  '봄 식재 시즌 수사해당화 묘목 예약 분양 안내',
  'R규격별 재고 현황이 업데이트되었습니다',
  '농장 식재 교육 일정은 [농장 일정]에서 확인하세요',
]

/* =========================================================
   2026-12 개편 화면 데이터 (홈 · 회사소개 · 식재사례 · 동영상)
   사진은 public/images 폴더의 임시 무료 사진. 출처는 photoCredits.json
   ========================================================= */

/** public/images 안의 사진 주소 */
export const img = (name: string) => `${import.meta.env.BASE_URL}images/${name}.jpg`

export const heroSlides = [
  { image: 'hero-blossom', title: '꽃나무를 직접 키우는 농장', desc: '충남 계룡에서 수사해당을 중심으로 꽃나무를 키웁니다.' },
  { image: 'hero-house', title: '마당에 봄을 심어 드립니다', desc: '심을 자리에 맞는 나무를 고르고, 식재까지 상담해 드립니다.' },
  { image: 'hero-garden', title: '심은 뒤가 더 중요합니다', desc: '물주기부터 가지 정리까지, 관리 방법을 함께 안내합니다.' },
]

export interface Service {
  title: string
  desc: string
  image: string
  group: '나무' | '교육' | '조경'
  /** 아직 시작하지 않은 사업. 화면에 '준비 중'으로 표시 */
  preparing?: boolean
}

export const services: Service[] = [
  { title: '묘목 생산·유통', group: '나무', image: 'svc-sapling', desc: '수사해당을 비롯한 꽃나무 묘목을 농장에서 직접 키웁니다.' },
  { title: '성목 유통', group: '나무', image: 'svc-tree', desc: '마당과 정원에 바로 심을 수 있는 큰 나무를 안내합니다.' },
  { title: '수목 관리 교육·컨설팅', group: '교육', image: 'svc-edu', desc: '심는 법, 물주기, 가지치기처럼 꼭 필요한 관리법을 알려 드립니다.' },
  { title: '수목 식재', group: '조경', image: 'svc-planting', desc: '햇빛과 흙, 자리의 크기를 살펴 알맞은 나무를 심습니다.' },
  { title: '정기 관리', group: '조경', image: 'svc-care', desc: '계절에 맞춰 나무 상태를 살피고 가지와 거름을 관리합니다.' },
  { title: '조경 설계', group: '조경', image: 'svc-design', preparing: true, desc: '꽃나무가 돋보이는 마당의 배치를 계획합니다.' },
  { title: '조경 시공', group: '조경', image: 'svc-build', preparing: true, desc: '설계부터 공사까지 한 곳에서 맡을 수 있도록 준비하고 있습니다.' },
]

export const caseKinds = ['단독주택', '전원주택', '상가·공공'] as const

export interface PlantingCase {
  id: string
  title: string
  kind: (typeof caseKinds)[number]
  image: string
  /** 심은 나무 · 지역 · 시기. 비워 두면 '작성 예정'으로 표시 */
  trees?: string
  region?: string
  date?: string
  story?: string
  /** 심기 전 · 심는 중 · 완성 사진 이름을 순서대로 */
  photos?: string[]
  /** 실제 사례가 아닌 예시. 실제 사진으로 바꾸면 이 줄을 지운다 */
  sample?: boolean
}

export const cases: PlantingCase[] = [
  { id: 'front-yard', title: '집 앞마당의 큰 꽃나무', kind: '단독주택', image: 'case-1', sample: true },
  { id: 'hanok-wall', title: '한옥 담장 너머 꽃나무', kind: '단독주택', image: 'case-2', sample: true },
  { id: 'gate-arch', title: '대문 앞에 드리운 꽃그늘', kind: '단독주택', image: 'case-3', sample: true },
  { id: 'lawn-border', title: '잔디 마당과 꽃 화단', kind: '전원주택', image: 'case-4', sample: true },
  { id: 'stone-steps', title: '돌계단을 따라 만든 정원', kind: '전원주택', image: 'case-5', sample: true },
  { id: 'long-border', title: '산책로 옆 긴 화단', kind: '상가·공공', image: 'case-6', sample: true },
  { id: 'path-trees', title: '보행로를 따라 심은 나무', kind: '상가·공공', image: 'case-7', sample: true },
  { id: 'small-deck', title: '데크를 놓은 작은 마당', kind: '단독주택', image: 'case-8', sample: true },
  { id: 'wall-flowers', title: '담장을 따라 심은 꽃나무', kind: '전원주택', image: 'case-9', sample: true },
]

export interface Post {
  tag: string
  title: string
  excerpt: string
  image: string
}

/** 글의 본문은 detail.ts의 articles에 있다 (제목이 같아야 연결된다) */
export const posts: Post[] = [
  { tag: '심는 법', title: '새순이 돋기 전에 심는 이유', excerpt: '봄 식재는 언제가 좋은지, 심기 전에 무엇을 준비하는지 정리합니다.', image: 'post-1' },
  { tag: '나무 이야기', title: '수사해당은 어떤 나무인가요?', excerpt: '늘어진 꽃자루에 분홍 꽃이 피는 수사해당의 특징을 소개합니다.', image: 'post-2' },
  { tag: '관리', title: '꽃이 진 뒤 가지치기', excerpt: '다음 해 꽃을 위해 언제, 어디를 자르면 좋은지 알아봅니다.', image: 'post-3' },
  { tag: '농장 소식', title: '농장의 봄 준비', excerpt: '봄 출하를 앞둔 농장의 하루를 사진으로 전합니다.', image: 'post-4' },
]

export interface Video {
  title: string
  desc: string
  image: string
  /** 유튜브 영상 주소의 v= 뒤 글자. 넣으면 화면에서 바로 재생된다 */
  youtubeId?: string
}

/** 세로로 찍은 짧은 영상 (유튜브 쇼츠) */
export const shorts: Video[] = [
  { title: '묘목 포장하는 날', desc: '', image: 'svc-sapling' },
  { title: '수사해당 꽃 가까이 보기', desc: '', image: 'post-2' },
  { title: '가지치기 한 가지만 기억하세요', desc: '', image: 'post-1' },
  { title: '심은 나무에 첫 물 주기', desc: '', image: 'svc-planting' },
]

export const videos: Video[] = [
  { title: '꽃 피는 계절의 농장', desc: '분홍 꽃이 핀 농장 풍경', image: 'video-1' },
  { title: '묘목이 자라는 과정', desc: '농장에서 묘목을 키우는 모습', image: 'video-2' },
  { title: '나무 심는 날', desc: '식재 현장의 처음부터 끝까지', image: 'video-3' },
]

export const consultSteps = [
  { title: '상담 신청', desc: '연락처와 원하시는 내용을 남겨 주세요.' },
  { title: '자리 확인', desc: '사진이나 방문으로 햇빛과 흙, 진입로를 살핍니다.' },
  { title: '나무와 견적 안내', desc: '알맞은 나무와 크기, 비용을 알려 드립니다.' },
  { title: '식재와 관리', desc: '날짜를 정해 심고, 심은 뒤 관리법을 안내합니다.' },
]
