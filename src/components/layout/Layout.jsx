import { lazy, Suspense } from 'react'
import { useSmoothScroll } from '../../hooks/useSmoothScroll'
import { useFinePointer, useReducedMotion } from '../../hooks/useResponsive'
import SkipLink from './SkipLink'
import Loader from './Loader'
import Nav from './Nav'
import Footer from './Footer'

const CustomCursor = lazy(() => import('../shared/CustomCursor'))

export default function Layout({ children }) {
  useSmoothScroll()
  const finePointer = useFinePointer()
  const reduced = useReducedMotion()
  const showCustomCursor = finePointer && !reduced

  return (
    <div className="relative flex min-h-dvh w-full flex-col overflow-x-clip bg-bg text-text">
      <Loader />
      <SkipLink />
      {showCustomCursor && (
        <Suspense fallback={null}>
          <CustomCursor />
        </Suspense>
      )}
      <Nav />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <Footer />
    </div>
  )
}
