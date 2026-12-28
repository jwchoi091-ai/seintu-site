import { articles, serviceDetails } from './detail'

/** 제목으로 상세 화면 주소를 찾는다. 상세 글이 아직 없으면 목록으로 보낸다. */
const find = (list: { id: string; title: string }[], title: string, base: string, fallback: string) => {
  const hit = list.find((x) => x.title === title)
  return hit ? `${base}/${hit.id}` : fallback
}

export const serviceHref = (title: string) => find(serviceDetails, title, '/services', '/about#services')
export const postHref = (title: string) => find(articles, title, '/blog', '/blog')
