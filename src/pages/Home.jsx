import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { gsap, MOTION_EASE } from '../lib/gsap'
import { onSystemReady } from '../lib/systemStart'
import { useGraphicQuality, useReducedMotion } from '../hooks/useResponsive'
import { useHeroPointer } from '../hooks/useHeroPointer'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import ErrorBoundary from '../components/layout/ErrorBoundary'
import Magnetic from '../components/shared/Magnetic'
import SplitReveal from '../components/shared/SplitReveal'
import DotGridBackground from '../components/shared/DotGrid/DotGridBackground'
import HeroLayers from '../features/hero/HeroLayers'
import HeroFallback from '../features/hero/HeroFallback'
import ProjectCard from '../features/work/ProjectCard'
import { featuredProjects } from '../data/projects'
import { profile } from '../data/profile'

const HeroScene = lazy(() => import('../features/hero/HeroScene'))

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
  const scrollProgressRef = useRef(0)
  const scrollSubscribersRef = useRef(new Set())

  const quality = useGraphicQuality()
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

  const subscribeScroll = useCallback((listener) => {
    scrollSubscribersRef.current.add(listener)
    return () => {
      scrollSubscribersRef.current.delete(listener)
    }
  }, [])

  const enablePointer = !reduced && desktopPointer
  const { pointerRef, subscribePointer } = useHeroPointer(heroRef, enablePointer)

  const show3D = quality === 'high' && !reduced && webglReady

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

          const isMobile = window.matchMedia('(max-width: 767px)').matches
          const tl = gsap.timeline({ defaults: { ease: MOTION_EASE.out } })
          const badges = el.querySelectorAll('[data-hero-badge]')
          const layers = el.querySelectorAll('[data-hero-layer]')
          const heading = el.querySelector('#hero-heading')
          const titleItems = el.querySelectorAll('#hero-heading [data-split-item]')
          const kicker = el.querySelector('[data-hero-kicker]')
          const positioning = el.querySelector('[data-hero-positioning]')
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

          if (isMobile) {
            const copyTargets = [heading, positioning].filter(Boolean)
            if (copyTargets.length) {
              tl.from(
                copyTargets,
                {
                  opacity: 0,
                  y: 12,
                  duration: 0.5,
                  stagger: 0.06,
                  clearProps: 'transform,opacity',
                },
                0.06,
              )
            }
          } else {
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
          }

          if (kicker) {
            tl.from(
              kicker,
              { yPercent: 105, opacity: 0, duration: 0.65, clearProps: 'transform,opacity' },
              0.18,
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
              y: isMobile ? -16 : -40,
              opacity: isMobile ? 0.92 : 0.86,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top top',
                end: 'bottom top',
                scrub: isMobile ? 0.3 : 0.6,
                onUpdate: (self) => {
                  scrollProgressRef.current = self.progress
                  scrollSubscribersRef.current.forEach((fn) => fn(self.progress))
                },
              },
            })
          }

          const workCards = page.querySelectorAll('[data-home-work-card]')
          if (workCards.length) {
            gsap.from(workCards, {
              opacity: 0,
              y: isMobile ? 20 : 34,
              duration: isMobile ? 0.55 : 0.7,
              stagger: isMobile ? 0.07 : 0.1,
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
              y: isMobile ? 18 : 28,
              duration: isMobile ? 0.55 : 0.7,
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
        className="relative flex min-h-dvh items-center justify-center overflow-hidden pb-28 pt-16 md:py-24"
      >
        <DotGridBackground subscribePointer={subscribePointer} />
        <HeroLayers containerRef={heroRef} subscribePointer={subscribePointer} />

        {show3D && (
          <div
            data-hero-visual
            data-hero-fade
            className="pointer-events-none absolute bottom-[15%] right-[6%] z-[1] hidden w-[210px] lg:block xl:w-[230px]"
          >
            <ErrorBoundary>
              <Suspense fallback={null}>
                <HeroScene
                  pointerRef={pointerRef}
                  subscribePointer={subscribePointer}
                  scrollProgressRef={scrollProgressRef}
                  subscribeScroll={subscribeScroll}
                />
              </Suspense>
            </ErrorBoundary>
          </div>
        )}

        <div
          data-hero-content
          className="container-port relative z-10 flex flex-col items-center text-center"
        >
          <div className="flex max-w-2xl flex-col items-center">
            <img
              src={profile.avatarUrl}
              alt={profile.name}
              width={72}
              height={72}
              decoding="async"
              fetchPriority="high"
              data-hero-badge
              data-hero-fade
              className="h-[72px] w-[72px] rounded-full border border-border object-cover shadow-md"
            />

            <div
              data-hero-badge
              data-hero-fade
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 shadow-sm"
            >
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
              <span className="font-mono text-xs text-text">{profile.status}</span>
            </div>

            <SplitReveal
              as="h1"
              id="hero-heading"
              text={profile.name}
              data-hero-fade
              className="mt-5 max-w-full font-display text-[2.5rem] font-bold leading-[0.98] tracking-tight text-text sm:text-[length:clamp(2.75rem,6vw,4.75rem)]"
            />

            <div className="mt-4 overflow-hidden">
              <p
                data-hero-kicker
                data-hero-fade
                className="font-mono text-xs uppercase tracking-wider text-accent sm:text-sm"
              >
                {profile.title}
              </p>
            </div>

            <SplitReveal
              as="p"
              text={profile.positioning}
              data-hero-positioning
              data-hero-fade
              className="mt-4 max-w-xl text-base leading-relaxed text-text sm:text-lg"
            />

            <p data-hero-fade className="mt-2.5 max-w-lg text-sm text-muted">
              Based in {profile.location} · {profile.currentRole}
            </p>

            <div data-hero-actions data-hero-fade className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Magnetic strength={0.25}>
                <Link
                  to="/work"
                  className="inline-flex h-11 min-h-[44px] items-center justify-center rounded-full bg-accent px-6 font-mono text-xs uppercase tracking-wider text-surface transition-opacity duration-fast hover:opacity-90 active:opacity-90"
                >
                  View work
                </Link>
              </Magnetic>

              <Magnetic strength={0.2}>
                <a
                  href={profile.resumeUrl}
                  download="Ankit_Jha_Resume.pdf"
                  className="inline-flex h-11 min-h-[44px] items-center justify-center rounded-full border border-border bg-surface px-6 font-mono text-xs uppercase tracking-wider text-text transition-colors duration-fast hover:border-accent hover:text-accent active:border-accent active:text-accent"
                >
                  Download resume
                </a>
              </Magnetic>

              <a
                href={`mailto:${profile.email}`}
                className="inline-flex h-11 min-h-[44px] items-center px-3 font-mono text-xs uppercase tracking-wider text-muted transition-colors duration-fast hover:text-text active:text-text"
              >
                Email
              </a>
            </div>

            {!show3D && (
              <div data-hero-visual data-hero-fade className="mt-8 flex w-full justify-center sm:mt-10">
                <HeroFallback />
              </div>
            )}
          </div>
        </div>
      </section>

      <section aria-labelledby="selected-work-heading" className="border-t border-border py-20">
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
              className="inline-flex min-h-[44px] items-center font-mono text-xs uppercase tracking-wider text-accent hover:underline active:underline"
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
              className="inline-flex min-h-[44px] items-center rounded-full border border-border bg-surface px-6 font-mono text-xs uppercase tracking-wider text-text transition-colors duration-fast hover:border-accent hover:text-accent active:border-accent active:text-accent"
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
              className="inline-flex min-h-[44px] items-center rounded-full bg-accent px-6 font-mono text-xs uppercase tracking-wider text-surface transition-opacity duration-fast hover:opacity-90 active:opacity-90"
            >
              Get in touch
            </Link>
          </Magnetic>
        </div>
      </section>
    </div>
  )
}
