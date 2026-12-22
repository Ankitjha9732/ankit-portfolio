/* Adapted from React Bits SpotlightCard-JS-TW (https://reactbits.dev) — restyled with project CSS tokens. */
import { useEffect, useRef } from 'react'
import { useTheme } from '../../hooks/useTheme'

export default function SpotlightCard({
  children,
  className = '',
  spotlightSize = 240,
  ...rest
}) {
  const { theme } = useTheme()
  const rootRef = useRef(null)
  const glowRef = useRef(null)

  useEffect(() => {
    const root = rootRef.current
    const glow = glowRef.current
    if (!root || !glow) return undefined

    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    const fine = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches ?? false
    if (reduce || !fine) return undefined

    const onMove = (e) => {
      const rect = root.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const alpha = theme === 'light' ? 0.1 : 0.16
      glow.style.opacity = '1'
      glow.style.background = `radial-gradient(circle ${spotlightSize}px at ${x}px ${y}px, rgba(var(--accent-rgb), ${alpha}), transparent 70%)`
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
  }, [spotlightSize, theme])

  return (
    <div
      ref={rootRef}
      className={`relative overflow-hidden rounded-md border border-border bg-surface transition-colors duration-fast hover:border-accent active:border-accent ${className}`}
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
