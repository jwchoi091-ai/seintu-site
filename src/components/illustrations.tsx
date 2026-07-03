/**
 * 브랜드 일러스트 (인라인 SVG) — 상품 상세 · 가이드용
 * 실사진이 어울리는 자리(상품 대표컷·농장 전경)는 Placeholder를 유지하고,
 * 분위기·설명용 그림은 이 일러스트로 채운다. 색은 브랜드 팔레트 고정값.
 */

/* 팔레트 (global.css 토큰과 동일 계열의 고정값) */
const C = {
  pink1: '#f9cfe0',
  pink2: '#f6bcd4',
  pink3: '#f3a7c6',
  pink4: '#ec87b0',
  bud: '#ef98ba',
  center: '#e0a63a',
  leaf: '#6cc187',
  leafDk: '#4aa268',
  trunk: '#7a5334',
  bgPink: '#fdf1f6',
  bgGreen: '#eef7f0',
  hill: '#d8eede',
  hill2: '#c9e7d3',
  grass: '#9ed3b1',
  soil: '#c9a06b',
  soilDk: '#b08558',
  soilLine: '#8a6238',
  hole: '#6b4a2a',
  holeDk: '#573a20',
  wood: '#b08558',
  steel: '#9aa5a0',
  water: '#a7d8f0',
  waterDk: '#5db3dd',
  ink: '#226b3a',
  mute: '#5c6b62',
  line: '#d2ddd2',
  green: '#3aa65d',
  greenDk: '#2f8f4e',
} as const

const svgProps = (vb: string, label: string) => ({
  viewBox: vb,
  width: '100%',
  style: { display: 'block' } as const,
  xmlns: 'http://www.w3.org/2000/svg',
  role: 'img',
  'aria-label': label,
})

/* 5잎 수사해당화 꽃 (defs 없이 그려 id 충돌 방지) */
function Blossom5({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const rot = [0, 72, 144, 216, 288]
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {rot.map((r) => (
        <ellipse key={r} cx={0} cy={-11} rx={6.6} ry={9.2} transform={`rotate(${r})`} fill={C.pink3} />
      ))}
      {rot.map((r) => (
        <ellipse key={`i${r}`} cx={0} cy={-8} rx={3} ry={4.6} transform={`rotate(${r})`} fill={C.pink4} />
      ))}
      <circle r={4.4} fill={C.center} />
    </g>
  )
}

function Leaf({ x, y, r = 0, s = 1 }: { x: number; y: number; r?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M0 0 Q7 -5 16 0 Q7 5 0 0Z" fill={C.leaf} />
      <path d="M2 0 H14" stroke={C.leafDk} strokeWidth={0.8} fill="none" />
    </g>
  )
}

/* 캡션 필 (가이드 그림 하단 안내문) */
function Caption({ text, w = 190 }: { text: string; w?: number }) {
  return (
    <g>
      <rect x={200 - w / 2} y={258} width={w} height={24} rx={12} fill="#fff" opacity={0.9} />
      <text x={200} y={275} textAnchor="middle" fontSize="13" fontWeight="600" fill={C.holeDk}>
        {text}
      </text>
    </g>
  )
}

/* ================= 상품 이야기 ================= */

/** 만개한 수사해당화 — 상품 이야기 히어로 (16:9) */
export function IlloBloomHero() {
  return (
    <svg {...svgProps('0 0 800 450', '만개한 수사해당화 일러스트')}>
      <rect width="800" height="450" fill={C.bgPink} />
      <circle cx="656" cy="96" r="52" fill="#fbe3ed" />
      <circle cx="656" cy="96" r="34" fill={C.pink1} />
      {/* 언덕 */}
      <path d="M0 372 Q210 332 420 358 T800 356 L800 450 H0 Z" fill={C.hill} />
      <path d="M0 404 Q300 376 800 408 L800 450 H0 Z" fill={C.hill2} />
      {/* 줄기 */}
      <path
        d="M300 376 C298 330 296 300 300 268 C303 240 300 220 296 196"
        stroke={C.trunk}
        strokeWidth="13"
        fill="none"
        strokeLinecap="round"
      />
      {/* 수양형 가지 */}
      <g stroke={C.trunk} strokeWidth="6" fill="none" strokeLinecap="round">
        <path d="M298 205 C240 165 180 170 150 200 C135 215 130 245 132 285 C133 305 138 320 146 332" />
        <path d="M298 200 C340 160 400 158 440 185 C462 200 470 228 468 265 C467 290 460 310 450 325" />
        <path d="M296 215 C270 200 250 210 240 235 C233 252 233 275 238 300" />
        <path d="M300 205 C320 185 350 185 372 200 C390 212 396 235 394 262 C393 285 386 305 376 320" />
        <path d="M296 198 C290 175 292 158 300 145" />
      </g>
      {/* 꽃 무리 */}
      <g>
        <circle cx="150" cy="198" r="22" fill={C.pink2} />
        <circle cx="128" cy="238" r="17" fill={C.pink1} />
        <circle cx="136" cy="290" r="14" fill={C.pink2} />
        <circle cx="146" cy="326" r="10" fill={C.pink1} />
        <circle cx="238" cy="172" r="20" fill={C.pink1} />
        <circle cx="300" cy="148" r="24" fill={C.pink2} />
        <circle cx="240" cy="236" r="15" fill={C.pink2} />
        <circle cx="238" cy="292" r="11" fill={C.pink1} />
        <circle cx="360" cy="172" r="20" fill={C.pink1} />
        <circle cx="438" cy="190" r="22" fill={C.pink2} />
        <circle cx="468" cy="242" r="16" fill={C.pink1} />
        <circle cx="456" cy="298" r="12" fill={C.pink2} />
        <circle cx="394" cy="262" r="13" fill={C.pink1} />
        <circle cx="380" cy="312" r="10" fill={C.pink2} />
      </g>
      {/* 또렷한 꽃 포인트 */}
      <Blossom5 x={150} y={202} s={1.15} />
      <Blossom5 x={300} y={150} s={1.3} />
      <Blossom5 x={438} y={194} s={1.1} />
      <Blossom5 x={240} y={238} s={0.95} />
      <Blossom5 x={468} y={246} s={0.9} />
      <Blossom5 x={394} y={264} s={0.85} />
      <Blossom5 x={136} y={292} s={0.8} />
      <Blossom5 x={376} y={316} s={0.75} />
      {/* 꽃봉오리 */}
      <circle cx="146" cy="330" r="4.5" fill={C.bud} />
      <circle cx="238" cy="300" r="4" fill={C.bud} />
      <circle cx="452" cy="322" r="4.5" fill={C.bud} />
      {/* 잎 */}
      <Leaf x={210} y={182} r={-20} s={1.1} />
      <Leaf x={330} y={158} r={14} s={1.15} />
      <Leaf x={410} y={180} r={-10} s={1} />
      <Leaf x={262} y={210} r={40} s={0.95} />
      <Leaf x={452} y={270} r={30} s={0.9} />
      {/* 흩날리는 꽃잎 */}
      <ellipse cx="540" cy="220" rx="6" ry="9" fill={C.pink2} transform="rotate(24 540 220)" />
      <ellipse cx="590" cy="300" rx="5" ry="8" fill={C.pink1} transform="rotate(-18 590 300)" />
      <ellipse cx="640" cy="250" rx="4.5" ry="7" fill={C.pink2} transform="rotate(40 640 250)" />
      <ellipse cx="80" cy="180" rx="5" ry="8" fill={C.pink1} transform="rotate(-30 80 180)" />
      {/* 풀 */}
      <g stroke="#7fbf95" strokeWidth="3" strokeLinecap="round" fill="none">
        <path d="M90 384 q4 -14 -2 -22 M98 384 q2 -10 8 -16" />
        <path d="M520 380 q4 -14 -2 -22 M528 380 q2 -10 8 -16" />
        <path d="M690 396 q4 -14 -2 -22 M698 396 q2 -10 8 -16" />
      </g>
    </svg>
  )
}

/** 늘어진 가지의 꽃 (4:3) — "봄이면 온 가지에 분홍 꽃" */
export function IlloStoryBloom() {
  return (
    <svg {...svgProps('0 0 400 300', '늘어진 가지마다 핀 수사해당화')}>
      <rect width="400" height="300" fill={C.bgPink} />
      <circle cx="330" cy="240" r="46" fill="#fbe3ed" />
      <path d="M0 56 C120 34 260 62 400 44" stroke={C.trunk} strokeWidth="9" fill="none" strokeLinecap="round" />
      <g stroke={C.trunk} strokeWidth="4" fill="none" strokeLinecap="round">
        <path d="M62 52 C58 92 66 122 60 156" />
        <path d="M140 46 C136 100 146 140 138 190" />
        <path d="M222 54 C218 96 226 124 220 152" />
        <path d="M298 50 C294 110 304 156 296 208" />
        <path d="M356 46 C352 84 360 108 354 132" />
      </g>
      <circle cx="60" cy="120" r="15" fill={C.pink1} />
      <circle cx="140" cy="150" r="18" fill={C.pink2} />
      <circle cx="298" cy="160" r="19" fill={C.pink1} />
      <circle cx="222" cy="120" r="14" fill={C.pink2} />
      <circle cx="354" cy="104" r="13" fill={C.pink1} />
      <Blossom5 x={60} y={158} s={1.05} />
      <Blossom5 x={138} y={192} s={1.2} />
      <Blossom5 x={220} y={154} s={1.0} />
      <Blossom5 x={296} y={210} s={1.25} />
      <Blossom5 x={354} y={134} s={0.95} />
      <Blossom5 x={96} y={92} s={0.8} />
      <Blossom5 x={258} y={92} s={0.85} />
      <Blossom5 x={186} y={78} s={0.75} />
      <Leaf x={84} y={70} r={16} s={1} />
      <Leaf x={196} y={64} r={-12} s={1.05} />
      <Leaf x={318} y={70} r={20} s={1} />
      <Leaf x={124} y={112} r={70} s={0.9} />
      <Leaf x={282} y={120} r={80} s={0.9} />
      <circle cx="60" cy="176" r="4" fill={C.bud} />
      <circle cx="140" cy="210" r="4.2" fill={C.bud} />
      <circle cx="296" cy="228" r="4.2" fill={C.bud} />
      <ellipse cx="180" cy="252" rx="5.5" ry="8.5" fill={C.pink2} transform="rotate(24 180 252)" />
      <ellipse cx="252" cy="272" rx="4.5" ry="7" fill={C.pink1} transform="rotate(-16 252 272)" />
      <ellipse cx="96" cy="232" rx="4.5" ry="7" fill={C.pink2} transform="rotate(36 96 232)" />
    </svg>
  )
}

/** 실측·규격 (4:3) — "정직하게 분류한 규격" */
export function IlloStoryMeasure() {
  return (
    <svg {...svgProps('0 0 400 300', '수고와 근원경을 실측하는 그림')}>
      <defs>
        <marker
          id="ms-ar"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M1 1 L9 5 L1 9 Z" fill={C.mute} />
        </marker>
      </defs>
      <rect width="400" height="300" fill={C.bgGreen} />
      <path d="M0 252 Q200 236 400 254 L400 300 H0 Z" fill={C.hill} />
      {/* 나무 */}
      <path d="M170 252 C168 220 172 190 170 152" stroke={C.trunk} strokeWidth="10" fill="none" strokeLinecap="round" />
      <g stroke={C.trunk} strokeWidth="4" fill="none" strokeLinecap="round">
        <path d="M170 165 C140 148 120 152 108 170 C100 182 100 200 106 218" />
        <path d="M170 160 C200 142 224 146 236 166 C244 179 242 198 236 214" />
      </g>
      <circle cx="126" cy="132" r="24" fill={C.pink2} />
      <circle cx="172" cy="112" r="28" fill={C.pink1} />
      <circle cx="216" cy="130" r="24" fill={C.pink2} />
      <circle cx="106" cy="196" r="13" fill={C.pink1} />
      <circle cx="238" cy="192" r="14" fill={C.pink1} />
      <Blossom5 x={128} y={136} s={0.9} />
      <Blossom5 x={172} y={112} s={1.05} />
      <Blossom5 x={216} y={134} s={0.9} />
      <Blossom5 x={106} y={218} s={0.8} />
      <Blossom5 x={236} y={214} s={0.8} />
      <Leaf x={150} y={94} r={-16} s={0.9} />
      <Leaf x={196} y={96} r={12} s={0.9} />
      {/* 자 */}
      <rect x="290" y="76" width="26" height="176" rx="8" fill="#fff" stroke={C.line} />
      <g stroke={C.mute} strokeWidth="2">
        {Array.from({ length: 10 }, (_, i) => (
          <line key={i} x1={292} x2={i % 2 ? 301 : 307} y1={92 + i * 16} y2={92 + i * 16} />
        ))}
      </g>
      {/* 수고 H */}
      <line x1="182" y1="96" x2="288" y2="96" stroke={C.mute} strokeWidth="2" strokeDasharray="5 4" />
      <line
        x1="340"
        y1="96"
        x2="340"
        y2="250"
        stroke={C.mute}
        strokeWidth="2"
        markerStart="url(#ms-ar)"
        markerEnd="url(#ms-ar)"
      />
      <text x="352" y="178" fontSize="15" fontWeight="700" fill={C.ink}>
        H
      </text>
      {/* 근원경 R — 밑동 지름 (목대 밖, 아래쪽에 표시) */}
      <line x1="163" y1="250" x2="163" y2="264" stroke={C.mute} strokeWidth="1.6" />
      <line x1="177" y1="250" x2="177" y2="264" stroke={C.mute} strokeWidth="1.6" />
      <line
        x1="163"
        y1="260"
        x2="177"
        y2="260"
        stroke={C.mute}
        strokeWidth="2"
        markerStart="url(#ms-ar)"
        markerEnd="url(#ms-ar)"
      />
      <line x1="178" y1="260" x2="200" y2="260" stroke={C.line} strokeWidth="1.2" strokeDasharray="3 3" />
      <rect x="200" y="249" width="68" height="22" rx="11" fill="#fff" stroke={C.line} />
      <text x="234" y="264" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.ink}>
        근원경 R
      </text>
    </svg>
  )
}

/** 외목대 vs 다간 (4:3) — "심는 곳을 가리지 않는 수형" */
export function IlloStoryForms() {
  return (
    <svg {...svgProps('0 0 400 300', '외목대와 다간 수형 비교')}>
      <rect width="400" height="300" fill={C.bgPink} />
      <path d="M0 250 Q200 234 400 252 L400 300 H0 Z" fill={C.hill} />
      {/* 외목대 */}
      <path d="M120 250 L120 152" stroke={C.trunk} strokeWidth="10" strokeLinecap="round" />
      <circle cx="120" cy="118" r="46" fill={C.pink1} />
      <circle cx="92" cy="132" r="26" fill={C.pink2} />
      <circle cx="148" cy="130" r="26" fill={C.pink2} />
      <circle cx="120" cy="94" r="26" fill={C.pink2} />
      <Blossom5 x={98} y={112} s={0.85} />
      <Blossom5 x={140} y={104} s={0.9} />
      <Blossom5 x={120} y={140} s={0.8} />
      <Leaf x={76} y={110} r={-30} s={0.85} />
      <Leaf x={152} y={88} r={16} s={0.85} />
      {/* 다간 */}
      <g stroke={C.trunk} strokeLinecap="round" fill="none">
        <path d="M290 250 C278 210 268 190 262 166" strokeWidth="7" />
        <path d="M290 250 C288 206 286 182 284 158" strokeWidth="7" />
        <path d="M290 250 C300 212 306 190 312 168" strokeWidth="7" />
        <path d="M290 250 C306 220 318 202 326 186" strokeWidth="6" />
      </g>
      <circle cx="292" cy="122" r="50" fill={C.pink1} />
      <circle cx="258" cy="140" r="28" fill={C.pink2} />
      <circle cx="326" cy="142" r="28" fill={C.pink2} />
      <circle cx="292" cy="96" r="27" fill={C.pink2} />
      <Blossom5 x={266} y={122} s={0.85} />
      <Blossom5 x={314} y={112} s={0.9} />
      <Blossom5 x={292} y={148} s={0.85} />
      <Leaf x={246} y={112} r={-24} s={0.85} />
      <Leaf x={330} y={96} r={18} s={0.85} />
      {/* 라벨 */}
      <rect x="78" y="262" width="84" height="26" rx="13" fill="#fff" stroke={C.line} />
      <text x="120" y="280" textAnchor="middle" fontSize="14" fontWeight="700" fill={C.ink}>
        외목대
      </text>
      <rect x="248" y="262" width="84" height="26" rx="13" fill="#fff" stroke={C.line} />
      <text x="290" y="280" textAnchor="middle" fontSize="14" fontWeight="700" fill={C.ink}>
        다간
      </text>
    </svg>
  )
}

/* ================= 식재 가이드 4단계 ================= */

/** 1. 구덩이 파기 */
export function IlloGuideDig() {
  return (
    <svg {...svgProps('0 0 400 300', '구덩이 파기')}>
      <rect width="400" height="300" fill={C.bgGreen} />
      <circle cx="332" cy="64" r="30" fill="#fbe3ed" />
      <rect y="204" width="400" height="96" fill={C.soil} />
      <rect y="204" width="400" height="14" fill={C.grass} />
      {/* 구덩이 */}
      <ellipse cx="205" cy="218" rx="72" ry="17" fill={C.hole} />
      <ellipse cx="205" cy="216" rx="54" ry="11" fill={C.holeDk} />
      {/* 파낸 흙 */}
      <path d="M296 218 Q322 186 366 200 Q384 206 380 218 Z" fill={C.soilDk} />
      <circle cx="330" cy="206" r="3" fill={C.soil} />
      <circle cx="352" cy="210" r="2.5" fill={C.soil} />
      {/* 삽 */}
      <line x1="122" y1="86" x2="152" y2="196" stroke={C.wood} strokeWidth="9" strokeLinecap="round" />
      <rect x="104" y="72" width="34" height="12" rx="6" fill={C.wood} transform="rotate(16 121 78)" />
      <path d="M146 190 L172 182 Q186 202 170 220 L152 214 Z" fill={C.steel} />
      {/* 넓이 안내 */}
      <path d="M138 246 H272" stroke={C.soilLine} strokeWidth="2" strokeDasharray="5 4" />
      <Caption text="뿌리분의 1.5~2배 넓이로" w={200} />
    </svg>
  )
}

/** 2. 심고 흙 채우기 */
export function IlloGuidePlant() {
  return (
    <svg {...svgProps('0 0 400 300', '심고 흙 채우기')}>
      <defs>
        <marker
          id="g2-ar"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M1 1 L9 5 L1 9 Z" fill={C.soilLine} />
        </marker>
      </defs>
      <rect width="400" height="300" fill={C.bgGreen} />
      <rect y="204" width="400" height="96" fill={C.soil} />
      <rect y="204" width="400" height="14" fill={C.grass} />
      <ellipse cx="200" cy="218" rx="70" ry="16" fill={C.hole} />
      {/* 뿌리분 */}
      <circle cx="200" cy="212" r="30" fill="#a97c50" />
      <path d="M176 200 Q200 226 224 200 M180 224 Q200 204 220 224" stroke={C.soilLine} strokeWidth="2.5" fill="none" />
      {/* 줄기·수관 */}
      <path d="M200 184 C199 156 201 136 200 112" stroke={C.trunk} strokeWidth="7" strokeLinecap="round" />
      <circle cx="200" cy="92" r="30" fill={C.pink1} />
      <circle cx="176" cy="104" r="17" fill={C.pink2} />
      <circle cx="224" cy="104" r="17" fill={C.pink2} />
      <Blossom5 x={200} y={92} s={0.85} />
      <Blossom5 x={178} y={108} s={0.7} />
      <Leaf x={224} y={112} r={20} s={0.8} />
      {/* 흙 채우는 화살표 */}
      <path d="M120 190 Q150 196 166 206" stroke={C.soilLine} strokeWidth="3" fill="none" markerEnd="url(#g2-ar)" />
      <path d="M282 190 Q252 196 236 206" stroke={C.soilLine} strokeWidth="3" fill="none" markerEnd="url(#g2-ar)" />
      {/* 흙 더미 */}
      <path d="M74 218 Q96 192 130 202 Q146 208 142 218 Z" fill={C.soilDk} />
      <path d="M326 218 Q304 192 272 202 Q258 208 260 218 Z" fill={C.soilDk} />
      <Caption text="빈 공간 없이 눌러 채우기" w={200} />
    </svg>
  )
}

/** 3. 물집 만들고 물주기 */
export function IlloGuideWater() {
  return (
    <svg {...svgProps('0 0 400 300', '물집 만들고 물주기')}>
      <rect width="400" height="300" fill={C.bgGreen} />
      <circle cx="66" cy="60" r="28" fill="#fbe3ed" />
      <rect y="204" width="400" height="96" fill={C.soil} />
      <rect y="204" width="400" height="14" fill={C.grass} />
      {/* 물집 둑 + 물 */}
      <ellipse cx="180" cy="228" rx="62" ry="14" fill="none" stroke={C.soilDk} strokeWidth="8" />
      <ellipse cx="180" cy="228" rx="48" ry="9" fill={C.water} />
      {/* 나무 */}
      <path d="M180 224 C179 190 181 160 180 128" stroke={C.trunk} strokeWidth="7" strokeLinecap="round" />
      <circle cx="180" cy="104" r="30" fill={C.pink1} />
      <circle cx="156" cy="116" r="17" fill={C.pink2} />
      <circle cx="204" cy="116" r="17" fill={C.pink2} />
      <Blossom5 x={180} y={104} s={0.9} />
      <Blossom5 x={158} y={120} s={0.7} />
      <Leaf x={204} y={124} r={22} s={0.8} />
      {/* 물뿌리개 */}
      <path d="M282 88 Q305 64 328 88" stroke={C.green} strokeWidth="7" fill="none" strokeLinecap="round" />
      <rect x="272" y="88" width="66" height="42" rx="12" fill={C.green} />
      <path d="M274 102 L238 84" stroke={C.green} strokeWidth="9" strokeLinecap="round" />
      <circle cx="234" cy="82" r="7" fill={C.green} />
      {/* 물방울 */}
      <g fill={C.waterDk}>
        <circle cx="222" cy="104" r="3.6" />
        <circle cx="212" cy="126" r="3.2" />
        <circle cx="203" cy="150" r="3.4" />
        <circle cx="195" cy="176" r="3.2" />
        <circle cx="188" cy="200" r="3.6" />
      </g>
      <Caption text="첫 물은 흠뻑, 둑(물집)으로 가두기" w={230} />
    </svg>
  )
}

/** 4. 지주대 고정 */
export function IlloGuideStake() {
  return (
    <svg {...svgProps('0 0 400 300', '지주대 고정')}>
      <rect width="400" height="300" fill={C.bgGreen} />
      <rect y="204" width="400" height="96" fill={C.soil} />
      <rect y="204" width="400" height="14" fill={C.grass} />
      {/* 나무 */}
      <path d="M200 240 C199 206 201 172 200 128" stroke={C.trunk} strokeWidth="8" strokeLinecap="round" />
      <circle cx="200" cy="102" r="32" fill={C.pink1} />
      <circle cx="174" cy="116" r="18" fill={C.pink2} />
      <circle cx="226" cy="116" r="18" fill={C.pink2} />
      <Blossom5 x={200} y={100} s={0.95} />
      <Blossom5 x={176} y={120} s={0.72} />
      <Blossom5 x={226} y={120} s={0.72} />
      <Leaf x={230} y={92} r={14} s={0.8} />
      {/* 지주대 (삼발이) */}
      <line x1="200" y1="244" x2="200" y2="158" stroke={C.wood} strokeWidth="5" opacity="0.55" />
      <line x1="132" y1="240" x2="196" y2="152" stroke={C.wood} strokeWidth="6" strokeLinecap="round" />
      <line x1="268" y1="240" x2="204" y2="152" stroke={C.wood} strokeWidth="6" strokeLinecap="round" />
      {/* 결속 */}
      <rect x="186" y="146" width="28" height="11" rx="5.5" fill={C.soilLine} />
      <path d="M190 146 L210 157 M210 146 L190 157" stroke="#6b4a2a" strokeWidth="2" />
      {/* 풀 */}
      <g stroke="#7fbf95" strokeWidth="3" strokeLinecap="round" fill="none">
        <path d="M84 204 q4 -14 -2 -22 M92 204 q2 -10 8 -16" />
        <path d="M316 204 q4 -14 -2 -22 M324 204 q2 -10 8 -16" />
      </g>
      <Caption text="활착 전까지 흔들리지 않게" w={210} />
    </svg>
  )
}

/* ================= 배송 5단계 아이콘 ================= */

export function IcoOrder() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect x="10" y="6" width="26" height="34" rx="4" fill="#fff" stroke={C.greenDk} strokeWidth="2" />
      <path d="M16 15 H30 M16 22 H30 M16 29 H24" stroke="#b8c9bd" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="34" cy="34" r="9" fill={C.green} />
      <path
        d="M30.5 34 L33 36.5 L38 31.5"
        stroke="#fff"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function IcoDigup() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="20" cy="30" r="12" fill="#a97c50" />
      <path d="M11 25 Q20 37 29 25 M12 35 Q20 27 28 35" stroke={C.soilLine} strokeWidth="2" fill="none" />
      <path d="M20 18 L20 8" stroke={C.trunk} strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="20" cy="7" r="4.5" fill={C.pink3} />
      <line x1="34" y1="12" x2="40" y2="30" stroke={C.wood} strokeWidth="3.5" strokeLinecap="round" />
      <path d="M38 28 L44 26 Q47 32 42 36 L38 34 Z" fill={C.steel} />
    </svg>
  )
}

export function IcoPack() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d="M24 20 V12" stroke={C.greenDk} strokeWidth="3" strokeLinecap="round" />
      <path d="M24 13 Q30 6 36 9 Q31 15 24 13 Z" fill={C.leaf} />
      <path d="M24 13 Q18 7 13 10 Q18 15 24 13 Z" fill={C.leafDk} />
      <rect x="8" y="20" width="32" height="22" rx="3" fill="#d9b585" />
      <rect x="21" y="20" width="6" height="22" fill="#f2e2c8" />
      <path d="M8 27 H40" stroke={C.soilDk} strokeWidth="2" />
    </svg>
  )
}

export function IcoTruck() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect x="4" y="14" width="24" height="16" rx="3" fill={C.green} />
      <circle cx="16" cy="22" r="3.5" fill={C.pink2} />
      <path d="M28 20 h8 l6 6 v4 h-14 z" fill={C.greenDk} />
      <circle cx="13" cy="34" r="4" fill="#38463e" />
      <circle cx="13" cy="34" r="1.8" fill="#fff" />
      <circle cx="33" cy="34" r="4" fill="#38463e" />
      <circle cx="33" cy="34" r="1.8" fill="#fff" />
    </svg>
  )
}

export function IcoPlanted() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="37" cy="10" r="6" fill={C.pink2} />
      <path d="M6 38 Q24 30 42 38 L42 42 H6 Z" fill={C.soil} />
      <path d="M24 34 V20" stroke={C.greenDk} strokeWidth="3" strokeLinecap="round" />
      <path d="M24 22 Q31 13 38 16 Q32 24 24 22Z" fill={C.leaf} />
      <path d="M24 24 Q17 16 11 19 Q16 26 24 24Z" fill={C.leafDk} />
      <circle cx="24" cy="16" r="3.5" fill={C.pink3} />
    </svg>
  )
}

/* ========= 1년생 묘목(뿌리 채) 식재 가이드 ========= */

/** 1. 뿌리 채로 수령 (분 없음) */
export function IlloSeedBareRoot() {
  return (
    <svg {...svgProps('0 0 400 300', '분 없이 뿌리 채로 온 1년생 묘목')}>
      <rect width="400" height="300" fill={C.bgGreen} />
      <circle cx="66" cy="58" r="28" fill="#fbe3ed" />
      {/* 줄기 */}
      <path d="M200 68 C199 106 201 138 200 176" stroke={C.trunk} strokeWidth="6" fill="none" strokeLinecap="round" />
      {/* 상단 잎·꽃 */}
      <circle cx="200" cy="60" r="15" fill={C.pink1} />
      <Blossom5 x={200} y={58} s={0.68} />
      <Leaf x={178} y={74} r={-20} s={0.78} />
      <Leaf x={222} y={74} r={18} s={0.78} />
      {/* 노출된 뿌리 */}
      <g stroke="#9a7248" strokeWidth={3} fill="none" strokeLinecap="round">
        <path d="M200 176 C199 200 198 220 197 240" />
        <path d="M200 178 C182 196 170 210 160 230" />
        <path d="M200 178 C218 196 230 210 240 230" />
        <path d="M200 178 C192 200 186 216 182 236" />
        <path d="M200 178 C208 200 214 216 218 236" />
      </g>
      <g stroke="#b08a5e" strokeWidth={1.5} fill="none" strokeLinecap="round">
        <path d="M182 232 l-7 6 M218 232 l7 6 M160 226 l-6 5 M240 226 l6 5" />
      </g>
      <Caption text="분 없이 뿌리 채로 나옵니다" w={218} />
    </svg>
  )
}

/** 2. 상처난 뿌리 정리 (전지가위) */
export function IlloSeedTrim() {
  return (
    <svg {...svgProps('0 0 400 300', '상처난 뿌리를 전지가위로 정리')}>
      <rect width="400" height="300" fill={C.bgGreen} />
      {/* 줄기 */}
      <path d="M150 60 C149 100 151 132 150 168" stroke={C.trunk} strokeWidth="6" fill="none" strokeLinecap="round" />
      <circle cx="150" cy="54" r="15" fill={C.pink1} />
      <Blossom5 x={150} y={52} s={0.65} />
      <Leaf x={130} y={66} r={-20} s={0.75} />
      <Leaf x={172} y={66} r={18} s={0.75} />
      {/* 뿌리 */}
      <g stroke="#9a7248" strokeWidth={3} fill="none" strokeLinecap="round">
        <path d="M150 168 C149 190 148 208 147 226" />
        <path d="M150 170 C132 186 122 200 114 218" />
        <path d="M150 170 C170 186 190 198 212 210" />
        <path d="M150 170 C158 190 162 206 164 224" />
      </g>
      {/* 잘린 조각 */}
      <path d="M252 244 q10 5 20 -2" stroke="#9a7248" strokeWidth={3} fill="none" strokeLinecap="round" />
      {/* 전지가위 */}
      <g transform="translate(244 196) rotate(-22)">
        <path d="M0 0 L-5 -44 Q1 -49 6 -44 L3 0 Z" fill={C.steel} stroke="#7c8781" strokeWidth="1" />
        <path d="M0 0 L6 -42 Q0 -47 -4 -42 L-2 0 Z" fill="#cdd5cf" stroke="#7c8781" strokeWidth="1" />
        <path d="M0 0 C-8 12 -18 16 -13 30" stroke={C.green} strokeWidth="6" fill="none" strokeLinecap="round" />
        <path d="M0 0 C8 12 18 16 13 30" stroke="#e07a52" strokeWidth="6" fill="none" strokeLinecap="round" />
        <circle r="3.2" fill="#5a6560" />
      </g>
      <Caption text="상처난 뿌리를 전지가위로 정리" w={244} />
    </svg>
  )
}

/** 3. 접목부위까지 심기 */
export function IlloSeedGraft() {
  return (
    <svg {...svgProps('0 0 400 300', '접목부위까지 심기')}>
      <rect width="400" height="300" fill={C.bgGreen} />
      <rect y="204" width="400" height="96" fill={C.soil} />
      <rect y="204" width="400" height="14" fill={C.grass} />
      {/* 심긴 줄기 */}
      <path d="M200 150 C199 174 201 190 200 244" stroke={C.trunk} strokeWidth="6" fill="none" strokeLinecap="round" />
      {/* 상단 */}
      <circle cx="200" cy="138" r="20" fill={C.pink1} />
      <circle cx="178" cy="148" r="12" fill={C.pink2} />
      <circle cx="222" cy="148" r="12" fill={C.pink2} />
      <Blossom5 x={200} y={138} s={0.8} />
      <Blossom5 x={180} y={150} s={0.58} />
      <Leaf x={224} y={150} r={18} s={0.75} />
      {/* 접목부위 (혹) — 흙 경계 부근 */}
      <ellipse cx="200" cy="200" rx="5.5" ry="4" fill="#8a5a3a" />
      <path d="M194 200 q6 -5 12 0" stroke="#7a4a2e" strokeWidth="1.6" fill="none" />
      {/* 라벨 */}
      <line x1="134" y1="182" x2="195" y2="199" stroke={C.mute} strokeWidth="1.4" strokeDasharray="3 3" />
      <circle cx="195" cy="199" r="2.4" fill={C.mute} />
      <rect x="56" y="171" width="80" height="22" rx="11" fill="#fff" stroke={C.line} />
      <text x="96" y="186" textAnchor="middle" fontSize="13" fontWeight="700" fill={C.ink}>
        접목부위
      </text>
      <Caption text="접목부위까지 심기" w={186} />
    </svg>
  )
}

/* 묶음 내보내기 (순서 = 데이터 스텝 순서) */
export const storyIllos = [IlloStoryBloom, IlloStoryMeasure, IlloStoryForms] as const
export const guideIllos = [IlloGuideDig, IlloGuidePlant, IlloGuideWater, IlloGuideStake] as const
export const guideSeedlingIllos = [IlloSeedBareRoot, IlloSeedTrim, IlloSeedGraft, IlloGuideWater] as const
export const deliveryIcons = [IcoOrder, IcoDigup, IcoPack, IcoTruck, IcoPlanted] as const
