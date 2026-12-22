import { useCallback, useEffect, useRef } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { FiCommand, FiSend } from 'react-icons/fi'
import { gsap, MOTION_EASE } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useResponsive'
import { usePalette } from '../../hooks/usePalette'
import Magnetic from '../shared/Magnetic'
import ThemeToggle from '../shared/ThemeToggle'

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/work', label: 'Work' },
  { to: '/about', label: 'About' },
]

function isNavActive(to, pathname) {
  if (to === '/') return pathname === '/'
  if (to === '/work') return pathname === '/work' || pathname.startsWith('/work/')
  return pathname === to
}

export default function Nav() {
  const { pathname } = useLocation()
  const { isOpen, openPalette } = usePalette()
  const reduced = useReducedMotion()

  const navListRef = useRef(null)
  const indicatorRef = useRef(null)
  const linkRefs = useRef({})
  const hasMountedRef = useRef(false)

  const moveIndicatorTo = useCallback(
    (targetEl, immediate = false) => {
      const indicator = indicatorRef.current
      const list = navListRef.current
      if (!indicator || !list) return

      if (!targetEl) {
        gsap.to(indicator, {
          opacity: 0,
          duration: reduced || immediate ? 0 : 0.2,
          ease: MOTION_EASE.out,
        })
        return
      }

      const listRect = list.getBoundingClientRect()
      const elRect = targetEl.getBoundingClientRect()
      const x = elRect.left - listRect.left
      const width = elRect.width

      if (reduced || immediate) {
        gsap.set(indicator, { x, width, opacity: 1 })
        return
      }

      gsap.to(indicator, {
        x,
        width,
        opacity: 1,
        duration: 0.45,
        ease: MOTION_EASE.out,
      })
    },
    [reduced],
  )

  const getActiveLinkEl = useCallback(() => {
    const activeRoute = NAV_LINKS.find((item) => isNavActive(item.to, pathname))
    return activeRoute ? linkRefs.current[activeRoute.to] : null
  }, [pathname])

  useEffect(() => {
    const immediate = !hasMountedRef.current
    hasMountedRef.current = true

    const raf = requestAnimationFrame(() => {
      moveIndicatorTo(getActiveLinkEl(), immediate)
    })
    let cancelled = false
    document.fonts?.ready?.then(() => {
      if (!cancelled) moveIndicatorTo(getActiveLinkEl(), true)
    })
    const onResize = () => moveIndicatorTo(getActiveLinkEl(), true)
    window.addEventListener('resize', onResize)

    return () => {
      cancelled = true
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
    }
  }, [getActiveLinkEl, moveIndicatorTo])

  return (
    <header className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center px-2 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] sm:bottom-6 sm:px-6 sm:pb-0">
      <nav
        aria-label="Primary"
        className="pointer-events-auto inline-flex max-w-full items-center gap-0.5 rounded-full border border-border bg-surface/95 p-1 shadow-lg backdrop-blur-md sm:gap-1 sm:p-1.5"
      >
        <div ref={navListRef} className="relative flex items-center gap-0.5 sm:gap-1">
          <span
            ref={indicatorRef}
            aria-hidden="true"
            style={{ opacity: 0 }}
            className="pointer-events-none absolute inset-y-0 left-0 rounded-full bg-text shadow-sm"
          />

          {NAV_LINKS.map((item) => {
            const active = isNavActive(item.to, pathname)
            return (
              <Magnetic key={item.to} strength={0.14}>
                <NavLink
                  ref={(el) => {
                    linkRefs.current[item.to] = el
                  }}
                  to={item.to}
                  end={item.to === '/'}
                  className={`relative z-10 inline-flex min-h-[44px] items-center whitespace-nowrap rounded-full px-2 text-xs font-medium tracking-tight transition-colors duration-fast sm:px-4 sm:text-sm ${
                    active
                      ? 'text-bg'
                      : 'text-muted hover:bg-surface-2 hover:text-text active:bg-surface-2 active:text-text'
                  }`}
                >
                  {item.label}
                </NavLink>
              </Magnetic>
            )
          })}
        </div>

        <span aria-hidden="true" className="mx-0.5 h-5 w-px shrink-0 bg-border sm:mx-1" />

        <div className="flex items-center gap-0.5 sm:gap-1">
          <Magnetic strength={0.16}>
            <NavLink
              to="/contact"
              aria-label="Contact"
              className={({ isActive }) =>
                `inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-full bg-accent px-3 text-xs font-medium text-surface transition-all duration-fast hover:opacity-90 active:opacity-90 sm:px-4 sm:text-sm ${
                  isActive ? 'ring-2 ring-accent/40 ring-offset-2 ring-offset-surface' : ''
                }`
              }
            >
              <FiSend className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Contact</span>
            </NavLink>
          </Magnetic>

          <Magnetic strength={0.16}>
            <button
              type="button"
              onClick={openPalette}
              aria-expanded={isOpen}
              aria-label="Open command palette"
              title="Command palette (K or Ctrl+K)"
              className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center gap-1.5 rounded-full px-2.5 font-mono text-xs text-muted transition-colors duration-fast hover:bg-surface-2 hover:text-text active:bg-surface-2 active:text-text sm:px-3"
            >
              <FiCommand className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">K</span>
            </button>
          </Magnetic>

          <ThemeToggle className="border-0 bg-transparent hover:bg-surface-2 active:bg-surface-2" />
        </div>
      </nav>
    </header>
  )
}
