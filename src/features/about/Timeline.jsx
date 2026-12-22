import { useEffect, useRef } from 'react'
import { gsap, MOTION_EASE } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useResponsive'
import { journey } from '../../data/journey'
import { education } from '../../data/education'

export default function Timeline() {
  const reduced = useReducedMotion()
  const sectionRef = useRef(null)
  const lineRef = useRef(null)
  const listRef = useRef(null)

  useEffect(() => {
    const el = sectionRef.current
    const line = lineRef.current
    const list = listRef.current
    if (!el || reduced) return

    const ctx = gsap.context(() => {
      if (line && list) {
        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: list,
              start: 'top 78%',
              end: 'bottom 65%',
              scrub: 0.5,
            },
          },
        )
      }

      const items = el.querySelectorAll('[data-timeline-item]')
      items.forEach((item) => {
        const dot = item.querySelector('[data-timeline-dot]')
        const content = item.querySelector('[data-timeline-content]')

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            once: true,
          },
        })

        if (dot) {
          tl.fromTo(
            dot,
            { scale: 0, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(1.7)', clearProps: 'transform,opacity' },
          )
        }
        if (content) {
          tl.fromTo(
            content,
            { opacity: 0, x: -16 },
            { opacity: 1, x: 0, duration: 0.6, ease: MOTION_EASE.out, clearProps: 'transform,opacity' },
            0.05,
          )
        }
      })

      const eduCards = el.querySelectorAll('[data-edu-card]')
      gsap.fromTo(
        eduCards,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: MOTION_EASE.out,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: eduCards[0],
            start: 'top 88%',
            once: true,
          },
        },
      )
    }, el)

    return () => ctx.revert()
  }, [reduced])

  return (
    <section ref={sectionRef} aria-labelledby="journey-heading" className="py-16">
      <p className="kicker">Journey</p>
      <h2
        id="journey-heading"
        className="mt-2 font-display font-bold text-text"
        style={{ fontSize: 'var(--text-h2)' }}
      >
        Experience &amp; education
      </h2>

      <ol ref={listRef} className="relative mt-10 space-y-8 pl-6">
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-0 top-2 w-px bg-border"
        />
        <div
          ref={lineRef}
          aria-hidden="true"
          style={{ transformOrigin: 'top center' }}
          className="absolute bottom-2 left-0 top-2 w-px bg-accent"
        />

        {journey.map((entry) => (
          <li key={`${entry.when}-${entry.where}`} data-timeline-item className="relative">
            <span
              data-timeline-dot
              aria-hidden="true"
              className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-bg bg-accent"
            />
            <div data-timeline-content>
              <p className="break-words font-mono text-xs uppercase tracking-wider text-accent">
                {entry.when}
              </p>
              <h3 className="mt-1 break-words font-display text-lg font-bold text-text">{entry.what}</h3>
              <p className="mt-1 break-words text-sm text-muted">{entry.where}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {education.map((edu) => (
          <div
            key={edu.id}
            data-edu-card
            className="rounded-md border border-border bg-surface p-5 transition-transform duration-fast hover:-translate-y-1 hover:border-accent sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs text-accent">{edu.period}</span>
              <span className="shrink-0 whitespace-nowrap rounded-full border border-border px-2.5 py-0.5 font-mono text-[11px] text-muted">
                {edu.status}
              </span>
            </div>
            <h3 className="mt-3 break-words font-display text-lg font-bold text-text">{edu.degree}</h3>
            <p className="mt-1 break-words text-sm text-muted">{edu.institution}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
