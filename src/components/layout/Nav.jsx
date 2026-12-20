import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { FiCommand, FiMenu, FiX } from 'react-icons/fi'
import ThemeToggle from '../shared/ThemeToggle'
import { usePalette } from '../../hooks/usePalette'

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
  const mobileOpen = openPath === pathname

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

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-bg/80 backdrop-blur-md transition-transform duration-base ease-out ${
        hidden && !mobileOpen ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <nav aria-label="Primary" className="container-port flex h-16 items-center justify-between gap-4">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center font-display text-base font-bold tracking-tight text-text transition-colors duration-fast hover:text-accent"
        >
          Ankit Jha<span className="text-accent">.</span>
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `inline-flex min-h-[44px] items-center font-mono text-xs uppercase tracking-wider transition-colors duration-fast ${
                  isActive ? 'text-accent' : 'text-muted hover:text-text'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openPalette}
            aria-expanded={isOpen}
            aria-label="Open command palette"
            title="Command palette (K or Ctrl+K)"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-border bg-surface px-3 font-mono text-xs text-muted transition-colors duration-fast hover:border-accent hover:text-text"
          >
            <FiCommand className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">K</span>
          </button>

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
          id="mobile-nav-drawer"
          className="border-t border-border bg-bg px-4 py-4 md:hidden"
        >
          <div className="container-port flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center rounded-sm px-3 font-mono text-sm uppercase tracking-wider transition-colors duration-fast ${
                    isActive ? 'bg-surface text-accent' : 'text-text hover:bg-surface'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
