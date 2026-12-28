import { useEffect } from 'react'
import { brand, img } from '../data/site'

/** 홈을 뺀 화면의 윗부분: 사진 위에 제목 */
export default function PageBanner({ title, lead, image }: { title: string; lead: string; image: string }) {
  useEffect(() => {
    const before = document.title
    document.title = `${title} | ${brand.name}`
    return () => {
      document.title = before
    }
  }, [title])
  return (
    <div className="pb" style={{ backgroundImage: `url("${img(image)}")` }}>
      <div>
        <h1>{title}</h1>
        <p>{lead}</p>
      </div>
    </div>
  )
}
