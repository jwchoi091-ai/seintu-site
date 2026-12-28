import { lazy, Suspense } from 'react'
import { BrowserRouter, MemoryRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'

const Home = lazy(() => import('./pages/Home'))
const Products = lazy(() => import('./pages/Products'))
const ProductDetail = lazy(() => import('./pages/ProductDetail'))
const About = lazy(() => import('./pages/About'))
const Cases = lazy(() => import('./pages/Cases'))
const CaseDetail = lazy(() => import('./pages/CaseDetail'))
const Shop = lazy(() => import('./pages/Shop'))
const ServicePage = lazy(() => import('./pages/ServicePage'))
const BlogPost = lazy(() => import('./pages/BlogPost'))
const Videos = lazy(() => import('./pages/Videos'))
const Credits = lazy(() => import('./pages/Credits'))
const Album = lazy(() => import('./pages/Album'))
const Blog = lazy(() => import('./pages/Blog'))
const Schedule = lazy(() => import('./pages/Schedule'))
const Contact = lazy(() => import('./pages/Contact'))
const Notice = lazy(() => import('./pages/Notice'))
const NotFound = lazy(() => import('./pages/NotFound'))

/** 시안(npm run build:draft)은 주소창이 없는 틀 안에서 열려서 주소를 메모리로만 관리한다 */
const Router = import.meta.env.MODE === 'draft' ? MemoryRouter : BrowserRouter

export default function App() {
  return (
    <Router>
      <Suspense fallback={null}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/cases" element={<Cases />} />
            <Route path="/cases/:id" element={<CaseDetail />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/videos" element={<Videos />} />
            <Route path="/credits" element={<Credits />} />
            <Route path="/album" element={<Album />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<BlogPost />} />
            <Route path="/services/:id" element={<ServicePage />} />
            <Route path="/schedule" element={<Schedule />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/notice" element={<Notice />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </Router>
  )
}
