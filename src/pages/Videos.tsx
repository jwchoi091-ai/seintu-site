import PageBanner from '../components/PageBanner'
import VideoCard from '../components/VideoCard'
import { videos } from '../data/site'

export default function Videos() {
  return (
    <>
      <PageBanner title="동영상" lead="농장과 식재 현장을 영상으로 전합니다." image="video-2" />
      <section className="rn-sec">
        <div className="grid3">
          {videos.map((v) => (
            <VideoCard key={v.title} video={v} />
          ))}
        </div>
      </section>
    </>
  )
}
