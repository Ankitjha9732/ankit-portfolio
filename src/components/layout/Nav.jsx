import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { FiCommand } from 'react-icons/fi'
import { usePalette } from '../../hooks/usePalette'
import { profile } from '../../data/profile'

const LINKS = [
  { to: '/work', label: 'Work' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Nav() {
  const { isOpen, openPalette } = usePalette()
  const navRef = useRef(null)
  const menuButtonRef = useRef(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 8)
    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })

    return () => window.removeEventListener('scroll', updateScrollState)
  }, [])

  useEffect(() => {
    if (!mobileMenuOpen) return

    const handlePointerDown = (event) => {
      if (!navRef.current?.contains(event.target)) {
        setMobileMenuOpen(false)
      }
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [mobileMenuOpen])

  const closeMenu = () => setMobileMenuOpen(false)
  const openCommandPalette = () => {
    closeMenu()
    openPalette()
  }

  return (
    <header
      ref={navRef}
      className={`fixed inset-x-0 top-0 z-[70] border-b transition-all duration-300 motion-reduce:transition-none ${
        isScrolled
          ? 'border-black/5 bg-white/75 shadow-sm backdrop-blur-xl'
          : 'border-transparent bg-transparent shadow-none backdrop-blur-0'
      }`}
    >
      <nav
        aria-label="Primary"
        className="relative mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:h-[88px] lg:px-12 xl:px-16"
      >
        <Link
          to="/"
          onClick={closeMenu}
          className="inline-flex min-h-11 shrink-0 items-center font-display text-sm font-bold tracking-tight text-[#111111] sm:text-lg"
          aria-label={`${profile.name} home`}
        >
          {profile.name}
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {LINKS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `inline-flex min-h-11 items-center text-sm font-medium transition-colors duration-fast hover:text-[#111111] ${
                  isActive ? 'text-[#111111]' : 'text-[#555555]'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openCommandPalette}
            aria-expanded={isOpen}
            aria-label="Open command palette"
            title="Command palette (K or Ctrl+K)"
            className="hidden min-h-11 min-w-11 items-center justify-center rounded-full text-[#555555] transition-colors hover:bg-black/5 hover:text-[#111111] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] md:inline-flex"
          >
            <FiCommand className="h-4 w-4" aria-hidden="true" />
          </button>

          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-11 shrink-0 items-center justify-center rounded-full bg-[#111111] px-5 text-sm font-semibold text-white transition-transform duration-fast hover:-translate-y-0.5 md:inline-flex"
          >
            View Resume
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-primary-menu"
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#111111] transition-colors hover:bg-black/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] md:hidden"
          >
            <span className="sr-only">{mobileMenuOpen ? 'Close menu' : 'Open menu'}</span>
            <span className="flex w-5 flex-col gap-[5px]" aria-hidden="true">
              <span className={`h-0.5 w-full rounded-full bg-current transition-transform duration-200 motion-reduce:transition-none ${mobileMenuOpen ? 'translate-y-[7px] rotate-45' : ''}`} />
              <span className={`h-0.5 w-full rounded-full bg-current transition-opacity duration-200 motion-reduce:transition-none ${mobileMenuOpen ? 'opacity-0' : ''}`} />
              <span className={`h-0.5 w-full rounded-full bg-current transition-transform duration-200 motion-reduce:transition-none ${mobileMenuOpen ? '-translate-y-[7px] -rotate-45' : ''}`} />
            </span>
          </button>
        </div>

        <div
          id="mobile-primary-menu"
          aria-hidden={!mobileMenuOpen}
          inert={!mobileMenuOpen}
          className={`absolute right-5 top-full z-40 mt-2 w-[min(20rem,calc(100vw-2.5rem))] rounded-2xl border border-border bg-white/90 p-3 shadow-lg backdrop-blur-xl transition-all duration-200 ease-out motion-reduce:transition-none sm:right-8 md:hidden ${
            mobileMenuOpen
              ? 'visible translate-y-0 opacity-100'
              : 'invisible -translate-y-2 opacity-0 pointer-events-none'
          }`}
        >
          <div className="flex flex-col gap-1">
            {LINKS.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `inline-flex min-h-12 items-center rounded-xl px-4 text-sm font-medium transition-colors hover:bg-black/5 ${
                    isActive ? 'text-[#111111]' : 'text-[#555555]'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}

            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="mt-1 inline-flex min-h-12 items-center justify-center rounded-xl bg-[#111111] px-4 text-sm font-semibold text-white transition-transform duration-fast hover:-translate-y-0.5"
            >
              View Resume
            </a>

            <button
              type="button"
              onClick={openCommandPalette}
              className="mt-1 inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-sm font-medium text-[#555555] transition-colors hover:bg-black/5 hover:text-[#111111]"
            >
              <FiCommand className="h-4 w-4" aria-hidden="true" />
              Command palette
            </button>
          </div>
        </div>
      </nav>
    </header>
  )
}
