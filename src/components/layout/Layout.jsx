import { lazy, Suspense } from 'react'
import { useSmoothScroll } from '../../hooks/useSmoothScroll'
import SkipLink from './SkipLink'
import Loader from './Loader'
import Nav from './Nav'
import Footer from './Footer'

const CustomCursor = lazy(() => import('../shared/CustomCursor'))

export default function Layout({ children }) {
  useSmoothScroll()

  return (
    <div className="relative flex min-h-screen flex-col bg-bg text-text">
      <Loader />
      <SkipLink />
      <Suspense fallback={null}>
        <CustomCursor />
      </Suspense>
      <Nav />
      <main id="main-content" tabIndex={-1} className="flex-1 pt-16 outline-none">
        {children}
      </main>
      <Footer />
    </div>
  )
}
