import { useEffect, useRef } from 'react'
import { gsap } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useResponsive'

export default function HeroFallback() {
  // TODO: Replace placeholder emblem with static .webp cutout from /objects/ once supplied.
  const reduced = useReducedMotion()
  const cardRef = useRef(null)

  useEffect(() => {
    const el = cardRef.current
    if (!el || reduced) return

    const isTouchOrMobile =
      window.innerWidth < 768 || window.matchMedia('(hover: none), (pointer: coarse)').matches
    if (!isTouchOrMobile) return

    const ctx = gsap.context(() => {
      gsap.to(el, {
        y: -6,
        duration: 3.1,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
    }, cardRef)

    return () => ctx.revert()
  }, [reduced])

  return (
    <div
      ref={cardRef}
      className="relative flex aspect-square w-full max-w-[300px] items-center justify-center rounded-lg border border-border bg-surface p-8 shadow-md will-change-transform sm:max-w-[340px]"
      aria-hidden="true"
    >
      <div className="absolute inset-4 rounded-md border border-dashed border-border" />
      <div className="relative flex flex-col items-center text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-md border border-border bg-surface-2 shadow-sm">
          <span className="font-display text-2xl font-bold text-accent">AJ</span>
        </div>
        <p className="mt-4 font-mono text-xs uppercase tracking-wider text-text">
          Full-Stack Desk
        </p>
        <p className="mt-1 font-mono text-[11px] text-muted">
          React · Node · Express · MongoDB
        </p>
      </div>
    </div>
  )
}
