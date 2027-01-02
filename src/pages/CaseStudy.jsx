import { useEffect, useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import { gsap, MOTION_EASE } from '../lib/gsap'
import { useReducedMotion } from '../hooks/useResponsive'
import { getProjectBySlug } from '../data/projects'
import { useDocumentMeta } from '../hooks/useDocumentMeta'
import Overview from '../features/case-study/Overview'
import Flows from '../features/case-study/Flows'
import Decisions from '../features/case-study/Decisions'
import Gallery from '../features/case-study/Gallery'
import NextProject from '../features/case-study/NextProject'

export default function CaseStudy() {
  const { slug } = useParams()
  const project = getProjectBySlug(slug)
  const reduced = useReducedMotion()
  const articleRef = useRef(null)

  useDocumentMeta({
    title: project ? `${project.title} — Ankit Jha` : 'Project Not Found — Ankit Jha',
    description: project
      ? project.summary
      : 'The requested project case study could not be found.',
    path: `/work/${slug}`,
  })

  useEffect(() => {
    const el = articleRef.current
    if (!el || !project || reduced) return

    const ctx = gsap.context(() => {
      const blocks = el.querySelectorAll('header, section, nav')
      blocks.forEach((block, i) => {
        gsap.fromTo(
          block,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            delay: i === 0 ? 0.05 : 0,
            ease: MOTION_EASE.out,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: block,
              start: 'top 88%',
              once: true,
            },
          },
        )
      })
    }, el)

    return () => ctx.revert()
  }, [project, reduced])

  if (!project) {
    return (
      <section className="container-port flex min-h-[60vh] flex-col items-start justify-center py-28 md:py-32">
        <p className="kicker">404</p>
        <h1 className="mt-4 font-display text-4xl font-bold text-text">Project not found</h1>
        <p className="mt-3 text-muted">
          No case study matches &ldquo;{slug}&rdquo;.
        </p>
        <Link
          to="/work"
          className="mt-8 inline-flex min-h-[44px] items-center rounded-full bg-[#111111] px-6 font-mono text-xs uppercase tracking-wider text-white transition-transform duration-fast hover:-translate-y-0.5"
        >
          View work
        </Link>
      </section>
    )
  }

  return (
    <article ref={articleRef}>
      <div className="bg-[#E5E5E5] px-5 pt-24 sm:px-8 sm:pt-28 sm:pb-2 lg:px-12 lg:pt-36 xl:px-16">
        <div className="container-port">
          <Overview project={project} />
        </div>
      </div>
      <div className="container-port">
        {project.brief && (
          <section aria-labelledby="brief-heading" className="border-b border-border py-12">
            <p className="kicker">The brief</p>
            <h2
              id="brief-heading"
              className="mt-2 font-display text-2xl font-bold text-text md:text-3xl"
            >
              Scope &amp; highlights
            </h2>
            <p className="mt-4 max-w-3xl leading-relaxed text-muted">{project.brief}</p>
          </section>
        )}

        <Flows flows={project.flows} />
        <Decisions decisions={project.decisions} />
        <Gallery gallery={project.gallery} />

        {project.whatsNext && (
          <section aria-labelledby="next-steps-heading" className="border-b border-border py-12">
            <p className="kicker">What&apos;s next</p>
            <h2
              id="next-steps-heading"
              className="mt-2 font-display text-2xl font-bold text-text md:text-3xl"
            >
              Planned next phase
            </h2>
            <p className="mt-4 max-w-3xl leading-relaxed text-muted">{project.whatsNext}</p>
          </section>
        )}

        <NextProject prevSlug={project.prev} nextSlug={project.next} />
      </div>
    </article>
  )
}
