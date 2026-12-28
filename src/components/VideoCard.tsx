import { useState } from 'react'
import { img, type Video } from '../data/site'
import { PlayIcon } from './icons'

/** 영상 카드. youtubeId가 있으면 눌러서 바로 재생, 없으면 '영상 준비 중' */
export default function VideoCard({ video }: { video: Video }) {
  const [playing, setPlaying] = useState(false)
  return (
    <article className="vc">
      <div className="vc-screen">
        {playing && video.youtubeId ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1`}
            title={video.title}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <>
            <img src={img(video.image)} alt="" loading="lazy" />
            {video.youtubeId ? (
              <button type="button" aria-label={`${video.title} 재생`} onClick={() => setPlaying(true)}>
                <PlayIcon width={34} height={34} />
              </button>
            ) : (
              <span className="vc-soon">영상 준비 중</span>
            )}
          </>
        )}
      </div>
      <h3>{video.title}</h3>
      {video.desc && <p>{video.desc}</p>}
    </article>
  )
}
