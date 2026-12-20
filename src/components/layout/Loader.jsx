import { useEffect, useRef, useState } from 'react'
import { gsap } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useResponsive'
import { signalSystemReady } from '../../lib/systemStart'

const VISIT_KEY = 'portfolio_visited'

function hasVisitedThisSession() {
  try {
    return sessionStorage.getItem(VISIT_KEY) === '1'
  } catch {
    return false
  }
}

function markVisited() {
  try {
    sessionStorage.setItem(VISIT_KEY, '1')
  } catch {
    // Ignore storage errors in restricted environments
  }
}

/**
 * First-visit-only intro loader.
 * On repeat navigations or reloads within the same session, skips immediately
 * and signals system ready so the Hero timeline can start without delay.
 */
export default function Loader() {
  const reduced = useReducedMotion()
  const overlayRef = useRef(null)
  const [gone, setGone] = useState(() => hasVisitedThisSession())

  useEffect(() => {
    if (gone) {
      signalSystemReady()
      return
    }

    const el = overlayRef.current
    if (!el) return

    markVisited()

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(el)
      const fill = q('[data-loader-fill]')[0]
      const pctEl = q('[data-loader-pct]')[0]

      if (reduced) {
        if (fill) fill.style.transform = 'scaleX(1)'
        if (pctEl) pctEl.textContent = '100%'
        gsap.to(el, {
          opacity: 0,
          delay: 0.4,
          duration: 0.25,
          ease: 'none',
          onStart: signalSystemReady,
          onComplete: () => setGone(true),
        })
        return
      }

      const tl = gsap.timeline()
      tl.fromTo(
        q('[data-loader-inner]'),
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.35, ease: 'power3.out' },
      )
        .to(fill, {
          scaleX: 1,
          duration: 0.9,
          ease: 'power2.inOut',
          onUpdate() {
            if (pctEl) {
              pctEl.textContent = `${Math.round(this.progress() * 100)}%`
            }
          },
        })
        .to(el, {
          opacity: 0,
          duration: 0.35,
          ease: 'power2.inOut',
          onStart: signalSystemReady,
          onComplete: () => setGone(true),
        })
    }, el)

    return () => ctx.revert()
  }, [gone, reduced])

  if (gone) return null

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-label="Loading portfolio"
      className="fixed inset-0 z-[95] flex items-center justify-center bg-bg px-6"
    >
      <div data-loader-inner className="w-full max-w-[240px] text-center">
        <p className="font-display text-lg font-bold tracking-tight text-text">
          Ankit Jha<span className="text-accent">.</span>
        </p>
        <p className="mt-1 font-mono text-xs uppercase tracking-wider text-muted">
          Portfolio
        </p>
        <div className="mt-5 h-[2px] w-full overflow-hidden rounded-full bg-border">
          <div
            data-loader-fill
            style={{ transform: 'scaleX(0)', transformOrigin: '0 50%' }}
            className="h-full w-full bg-accent"
          />
        </div>
        <p data-loader-pct className="mt-2 font-mono text-xs text-muted">
          0%
        </p>
      </div>
    </div>
  )
}
