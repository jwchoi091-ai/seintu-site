import PageBanner from '../components/PageBanner'
import VideoCard from '../components/VideoCard'
import { shorts, videos } from '../data/site'

export default function Videos() {
  return (
    <>
      <PageBanner title="동영상" lead="농장과 식재 현장을 영상으로 전합니다." image="video-2" />
      <section className="rn-sec">
        <div className="v-main">
          <VideoCard video={videos[0]} />
          <div>
            {videos.slice(1).map((v) => (
              <VideoCard key={v.title} video={v} />
            ))}
          </div>
        </div>
      </section>
      <section className="rn-sec is-tint">
        <div className="rn-head">
          <h2>짧은 영상</h2>
          <p>1분 안에 보는 나무 이야기입니다.</p>
        </div>
        <div className="grid4 shorts">
          {shorts.map((v) => (
            <VideoCard key={v.title} video={v} />
          ))}
        </div>
      </section>
    </>
  )
}
