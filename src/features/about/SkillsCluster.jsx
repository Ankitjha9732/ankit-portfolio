import { useEffect, useRef } from 'react'
import { gsap, MOTION_EASE } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useResponsive'
import SpotlightCard from '../../components/shared/SpotlightCard'
import { certifications, skillGroups } from '../../data/skills'

export default function SkillsCluster() {
  const reduced = useReducedMotion()
  const sectionRef = useRef(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el || reduced) return

    const ctx = gsap.context(() => {
      const cards = el.querySelectorAll('[data-skill-card]')
      gsap.fromTo(
        cards,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: MOTION_EASE.out,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 82%',
            once: true,
          },
        },
      )

      const pills = el.querySelectorAll('[data-skill-pill]')
      gsap.fromTo(
        pills,
        { opacity: 0, scale: 0.92 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.45,
          stagger: 0.025,
          ease: MOTION_EASE.out,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 78%',
            once: true,
          },
        },
      )
    }, el)

    return () => ctx.revert()
  }, [reduced])

  return (
    <section
      ref={sectionRef}
      aria-labelledby="skills-heading"
      className="border-b border-border py-16"
    >
      <p className="kicker">Capabilities</p>
      <h2
        id="skills-heading"
        className="mt-2 font-display font-bold text-text"
        style={{ fontSize: 'var(--text-h2)' }}
      >
        Skills &amp; coursework
      </h2>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <SpotlightCard
            key={group.group}
            data-skill-card
            className="p-5 transition-transform duration-fast hover:-translate-y-1 sm:p-6"
          >
            <h3 className="font-mono text-xs uppercase tracking-wider text-accent">
              {group.group}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  data-skill-pill
                  className="max-w-full break-words rounded-sm bg-surface-2 px-2.5 py-1 font-mono text-xs text-text"
                >
                  {item}
                </li>
              ))}
            </ul>
          </SpotlightCard>
        ))}
      </div>

      <SpotlightCard data-skill-card className="mt-10 p-5 sm:p-6">
        <h3 className="font-mono text-xs uppercase tracking-wider text-accent">
          Certifications
        </h3>
        <ul className="mt-4 flex flex-wrap gap-2.5">
          {certifications.map((cert) => (
            <li
              key={cert}
              data-skill-pill
              className="max-w-full break-words rounded-full border border-border px-3.5 py-1 font-mono text-xs text-text"
            >
              {cert}
            </li>
          ))}
        </ul>
      </SpotlightCard>
    </section>
  )
}
