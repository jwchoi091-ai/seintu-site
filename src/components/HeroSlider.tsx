import { useEffect, useRef, useState } from 'react'
import { heroSlides, img } from '../data/site'
import { ChevronLeft, ChevronRight, PauseIcon, PlayIcon } from './icons'

const INTERVAL = 6000

/** 홈의 큰 사진. 자동으로 넘어가고, 화살표나 손가락으로 넘길 수 있다. */
export default function HeroSlider() {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const touchX = useRef<number | null>(null)
  const count = heroSlides.length
  const go = (step: number) => setIndex((i) => (i + step + count) % count)

  useEffect(() => {
    if (!playing) return
    const t = window.setTimeout(() => setIndex((i) => (i + 1) % count), INTERVAL)
    return () => window.clearTimeout(t)
  }, [playing, index, count])

  return (
    <section
      className="hs"
      aria-roledescription="슬라이드"
      aria-label="농장 소개 사진"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return
        const moved = e.changedTouches[0].clientX - touchX.current
        if (Math.abs(moved) > 50) go(moved < 0 ? 1 : -1)
        touchX.current = null
      }}
    >
      {heroSlides.map((s, i) => (
        <div key={s.image} className={i === index ? 'hs-slide is-on' : 'hs-slide'} aria-hidden={i !== index}>
          <img src={img(s.image)} alt="" />
          <div className="hs-copy">
            {i === 0 ? <h1>{s.title}</h1> : <h2>{s.title}</h2>}
            <p>{s.desc}</p>
          </div>
        </div>
      ))}
      <button type="button" className="hs-arrow is-prev" aria-label="이전 사진" onClick={() => go(-1)}>
        <ChevronLeft width={52} height={52} strokeWidth={1} />
      </button>
      <button type="button" className="hs-arrow is-next" aria-label="다음 사진" onClick={() => go(1)}>
        <ChevronRight width={52} height={52} strokeWidth={1} />
      </button>
      <button
        type="button"
        className="hs-play"
        aria-label={playing ? '자동 넘김 멈추기' : '자동 넘김 시작'}
        onClick={() => setPlaying((v) => !v)}
      >
        {playing ? <PauseIcon /> : <PlayIcon />}
        <span>
          {index + 1} / {count}
        </span>
      </button>
    </section>
  )
}
