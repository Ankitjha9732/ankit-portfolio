import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { gsap, MOTION_EASE } from '../lib/gsap'
import { onSystemReady } from '../lib/systemStart'
import { useGraphicQuality, useReducedMotion } from '../hooks/useResponsive'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import ErrorBoundary from '../components/layout/ErrorBoundary'
import Magnetic from '../components/shared/Magnetic'
import HeroLayers from '../features/hero/HeroLayers'
import HeroFallback from '../features/hero/HeroFallback'
import ProjectCard from '../features/work/ProjectCard'
import { featuredProjects } from '../data/projects'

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
    title: 'Ankit Jha — Frontend & Full-Stack Developer',
    description:
      'I build responsive, motion-rich web apps and ship them full-stack with the MERN stack.',
    path: '/',
  })
  const heroRef = useRef(null)
  const pageRef = useRef(null)
  const quality = useGraphicQuality()
  const reduced = useReducedMotion()
  const [webglReady] = useState(() => hasWebGL())

  const show3D = quality === 'high' && !reduced && webglReady

  useEffect(() => {
    const el = heroRef.current
    const page = pageRef.current
    if (!el || !page || reduced) return

    let ctx
    const unsubscribe = onSystemReady(() => {
      ctx = gsap.context(() => {
        gsap.fromTo(
          el.querySelectorAll('[data-hero-reveal]'),
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.08,
            ease: MOTION_EASE.out,
            clearProps: 'transform,opacity',
          },
        )

        gsap.to(el.querySelector('[data-hero-content]'), {
          y: -36,
          opacity: 0.85,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5,
          },
        })

        const workCards = page.querySelectorAll('[data-home-work-card]')
        if (workCards.length) {
          gsap.fromTo(
            workCards,
            { opacity: 0, y: 34 },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              stagger: 0.1,
              ease: MOTION_EASE.out,
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: workCards[0],
                start: 'top 84%',
                once: true,
              },
            },
          )
        }

        page.querySelectorAll('[data-home-section]').forEach((sec) => {
          gsap.fromTo(
            sec,
            { opacity: 0, y: 28 },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              ease: MOTION_EASE.out,
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: sec,
                start: 'top 85%',
                once: true,
              },
            },
          )
        })
      }, page)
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
        className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden py-16 md:py-24"
      >
        <HeroLayers containerRef={heroRef} />

        <div data-hero-content className="container-port relative z-10 grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div
              data-hero-reveal
              className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface px-3.5 py-1.5 shadow-sm"
            >
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
              <span className="font-mono text-xs text-text">Open to full-stack roles</span>
            </div>

            <h1
              id="hero-heading"
              data-hero-reveal
              className="mt-6 font-display font-bold leading-[0.95] tracking-tight text-text"
              style={{ fontSize: 'var(--text-hero)' }}
            >
              Ankit Jha
            </h1>

            <p
              data-hero-reveal
              className="mt-4 font-mono text-xs uppercase tracking-wider text-accent sm:text-sm"
            >
              Frontend Developer · React.js · MERN Stack
            </p>

            <p
              data-hero-reveal
              className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            >
              I build responsive, motion-rich web apps and ship them full-stack with the MERN stack.
            </p>

            <div data-hero-reveal className="mt-8 flex flex-wrap items-center gap-3.5">
              <Magnetic strength={0.25}>
                <Link
                  to="/work"
                  className="inline-flex min-h-[44px] items-center rounded-full bg-accent px-6 font-mono text-xs uppercase tracking-wider text-surface transition-opacity duration-fast hover:opacity-90"
                >
                  View work
                </Link>
              </Magnetic>

              <Magnetic strength={0.2}>
                <a
                  href="/resume.pdf"
                  download="Ankit_Jha_Resume.pdf"
                  className="inline-flex min-h-[44px] items-center rounded-full border border-border bg-surface px-6 font-mono text-xs uppercase tracking-wider text-text transition-colors duration-fast hover:border-accent hover:text-accent"
                >
                  Download resume
                </a>
              </Magnetic>

              <a
                href="mailto:ankitjha87889@gmail.com"
                className="inline-flex min-h-[44px] items-center px-3 font-mono text-xs uppercase tracking-wider text-muted transition-colors duration-fast hover:text-text"
              >
                Email
              </a>
            </div>
          </div>

          <div data-hero-reveal className="flex justify-center lg:col-span-5 lg:justify-end">
            {show3D ? (
              <ErrorBoundary>
                <Suspense fallback={<HeroFallback />}>
                  <HeroScene />
                </Suspense>
              </ErrorBoundary>
            ) : (
              <HeroFallback />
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
