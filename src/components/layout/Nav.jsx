import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { FiCommand, FiMenu, FiX } from 'react-icons/fi'
import { gsap, MOTION_EASE } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useResponsive'
import { usePalette } from '../../hooks/usePalette'
import Magnetic from '../shared/Magnetic'
import ThemeToggle from '../shared/ThemeToggle'

const NAV_LINKS = [
  { to: '/work', label: 'Work' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Nav() {
  const [hidden, setHidden] = useState(false)
  const [openPath, setOpenPath] = useState(null)
  const lastScrollY = useRef(0)

  const { pathname } = useLocation()
  const { isOpen, openPalette } = usePalette()
  const reduced = useReducedMotion()

  const navListRef = useRef(null)
  const indicatorRef = useRef(null)
  const linkRefs = useRef({})
  const drawerRef = useRef(null)

  const mobileOpen = openPath === pathname

  const moveIndicatorTo = useCallback(
    (targetEl, immediate = false) => {
      const indicator = indicatorRef.current
      const list = navListRef.current
      if (!indicator || !list) return

      if (!targetEl) {
        gsap.to(indicator, { opacity: 0, duration: reduced || immediate ? 0 : 0.2 })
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
    const activeRoute = NAV_LINKS.find((item) =>
      item.to === '/work' ? pathname.startsWith('/work') : pathname === item.to,
    )
    return activeRoute ? linkRefs.current[activeRoute.to] : null
  }, [pathname])

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      moveIndicatorTo(getActiveLinkEl(), false)
    })
    const onResize = () => moveIndicatorTo(getActiveLinkEl(), true)
    window.addEventListener('resize', onResize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
    }
  }, [getActiveLinkEl, moveIndicatorTo])

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY
      if (currentY < 64) {
        setHidden(false)
      } else if (currentY > lastScrollY.current + 8) {
        setHidden(true)
      } else if (currentY < lastScrollY.current - 8) {
        setHidden(false)
      }
      lastScrollY.current = currentY
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpenPath(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  useEffect(() => {
    const drawer = drawerRef.current
    if (!mobileOpen || !drawer || reduced) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        drawer,
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.35, ease: MOTION_EASE.out, clearProps: 'transform,opacity' },
      )
      gsap.fromTo(
        drawer.querySelectorAll('[data-drawer-item]'),
        { opacity: 0, x: -10 },
        {
          opacity: 1,
          x: 0,
          duration: 0.35,
          stagger: 0.05,
          ease: MOTION_EASE.out,
          clearProps: 'transform,opacity',
        },
      )
    }, drawer)

    return () => ctx.revert()
  }, [mobileOpen, reduced])

  return (
    <header
      className={`pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-3 transition-transform duration-base ease-out sm:px-6 ${
        hidden && !mobileOpen ? '-translate-y-[120%]' : 'translate-y-0'
      }`}
    >
      <nav
        aria-label="Primary"
        className="pointer-events-auto mx-auto flex h-14 max-w-4xl items-center justify-between gap-3 rounded-full border border-border/80 bg-bg/85 px-3 shadow-md backdrop-blur-md sm:px-4"
      >
        <Magnetic strength={0.2}>
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center rounded-full px-3 font-display text-sm font-bold tracking-tight text-text transition-colors duration-fast hover:text-accent sm:text-base"
          >
            Ankit Jha<span className="text-accent">.</span>
          </Link>
        </Magnetic>

        <div
          ref={navListRef}
          onMouseLeave={() => moveIndicatorTo(getActiveLinkEl())}
          className="relative hidden items-center gap-1 md:flex"
        >
          <span
            ref={indicatorRef}
            aria-hidden="true"
            style={{ opacity: 0 }}
            className="pointer-events-none absolute left-0 top-1/2 h-9 -translate-y-1/2 rounded-full border border-border bg-surface-2"
          />
          {NAV_LINKS.map((item) => (
            <Magnetic key={item.to} strength={0.18}>
              <NavLink
                ref={(el) => {
                  linkRefs.current[item.to] = el
                }}
                to={item.to}
                onMouseEnter={(e) => moveIndicatorTo(e.currentTarget)}
                onFocus={(e) => moveIndicatorTo(e.currentTarget)}
                className={({ isActive }) =>
                  `relative z-10 inline-flex min-h-[44px] items-center rounded-full px-4 font-mono text-xs uppercase tracking-wider transition-colors duration-fast ${
                    isActive ? 'text-accent' : 'text-muted hover:text-text'
                  }`
                }
              >
                {item.label}
              </NavLink>
            </Magnetic>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <Magnetic strength={0.2}>
            <button
              type="button"
              onClick={openPalette}
              aria-expanded={isOpen}
              aria-label="Open command palette"
              title="Command palette (K or Ctrl+K)"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-border bg-surface px-3.5 font-mono text-xs text-muted transition-colors duration-fast hover:border-accent hover:text-text"
            >
              <FiCommand className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">K</span>
            </button>
          </Magnetic>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-border bg-surface text-text transition-colors duration-fast hover:border-accent md:hidden"
          >
            {mobileOpen ? <FiX className="h-4 w-4" aria-hidden="true" /> : <FiMenu className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div
          ref={drawerRef}
          id="mobile-nav-drawer"
          className="pointer-events-auto mx-auto mt-2 max-w-4xl rounded-md border border-border bg-surface/95 p-3 shadow-lg backdrop-blur-md md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                data-drawer-item
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center justify-between rounded-sm px-4 font-mono text-sm uppercase tracking-wider transition-colors duration-fast ${
                    isActive ? 'bg-surface-2 text-accent' : 'text-text hover:bg-surface-2'
                  }`
                }
              >
                <span>{item.label}</span>
                <span className="text-xs text-muted" aria-hidden="true">→</span>
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
