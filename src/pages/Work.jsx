import { useEffect, useRef } from 'react'
import { gsap, MOTION_EASE } from '../lib/gsap'
import { useReducedMotion } from '../hooks/useResponsive'
import { alsoBuiltProjects, featuredProjects } from '../data/projects'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import WorkList from '../features/work/WorkList'

export default function Work() {
  useDocumentMeta({
    title: 'Work — Ankit Jha',
    description:
      'Selected projects including RepoReady, English Sathi, KashiED, Syllabus Tracker, and RestroOrder.',
    path: '/work',
  })

  const reduced = useReducedMotion()
  const sectionRef = useRef(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el || reduced) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll('[data-work-reveal]'),
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: MOTION_EASE.out,
          clearProps: 'transform,opacity',
        },
      )
    }, el)

    return () => ctx.revert()
  }, [reduced])

  return (
    <section
      ref={sectionRef}
      aria-labelledby="work-heading"
      className="container-port py-16 md:py-24"
    >
      <header className="mb-12 max-w-2xl">
        <p data-work-reveal className="kicker">Selected Work</p>
        <h1
          id="work-heading"
          data-work-reveal
          className="mt-3 font-display font-bold leading-tight text-text"
          style={{ fontSize: 'var(--text-h1)' }}
        >
          Projects
        </h1>
        <p data-work-reveal className="mt-4 text-base text-muted sm:text-lg">
          Full-stack MERN applications, AI-powered developer tools, and frontend product prototypes.
        </p>
      </header>

      <WorkList featured={featuredProjects} alsoBuilt={alsoBuiltProjects} />
    </section>
  )
}
