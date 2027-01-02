import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap, MOTION_EASE } from '../lib/gsap'
import { onSystemReady } from '../lib/systemStart'
import { useReducedMotion } from '../hooks/useResponsive'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import Magnetic from '../components/shared/Magnetic'
import SplitReveal from '../components/shared/SplitReveal'
import ProjectCard from '../features/work/ProjectCard'
import { featuredProjects } from '../data/projects'
import { profile } from '../data/profile'

export default function Home() {
  useDocumentMeta({
    title: `${profile.name} — ${profile.title}`,
    description: profile.positioning,
    path: '/',
  })

  const heroRef = useRef(null)
  const pageRef = useRef(null)

  const reduced = useReducedMotion()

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
          const layers = el.querySelectorAll('[data-hero-layer]')
          const titleItems = el.querySelectorAll('#hero-heading [data-split-item]')
          const kicker = el.querySelector('[data-hero-kicker]')
          const positioningItems = el.querySelectorAll('[data-hero-positioning] [data-split-item]')
          const actions = el.querySelector('[data-hero-actions]')
          const visual = el.querySelector('[data-hero-visual]')
          const heroTexts = el.querySelector('[data-hero-texts]')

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
              { opacity: 0, y: 20, scale: 0.96, duration: 0.75, clearProps: 'transform,opacity' },
              0.22,
            )
          }

          if (heroTexts) {
            gsap.to(heroTexts, {
              y: -5,
              duration: 3.5,
              ease: 'sine.inOut',
              repeat: -1,
              yoyo: true,
              delay: 1.25,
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
        className="relative min-h-[100svh] w-full overflow-hidden bg-[#E5E5E5]"
      >
        <div
          data-hero-content
          className="relative min-h-[100svh] w-full overflow-hidden"
        >
          <div
            role="img"
            aria-label={profile.name}
            data-hero-visual
            data-hero-fade
            className="pointer-events-none absolute left-1/2 top-[72px] z-10 h-[40svh] w-[min(88vw,440px)] -translate-x-1/2 sm:h-[43svh] lg:bottom-0 lg:top-auto lg:h-[94%] lg:w-[min(42vw,760px)]"
          >
            <img
              src="/hero-model.webp"
              alt={`${profile.name}, ${profile.title}`}
              width={659}
              height={754}
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-contain object-bottom"
              style={{
                maskImage: 'linear-gradient(to bottom, #000 0%, #000 88%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, #000 0%, #000 88%, transparent 100%)',
              }}
            />
          </div>

          <div data-hero-texts className="relative z-20 px-5 pb-10 pt-[calc(40svh+88px)] sm:px-8 sm:pt-[calc(43svh+88px)] lg:absolute lg:inset-0 lg:grid lg:grid-cols-2 lg:items-start lg:gap-12 lg:px-12 lg:pb-12 lg:pt-28 xl:px-16">
            <div className="mx-auto max-w-[460px] text-center sm:mx-0 sm:text-left lg:max-w-[29vw] lg:self-center lg:translate-x-[clamp(4.25rem,calc(30vw_-_14.875rem),10.25rem)] 2xl:translate-x-[calc(13.125vw_-_25px)]">
              <SplitReveal
                as="h1"
                id="hero-heading"
                text="Ankit Jha builds modern digital experiences."
                data-hero-fade
                className="max-w-[600px] text-center font-display text-[clamp(30px,8vw,40px)] font-bold leading-[1.08] tracking-[-0.04em] text-[#111111] sm:text-left sm:text-[clamp(2rem,3.2vw,4rem)] sm:leading-[0.98] lg:max-w-[29vw]"
              />
            </div>

            <div
              data-hero-actions
              data-hero-fade
              className="mx-auto mt-3 max-w-[390px] text-center sm:mx-0 sm:mt-5 sm:text-left lg:mt-0 lg:max-w-[24vw] lg:justify-self-end lg:self-end"
            >
              <p className="text-base leading-[1.55] text-[#555555]">
                I'm a frontend and MERN stack developer building responsive, interactive web
                applications with React, Node.js and MongoDB.
              </p>
              <Magnetic strength={0.18}>
                <Link
                  to="/work"
                  className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-[#111111] px-6 text-sm font-semibold text-white shadow-sm transition-transform duration-fast hover:-translate-y-0.5 sm:mt-4"
                >
                  Work
                </Link>
              </Magnetic>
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
