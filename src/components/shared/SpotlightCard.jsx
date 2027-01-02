/* Adapted from React Bits SpotlightCard-JS-TW (https://reactbits.dev) — restyled with project CSS tokens. */
import { useEffect, useRef } from 'react'

export default function SpotlightCard({
  children,
  className = '',
  spotlightSize = 240,
  ...rest
}) {
  const rootRef = useRef(null)
  const glowRef = useRef(null)

  useEffect(() => {
    const root = rootRef.current
    const glow = glowRef.current
    if (!root || !glow) return undefined

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    const touch = window.matchMedia?.('(hover: none)').matches ?? false
    if (reduce || touch) return undefined

    const onMove = (e) => {
      const rect = root.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      glow.style.opacity = '1'
      glow.style.background = `radial-gradient(circle ${spotlightSize}px at ${x}px ${y}px, rgba(var(--accent-rgb), 0.1), transparent 70%)`
    }

    const onLeave = () => {
      glow.style.opacity = '0'
    }

    root.addEventListener('pointermove', onMove, { passive: true })
    root.addEventListener('pointerleave', onLeave)

    return () => {
      root.removeEventListener('pointermove', onMove)
      root.removeEventListener('pointerleave', onLeave)
    }
  }, [spotlightSize])

  return (
    <div
      ref={rootRef}
      className={`relative overflow-hidden rounded-md border border-border bg-surface transition-colors duration-fast hover:border-accent ${className}`}
      {...rest}
    >
      <span
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-fast"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  )
}
