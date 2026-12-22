import { useEffect, useRef } from 'react'
import gsap from 'gsap'

/**
 * Custom cursor system:
 * - Small dot that follows the pointer exactly.
 * - Trailing ring that interpolates with a slight delay.
 * - Expands over interactive elements.
 * - Disabled on touch / reduced motion, and restores native cursor on keyboard Tab.
 */
export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const mqFine = window.matchMedia('(hover: hover) and (pointer: fine)')
    const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!mqFine.matches || mqReduce.matches) return

    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, opacity: 0 })

    let shown = false

    const scaleDot = gsap.quickTo(dot, 'scale', { duration: 0.2, ease: 'power2.out' })
    const scaleRing = gsap.quickTo(ring, 'scale', { duration: 0.25, ease: 'power2.out' })
    const ringX = gsap.quickTo(ring, 'x', { duration: 0.5, ease: 'power3.out' })
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.5, ease: 'power3.out' })

    const onMove = (e) => {
      document.documentElement.classList.add('has-custom-cursor')
      gsap.set(dot, { x: e.clientX, y: e.clientY, opacity: 1 })
      ringX(e.clientX)
      ringY(e.clientY)
      if (!shown) {
        shown = true
        gsap.to(ring, { opacity: 1, duration: 0.3 })
      }
    }

    const onKeyDown = (e) => {
      if (e.key === 'Tab') {
        document.documentElement.classList.remove('has-custom-cursor')
        gsap.to([dot, ring], { opacity: 0, duration: 0.15 })
        shown = false
      }
    }

    const onOver = (e) => {
      const target = e.target.closest('a, button, [data-cursor], .magnetic, input, textarea, select, [role="button"]')
      if (target) {
        scaleDot(0.4)
        scaleRing(1.8)
        ring.style.borderColor = 'var(--accent)'
      } else {
        scaleDot(1)
        scaleRing(1)
        ring.style.borderColor = 'rgba(var(--accent-rgb), 0.45)'
      }
    }

    const onDown = () => scaleRing(1.4)
    const onUp = () => scaleRing(1)
    const onLeaveDoc = () => {
      gsap.to([dot, ring], { opacity: 0, duration: 0.2 })
      shown = false
    }
    const onEnterDoc = () => {
      gsap.to([dot, ring], { opacity: 1, duration: 0.2 })
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('mouseover', onOver, { passive: true })
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    document.documentElement.addEventListener('mouseleave', onLeaveDoc)
    document.documentElement.addEventListener('mouseenter', onEnterDoc)

    return () => {
      document.documentElement.classList.remove('has-custom-cursor')
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('mouseover', onOver)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      document.documentElement.removeEventListener('mouseleave', onLeaveDoc)
      document.documentElement.removeEventListener('mouseenter', onEnterDoc)
    }
  }, [])

  return (
    <>
      <style>{`@media (hover:hover) and (pointer:fine) { .has-custom-cursor * { cursor: none !important; } }`}</style>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[100] h-1.5 w-1.5 rounded-full bg-accent opacity-0"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{ borderColor: 'rgba(var(--accent-rgb), 0.45)' }}
        className="pointer-events-none fixed left-0 top-0 z-[100] h-9 w-9 rounded-full border opacity-0"
      />
    </>
  )
}
