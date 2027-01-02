import { useEffect, useRef, useState } from 'react'
import { gsap, MOTION_EASE } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useResponsive'
import HoverPreview from './HoverPreview'
import ProjectCard from './ProjectCard'

export default function WorkList({ featured, alsoBuilt }) {
  const [hoveredProject, setHoveredProject] = useState(null)
  const reduced = useReducedMotion()
  const listRef = useRef(null)

  useEffect(() => {
    const el = listRef.current
    if (!el || reduced) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll('[data-work-card]'),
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

      <div className="grid gap-5 md:grid-cols-2 md:gap-6">
        {featured.map((project, index) => (
          <ProjectCard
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
          <div className="mt-6 grid gap-5 md:grid-cols-2 md:gap-6">
            {alsoBuilt.map((project, index) => (
              <ProjectCard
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
