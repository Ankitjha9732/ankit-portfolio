import { useEffect, useRef } from 'react'
import { FiDownload, FiMapPin } from 'react-icons/fi'
import { gsap, MOTION_EASE } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useResponsive'
import Magnetic from '../../components/shared/Magnetic'
import { profile } from '../../data/profile'

const ABOUT_OBJECTS = [
  { label: 'Degree', value: 'B.Tech CSE (AI & ML)', depth: 0.5, rotate: -3 },
  { label: 'Stack', value: 'MongoDB · Express · React · Node', depth: 0.8, rotate: 2 },
  { label: 'Focus', value: 'Motion-rich UI & REST APIs', depth: 0.4, rotate: -2 },
]

export default function Story() {
  const reduced = useReducedMotion()
  const sectionRef = useRef(null)
  const cardRefs = useRef([])

  useEffect(() => {
    const el = sectionRef.current
    if (!el || reduced) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll('[data-story-reveal]'),
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: MOTION_EASE.out,
          clearProps: 'transform,opacity',
        },
      )
    }, el)

    return () => ctx.revert()
  }, [reduced])

  useEffect(() => {
    const cards = cardRefs.current.filter(Boolean)
    const container = sectionRef.current
    if (!cards.length || !container || reduced) return

    const isTouch = window.matchMedia('(hover: none)').matches
    if (isTouch) {
      const ctx = gsap.context(() => {
        cards.forEach((card, i) => {
          gsap.to(card, {
            y: -6,
            duration: 2.4 + i * 0.3,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          })
        })
      })
      return () => ctx.revert()
    }

    const handlers = cards.map((card, i) => {
      const depth = ABOUT_OBJECTS[i]?.depth ?? 0.5
      const baseRot = ABOUT_OBJECTS[i]?.rotate ?? 0
      return {
        depth,
        baseRot,
        xTo: gsap.quickTo(card, 'x', { duration: 0.55, ease: 'power3.out' }),
        yTo: gsap.quickTo(card, 'y', { duration: 0.55, ease: 'power3.out' }),
        rotTo: gsap.quickTo(card, 'rotation', { duration: 0.7, ease: 'power3.out' }),
      }
    })

    const onMove = (e) => {
      const rect = container.getBoundingClientRect()
      const nx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)
      const ny = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)
      handlers.forEach(({ depth, baseRot, xTo, yTo, rotTo }) => {
        xTo(nx * depth * 18)
        yTo(ny * depth * 14)
        rotTo(baseRot + nx * depth * 3)
      })
    }

    const onLeave = () => {
      handlers.forEach(({ baseRot, xTo, yTo, rotTo }) => {
        xTo(0)
        yTo(0)
        rotTo(baseRot)
      })
    }

    container.addEventListener('pointermove', onMove, { passive: true })
    container.addEventListener('pointerleave', onLeave)
    return () => {
      container.removeEventListener('pointermove', onMove)
      container.removeEventListener('pointerleave', onLeave)
    }
  }, [reduced])

  return (
    <section
      ref={sectionRef}
      aria-labelledby="about-story-heading"
      className="grid items-center gap-12 border-b border-border pb-16 lg:grid-cols-12"
    >
      <div className="lg:col-span-7">
        <div data-story-reveal className="flex flex-wrap items-center gap-3">
          <span className="kicker">About</span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-0.5 font-mono text-xs text-muted">
            <FiMapPin className="h-3 w-3 text-accent" aria-hidden="true" />
            {profile.location}
          </span>
        </div>

        <h1
          id="about-story-heading"
          data-story-reveal
          className="mt-4 font-display font-bold leading-tight text-text"
          style={{ fontSize: 'var(--text-h1)' }}
        >
          {profile.name}
        </h1>

        <p
          data-story-reveal
          className="mt-3 font-mono text-xs uppercase tracking-wider text-accent sm:text-sm"
        >
          {profile.title}
        </p>

        <p
          data-story-reveal
          className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
        >
          {profile.about}
        </p>

        <div data-story-reveal className="mt-8 flex flex-wrap gap-3">
          <Magnetic strength={0.2}>
            <a
              href={profile.resumeUrl}
              download="Ankit_Jha_Resume.pdf"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-accent px-6 font-mono text-xs uppercase tracking-wider text-surface transition-opacity duration-fast hover:opacity-90 active:opacity-90"
            >
              <FiDownload className="h-3.5 w-3.5" aria-hidden="true" />
              Download resume
            </a>
          </Magnetic>
        </div>
      </div>

      <div
        data-story-reveal
        className="flex flex-col gap-4 lg:col-span-5"
        aria-label="Profile highlights"
      >
        {ABOUT_OBJECTS.map((item, idx) => (
          <div
            key={item.label}
            ref={(el) => {
              cardRefs.current[idx] = el
            }}
            style={{ transform: `rotate(${item.rotate}deg)` }}
            className="rounded-md border border-border bg-surface p-5 shadow-md will-change-transform"
          >
            <p className="font-mono text-[10px] uppercase tracking-wider text-accent">
              {item.label}
            </p>
            <p className="mt-1 break-words font-display text-lg font-bold text-text">{item.value}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
