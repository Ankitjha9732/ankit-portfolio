import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { FiArrowUpRight } from 'react-icons/fi'
import { gsap, MOTION_EASE } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useResponsive'
import HoverPreview from './HoverPreview'

function ProjectRow({ project, index, onHoverStart, onHoverEnd }) {
  const num = String(index + 1).padStart(2, '0')

  return (
    <Link
      to={`/work/${project.slug}`}
      data-work-row
      onMouseEnter={() => onHoverStart(project)}
      onMouseLeave={onHoverEnd}
      onFocus={() => onHoverStart(project)}
      onBlur={onHoverEnd}
      className="group grid min-h-[76px] grid-cols-1 items-center gap-3 border-b border-border py-6 transition-colors duration-fast hover:border-accent md:grid-cols-12 md:gap-6"
    >
      <div className="flex items-center gap-4 transition-transform duration-fast group-hover:translate-x-2 md:col-span-5">
        <span className="font-mono text-xs text-accent">{num}</span>
        <div>
          <h3 className="font-display text-2xl font-bold text-text transition-colors duration-fast group-hover:text-accent">
            {project.title}
          </h3>
          <p className="font-mono text-xs text-muted">{project.badge}</p>
        </div>
      </div>

      <p className="text-sm text-muted md:col-span-4">{project.tagline}</p>

      <div className="flex items-center justify-between gap-4 md:col-span-3 md:justify-end">
        <span className="rounded-full border border-border px-3 py-1 font-mono text-[11px] text-muted">
          {project.status}
        </span>
        <span className="font-mono text-xs text-muted">{project.year}</span>
        <FiArrowUpRight
          className="h-4 w-4 text-muted transition-transform duration-fast group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
          aria-hidden="true"
        />
      </div>
    </Link>
  )
}

export default function WorkList({ featured, alsoBuilt }) {
  const [hoveredProject, setHoveredProject] = useState(null)
  const reduced = useReducedMotion()
  const listRef = useRef(null)

  useEffect(() => {
    const el = listRef.current
    if (!el || reduced) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll('[data-work-row]'),
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: MOTION_EASE.out,
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        },
      )
    }, el)

    return () => ctx.revert()
  }, [reduced])

  return (
    <div ref={listRef} className="relative">
      <HoverPreview project={hoveredProject} visible={Boolean(hoveredProject)} />

      <div className="border-t border-border">
        {featured.map((project, index) => (
          <ProjectRow
            key={project.slug}
            project={project}
            index={index}
            onHoverStart={setHoveredProject}
            onHoverEnd={() => setHoveredProject(null)}
          />
        ))}
      </div>

      {alsoBuilt.length > 0 && (
        <div className="mt-16">
          <p className="kicker">Also built</p>
          <div className="mt-4 border-t border-border">
            {alsoBuilt.map((project, index) => (
              <ProjectRow
                key={project.slug}
                project={project}
                index={featured.length + index}
                onHoverStart={setHoveredProject}
                onHoverEnd={() => setHoveredProject(null)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
