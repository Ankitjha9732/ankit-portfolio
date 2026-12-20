import { useEffect, useRef } from 'react'
import { gsap } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useResponsive'
import { DESK_OBJECTS } from './heroConfig'

export default function HeroLayers({ containerRef }) {
  const reduced = useReducedMotion()
  const layerRefs = useRef([])

  useEffect(() => {
    const items = layerRefs.current.filter(Boolean)
    if (!items.length || reduced) return

    const isTouch = window.matchMedia('(hover: none)').matches

    if (isTouch) {
      const ctx = gsap.context(() => {
        items.forEach((el, idx) => {
          gsap.to(el, {
            y: -8,
            duration: 2.6 + idx * 0.35,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          })
        })
      })
      return () => ctx.revert()
    }

    const container = containerRef?.current
    const host = container || window
    const quickHandlers = items.map((el, idx) => {
      const depth = DESK_OBJECTS[idx]?.depth ?? 0.5
      return {
        depth,
        xTo: gsap.quickTo(el, 'x', { duration: 0.65, ease: 'power3.out' }),
        yTo: gsap.quickTo(el, 'y', { duration: 0.65, ease: 'power3.out' }),
        rotTo: gsap.quickTo(el, 'rotation', { duration: 0.8, ease: 'power3.out' }),
        baseRot: DESK_OBJECTS[idx]?.rotate ?? 0,
      }
    })

    const onPointerMove = (e) => {
      const rect = container?.getBoundingClientRect()
      const cx = rect ? rect.left + rect.width / 2 : window.innerWidth / 2
      const cy = rect ? rect.top + rect.height / 2 : window.innerHeight / 2
      const nx = (e.clientX - cx) / (rect ? rect.width / 2 : window.innerWidth / 2)
      const ny = (e.clientY - cy) / (rect ? rect.height / 2 : window.innerHeight / 2)

      quickHandlers.forEach(({ depth, xTo, yTo, rotTo, baseRot }) => {
        xTo(nx * depth * 28)
        yTo(ny * depth * 22)
        rotTo(baseRot + nx * depth * 4)
      })
    }

    const onPointerLeave = () => {
      quickHandlers.forEach(({ xTo, yTo, rotTo, baseRot }) => {
        xTo(0)
        yTo(0)
        rotTo(baseRot)
      })
    }

    host.addEventListener('pointermove', onPointerMove, { passive: true })
    if (container) {
      container.addEventListener('pointerleave', onPointerLeave)
    }

    return () => {
      host.removeEventListener('pointermove', onPointerMove)
      if (container) {
        container.removeEventListener('pointerleave', onPointerLeave)
      }
    }
  }, [containerRef, reduced])

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {DESK_OBJECTS.map((obj, index) => (
        <div
          key={obj.id}
          ref={(el) => {
            layerRefs.current[index] = el
          }}
          style={{ transform: `rotate(${obj.rotate}deg)` }}
          className={`absolute flex-col rounded-md border border-border bg-surface/90 px-3.5 py-2.5 shadow-md backdrop-blur-sm ${obj.positionClass}`}
        >
          <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
            {obj.label}
          </span>
          <span className="mt-0.5 font-mono text-[11px] text-muted">{obj.detail}</span>
        </div>
      ))}
    </div>
  )
}
