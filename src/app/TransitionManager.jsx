import { useCallback, useEffect, useMemo, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { gsap, MOTION_DUR, MOTION_EASE, ScrollTrigger } from '../lib/gsap'
import { getLenis } from '../lib/scroll'
import { useReducedMotion } from '../hooks/useResponsive'
import { TransitionContext } from './TransitionContext'

function resetScrollAndTriggers() {
  const lenis = getLenis()
  if (lenis) {
    lenis.scrollTo(0, { immediate: true })
  } else {
    window.scrollTo(0, 0)
  }

  requestAnimationFrame(() => {
    ScrollTrigger.refresh()
  })
}

export default function TransitionManager({ children }) {
  const navigate = useNavigate()
  const location = useLocation()
  const reduced = useReducedMotion()

  const curtainRef = useRef(null)
  const stageRef = useRef(null)
  const isTransitioningRef = useRef(false)
  const pendingEnterRef = useRef(false)
  const activeTlRef = useRef(null)

  const navigateWithTransition = useCallback(
    (to, options) => {
      if (isTransitioningRef.current) return

      const targetPath = typeof to === 'string' ? to : to?.pathname || '/'
      const currentFull = `${location.pathname}${location.search}${location.hash}`
      if (targetPath === currentFull || targetPath === location.pathname && !location.search && !location.hash) {
        resetScrollAndTriggers()
        return
      }

      isTransitioningRef.current = true
      pendingEnterRef.current = true

      const curtain = curtainRef.current
      const stage = stageRef.current

      if (activeTlRef.current) {
        activeTlRef.current.kill()
      }

      if (reduced || !curtain || !stage) {
        activeTlRef.current = gsap.to(stage, {
          opacity: 0,
          duration: MOTION_DUR.reducedFade,
          ease: 'none',
          onComplete: () => {
            navigate(to, options)
          },
        })
        return
      }

      const tl = gsap.timeline({
        onComplete: () => {
          navigate(to, options)
        },
      })

      tl.set(curtain, { scaleY: 0, transformOrigin: 'bottom center', autoAlpha: 1 })
        .to(curtain, {
          scaleY: 1,
          duration: MOTION_DUR.exit,
          ease: MOTION_EASE.inOut,
        })
        .to(
          stage,
          {
            opacity: 0.35,
            y: -16,
            duration: MOTION_DUR.exit * 0.8,
            ease: MOTION_EASE.inOut,
          },
          0,
        )

      activeTlRef.current = tl
    },
    [location.hash, location.pathname, location.search, navigate, reduced],
  )

  // Intercept internal <a> clicks (including react-router <Link> / <NavLink>)
  useEffect(() => {
    const onDocumentClick = (e) => {
      if (e.defaultPrevented || e.button !== 0) return
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return

      const anchor = e.target.closest('a')
      if (!anchor) return
      if (anchor.target && anchor.target !== '_self') return
      if (anchor.hasAttribute('download')) return

      const rawHref = anchor.getAttribute('href')
      if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:')) {
        return
      }

      let url
      try {
        url = new URL(anchor.href, window.location.origin)
      } catch {
        return
      }

      if (url.origin !== window.location.origin) return

      e.preventDefault()
      navigateWithTransition(`${url.pathname}${url.search}${url.hash}`)
    }

    document.addEventListener('click', onDocumentClick, { capture: true })
    return () => document.removeEventListener('click', onDocumentClick, { capture: true })
  }, [navigateWithTransition])

  // Run enter animation & scroll/ScrollTrigger reset whenever route changes
  useEffect(() => {
    resetScrollAndTriggers()

    const curtain = curtainRef.current
    const stage = stageRef.current

    if (!pendingEnterRef.current) {
      return
    }
    pendingEnterRef.current = false

    if (activeTlRef.current) {
      activeTlRef.current.kill()
    }

    if (reduced || !curtain || !stage) {
      activeTlRef.current = gsap.fromTo(
        stage,
        { opacity: 0 },
        {
          opacity: 1,
          duration: MOTION_DUR.reducedFade,
          ease: 'none',
          onComplete: () => {
            isTransitioningRef.current = false
          },
        },
      )
      return
    }

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(curtain, { autoAlpha: 0, scaleY: 0 })
        gsap.set(stage, { clearProps: 'transform,opacity' })
        isTransitioningRef.current = false
      },
    })

    tl.set(curtain, { scaleY: 1, transformOrigin: 'top center', autoAlpha: 1 })
      .fromTo(
        stage,
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: MOTION_DUR.enter,
          ease: MOTION_EASE.out,
        },
        0.1,
      )
      .to(
        curtain,
        {
          scaleY: 0,
          duration: MOTION_DUR.enter,
          ease: MOTION_EASE.inOut,
        },
        0,
      )

    activeTlRef.current = tl
  }, [location.hash, location.pathname, location.search, reduced])

  useEffect(() => {
    return () => {
      if (activeTlRef.current) {
        activeTlRef.current.kill()
      }
    }
  }, [])

  const contextValue = useMemo(
    () => ({
      navigateWithTransition,
    }),
    [navigateWithTransition],
  )

  return (
    <TransitionContext.Provider value={contextValue}>
      <div ref={stageRef} className="will-change-transform">
        {children}
      </div>
      <div
        ref={curtainRef}
        aria-hidden="true"
        style={{ transform: 'scaleY(0)', opacity: 0, visibility: 'hidden' }}
        className="pointer-events-none fixed inset-0 z-[90] border-t border-border bg-surface-2"
      />
    </TransitionContext.Provider>
  )
}
