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
    <div ref={sectionRef}>
      <header
        aria-labelledby="work-heading"
        className="bg-[#E5E5E5] px-5 pt-24 pb-12 sm:px-8 sm:pt-28 sm:pb-16 lg:px-12 lg:pt-36 xl:px-16"
      >
        <div className="container-port">
          <p data-work-reveal className="kicker">Selected Work</p>
          <h1
            id="work-heading"
            data-work-reveal
            className="mt-3 font-display font-bold leading-tight text-text"
            style={{ fontSize: 'var(--text-h1)' }}
          >
            Projects
          </h1>
          <p data-work-reveal className="mt-4 max-w-2xl text-base text-muted sm:text-lg">
            Full-stack MERN applications, AI-powered developer tools, and frontend product prototypes.
          </p>
        </div>
      </header>

      <section aria-label="Project list" className="container-port py-14 md:py-20">
        <WorkList featured={featuredProjects} alsoBuilt={alsoBuiltProjects} />
      </section>
    </div>
  )
}
