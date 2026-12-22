import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap, MOTION_EASE } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useResponsive'

export default function Footer() {
  const year = new Date().getFullYear()
  const reduced = useReducedMotion()
  const footerRef = useRef(null)

  useEffect(() => {
    const el = footerRef.current
    if (!el || reduced) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: MOTION_EASE.out,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 95%',
            once: true,
          },
        },
      )
    }, el)

    return () => ctx.revert()
  }, [reduced])

  return (
    <footer
      ref={footerRef}
      className="border-t border-border bg-bg pt-12 pb-[calc(7rem+env(safe-area-inset-bottom))] sm:pb-32"
    >
      <div className="container-port flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-base font-bold text-text">Ankit Jha</p>
          <p className="mt-1 font-mono text-xs text-muted">
            Frontend Developer · React.js · MERN Stack · Delhi, India
          </p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-0">
          <Link to="/work" className="inline-flex min-h-[44px] items-center font-mono text-xs uppercase tracking-wider text-muted transition-colors duration-fast hover:text-text active:text-text sm:min-h-0">
            Work
          </Link>
          <Link to="/about" className="inline-flex min-h-[44px] items-center font-mono text-xs uppercase tracking-wider text-muted transition-colors duration-fast hover:text-text active:text-text sm:min-h-0">
            About
          </Link>
          <Link to="/contact" className="inline-flex min-h-[44px] items-center font-mono text-xs uppercase tracking-wider text-muted transition-colors duration-fast hover:text-text active:text-text sm:min-h-0">
            Contact
          </Link>
          <a
            href="https://github.com/Ankitjha9732"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center font-mono text-xs uppercase tracking-wider text-muted transition-colors duration-fast hover:text-text active:text-text sm:min-h-0"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/ankitjhaa/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center font-mono text-xs uppercase tracking-wider text-muted transition-colors duration-fast hover:text-text active:text-text sm:min-h-0"
          >
            LinkedIn
          </a>
          <a
            href="mailto:ankitjha87889@gmail.com"
            className="inline-flex min-h-[44px] items-center font-mono text-xs uppercase tracking-wider text-muted transition-colors duration-fast hover:text-text active:text-text sm:min-h-0"
          >
            Email
          </a>
        </nav>

        <p className="font-mono text-xs text-muted">© {year} Ankit Jha</p>
      </div>
    </footer>
  )
}
