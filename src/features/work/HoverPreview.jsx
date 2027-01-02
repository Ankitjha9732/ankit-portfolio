import { useEffect, useRef } from 'react'
import { gsap } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useResponsive'

export default function HoverPreview({ project, visible }) {
  const reduced = useReducedMotion()
  const previewRef = useRef(null)
  const posRef = useRef({ xTo: null, yTo: null })

  useEffect(() => {
    const el = previewRef.current
    if (!el || reduced) return

    const isTouch = window.matchMedia('(hover: none)').matches
    if (isTouch) return

    posRef.current.xTo = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' })
    posRef.current.yTo = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' })

    const onMove = (e) => {
      posRef.current.xTo?.(e.clientX + 24)
      posRef.current.yTo?.(e.clientY - 110)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [reduced])

  if (reduced || !project) return null

  return (
    <div
      ref={previewRef}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-40 hidden w-64 rounded-md border border-border bg-white p-4 shadow-lg transition-opacity duration-fast md:block ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className="flex aspect-[16/10] items-center justify-center rounded-sm border border-dashed border-border bg-surface-2 p-3 text-center">
        {project.object?.image ? (
          <img
            src={project.object.image}
            alt={`${project.title} project preview`}
            width={220}
            height={138}
            className="h-full w-full rounded-sm object-cover grayscale"
          />
        ) : (
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-accent">
              Desk Object
            </p>
            <p className="mt-1 font-display text-sm font-medium text-text">
              {project.object?.label}
            </p>
          </div>
        )}
      </div>
      <div className="mt-3 flex items-center justify-between gap-2">
        <span className="font-display text-sm font-bold text-text">{project.title}</span>
        <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
          {project.status}
        </span>
      </div>
    </div>
  )
}
