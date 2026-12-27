import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { gsap, MOTION_EASE } from '../lib/gsap'
import { onSystemReady } from '../lib/systemStart'
import { useReducedMotion } from '../hooks/useResponsive'
import { useHeroPointer } from '../hooks/useHeroPointer'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import Magnetic from '../components/shared/Magnetic'
import SplitReveal from '../components/shared/SplitReveal'
import DotGridBackground from '../components/shared/DotGrid/DotGridBackground'
import DitherVeil from '../components/shared/DitherVeil/DitherVeil'
import HeroLayers from '../features/hero/HeroLayers'
import ProjectCard from '../features/work/ProjectCard'
import { featuredProjects } from '../data/projects'
import { profile } from '../data/profile'

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}

export default function Home() {
  useDocumentMeta({
    title: `${profile.name} — ${profile.title}`,
    description: profile.positioning,
    path: '/',
  })

  const heroRef = useRef(null)
  const pageRef = useRef(null)

  const reduced = useReducedMotion()
  const [webglReady] = useState(() => hasWebGL())
  const [desktopPointer, setDesktopPointer] = useState(() => {
    if (typeof window === 'undefined') return false
    try {
      return (
        window.innerWidth >= 768 &&
        !window.matchMedia('(hover: none), (pointer: coarse)').matches
      )
    } catch {
      return false
    }
  })

  useEffect(() => {
    const update = () => {
      setDesktopPointer(
        window.innerWidth >= 768 &&
          !window.matchMedia('(hover: none), (pointer: coarse)').matches,
      )
    }
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const enablePointer = !reduced && desktopPointer
  const { subscribePointer } = useHeroPointer(heroRef, enablePointer)

  useEffect(() => {
    const el = heroRef.current
    const page = pageRef.current
    if (!el || !page) return

    let ctx
    const unsubscribe = onSystemReady(() => {
      try {
        ctx = gsap.context(() => {
          if (reduced) {
            gsap.from(el.querySelectorAll('[data-hero-fade]'), {
              opacity: 0,
              duration: 0.35,
              ease: 'none',
              clearProps: 'opacity',
            })
            return
          }

          const tl = gsap.timeline({ defaults: { ease: MOTION_EASE.out } })
          const badges = el.querySelectorAll('[data-hero-badge]')
          const layers = el.querySelectorAll('[data-hero-layer]')
          const titleItems = el.querySelectorAll('#hero-heading [data-split-item]')
          const kicker = el.querySelector('[data-hero-kicker]')
          const positioningItems = el.querySelectorAll('[data-hero-positioning] [data-split-item]')
          const actions = el.querySelector('[data-hero-actions]')
          const visual = el.querySelector('[data-hero-visual]')

          if (badges.length) {
            tl.from(
              badges,
              { opacity: 0, y: 14, duration: 0.55, stagger: 0.06, clearProps: 'transform,opacity' },
              0,
            )
          }

          if (layers.length) {
            tl.from(
              layers,
              { opacity: 0, scale: 0.94, duration: 0.6, stagger: 0.04, clearProps: 'opacity,scale' },
              0.04,
            )
          }

          if (titleItems.length) {
            tl.from(
              titleItems,
              {
                yPercent: 115,
                opacity: 0,
                duration: 0.85,
                stagger: 0.09,
                clearProps: 'transform,opacity',
              },
              0.06,
            )
          }

          if (kicker) {
            tl.from(
              kicker,
              { yPercent: 105, opacity: 0, duration: 0.65, clearProps: 'transform,opacity' },
              0.18,
            )
          }

          if (positioningItems.length) {
            tl.from(
              positioningItems,
              {
                yPercent: 110,
                opacity: 0,
                duration: 0.6,
                stagger: 0.016,
                clearProps: 'transform,opacity',
              },
              0.24,
            )
          }

          if (actions) {
            tl.from(
              actions,
              { opacity: 0, y: 18, duration: 0.6, clearProps: 'transform,opacity' },
              0.34,
            )
          }

          if (visual) {
            tl.from(
              visual,
              { opacity: 0, y: 20, scale: 0.96, duration: 0.75, clearProps: 'transform,opacity,scale' },
              0.22,
            )
          }

          const heroContent = el.querySelector('[data-hero-content]')
          if (heroContent) {
            gsap.to(heroContent, {
              y: -40,
              opacity: 0.86,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top top',
                end: 'bottom top',
                scrub: 0.6,
              },
            })
          }

          const workCards = page.querySelectorAll('[data-home-work-card]')
          if (workCards.length) {
            gsap.from(workCards, {
              opacity: 0,
              y: 34,
              duration: 0.7,
              stagger: 0.1,
              ease: MOTION_EASE.out,
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: workCards[0],
                start: 'top 84%',
                once: true,
              },
            })
          }

          page.querySelectorAll('[data-home-section]').forEach((sec) => {
            gsap.from(sec, {
              opacity: 0,
              y: 28,
              duration: 0.7,
              ease: MOTION_EASE.out,
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: sec,
                start: 'top 85%',
                once: true,
              },
            })
          })
        }, page)
      } catch {
        // Leave content visible if animation initialization fails
      }
    })

    return () => {
      unsubscribe()
      if (ctx) ctx.revert()
    }
  }, [reduced])

  return (
    <div ref={pageRef}>
      <section
        ref={heroRef}
        aria-labelledby="hero-heading"
        className="relative flex min-h-[100svh] items-center justify-center overflow-hidden pb-32 pt-16 md:py-32 lg:py-36"
      >
        <DotGridBackground subscribePointer={subscribePointer} />
        <HeroLayers containerRef={heroRef} subscribePointer={subscribePointer} />

        <div
          data-hero-content
          className="container-port relative z-10 grid items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-16"
        >
          {/* Right Column on Desktop, First on Mobile: Portrait with DitherVeil */}
          <div
            role="img"
            aria-label={profile.name}
            data-hero-visual
            data-hero-fade
            className="order-first flex justify-center lg:order-last lg:col-span-5 lg:justify-end"
          >
            <div className="relative aspect-[876/969] w-[210px] sm:w-[280px] lg:w-full lg:max-w-[420px]">
              {webglReady ? (
                <DitherVeil src="/portrait-cutout.webp" brightness={0.22} />
              ) : (
                <img
                  src="/portrait-cutout.webp"
                  alt={profile.name}
                  className="h-full w-full object-contain"
                  decoding="async"
                />
              )}
            </div>
          </div>

          {/* Left Column on Desktop, Second on Mobile: Editorial Typography & Actions */}
          <div className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
            <div
              data-hero-badge
              data-hero-fade
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1 shadow-sm sm:px-4 sm:py-1.5"
            >
              <span className="h-2 w-2 rounded-full bg-accent animate-pulse" aria-hidden="true" />
              <span className="text-[11px] font-medium tracking-wide text-text sm:text-xs">{profile.status}</span>
            </div>

            <SplitReveal
              as="h1"
              id="hero-heading"
              text={profile.name}
              data-hero-fade
              className="mt-4 sm:mt-6 font-display font-bold tracking-tight text-text"
              style={{ fontSize: 'clamp(2.5rem, 7.5vw, 5.25rem)', lineHeight: '0.96' }}
            />

            <div className="mt-3 overflow-hidden">
              <p
                data-hero-kicker
                data-hero-fade
                className="kicker text-[11px] sm:text-xs tracking-[0.14em]"
              >
                {profile.title} &bull; MERN Stack &amp; React Specialist
              </p>
            </div>

            <SplitReveal
              as="p"
              text={profile.positioning}
              data-hero-positioning
              data-hero-fade
              className="mt-4 sm:mt-5 max-w-xl text-sm font-normal leading-relaxed text-muted sm:text-lg"
            />

            <p data-hero-fade className="mt-2.5 sm:mt-3 text-xs tracking-wide text-text-muted">
              Based in {profile.location} &middot; {profile.currentRole}
            </p>

            <div
              data-hero-actions
              data-hero-fade
              className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
            >
              <Magnetic strength={0.25}>
                <Link
                  to="/work"
                  className="inline-flex h-11 sm:h-12 min-h-[44px] sm:min-h-[48px] items-center justify-center rounded-full bg-accent px-6 sm:px-7 text-xs font-semibold uppercase tracking-wider text-surface shadow-md transition-all duration-fast hover:opacity-95 hover:shadow-lg"
                >
                  View My Work
                </Link>
              </Magnetic>

              <Magnetic strength={0.2}>
                <a
                  href={profile.resumeUrl}
                  download="Ankit_Jha_Resume.pdf"
                  className="inline-flex h-11 sm:h-12 min-h-[44px] sm:min-h-[48px] items-center justify-center rounded-full border border-border bg-surface px-6 sm:px-7 text-xs font-semibold uppercase tracking-wider text-text transition-colors duration-fast hover:border-accent hover:text-accent"
                >
                  Download Resume
                </a>
              </Magnetic>

              <a
                href={`mailto:${profile.email}`}
                className="inline-flex h-11 sm:h-12 min-h-[44px] sm:min-h-[48px] items-center px-3 sm:px-4 text-xs font-medium uppercase tracking-wider text-muted transition-colors duration-fast hover:text-text"
              >
                Email
              </a>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="selected-work-heading" className="border-t border-border py-24 md:py-32">
        <div className="container-port">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="kicker">Selected work</p>
              <h2
                id="selected-work-heading"
                className="mt-2 font-display font-bold text-text"
                style={{ fontSize: 'var(--text-h2)' }}
              >
                Featured projects
              </h2>
            </div>
            <Link
              to="/work"
              className="inline-flex min-h-[44px] items-center font-mono text-xs uppercase tracking-wider text-accent hover:underline"
            >
              View work →
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featuredProjects.map((project, index) => (
              <div key={project.slug} data-home-work-card className="h-full">
                <ProjectCard project={project} index={index} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        data-home-section
        aria-labelledby="home-about-heading"
        className="border-t border-border py-20"
      >
        <div className="container-port grid gap-8 md:grid-cols-12 md:items-center">
          <div className="md:col-span-8">
            <p className="kicker">About</p>
            <h2
              id="home-about-heading"
              className="mt-2 font-display font-bold text-text"
              style={{ fontSize: 'var(--text-h2)' }}
            >
              Shipping full-stack MERN products
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
              Final-year B.Tech student in Computer Science Engineering (AI and ML) with a diploma
              in CSE. I focus on responsive React interfaces, Node and Express REST APIs, and
              MongoDB data operations.
            </p>
          </div>
          <div className="flex md:col-span-4 md:justify-end">
            <Link
              to="/about"
              className="inline-flex min-h-[44px] items-center rounded-full border border-border bg-surface px-6 font-mono text-xs uppercase tracking-wider text-text transition-colors duration-fast hover:border-accent hover:text-accent"
            >
              More about me
            </Link>
          </div>
        </div>
      </section>

      <section
        data-home-section
        aria-labelledby="home-contact-heading"
        className="border-t border-border py-20"
      >
        <div className="container-port flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="kicker">Contact</p>
            <h2
              id="home-contact-heading"
              className="mt-2 font-display font-bold text-text"
              style={{ fontSize: 'var(--text-h2)' }}
            >
              Open to full-stack roles
            </h2>
            <p className="mt-2 text-muted">
              Looking for a full-stack developer opportunity to contribute to collaborative product
              development.
            </p>
          </div>
          <Magnetic strength={0.2}>
            <Link
              to="/contact"
              className="inline-flex min-h-[44px] items-center rounded-full bg-accent px-6 font-mono text-xs uppercase tracking-wider text-surface transition-opacity duration-fast hover:opacity-90"
            >
              Get in touch
            </Link>
          </Magnetic>
        </div>
      </section>
    </div>
  )
}
