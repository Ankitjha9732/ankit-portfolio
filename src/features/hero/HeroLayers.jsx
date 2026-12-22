import { useEffect, useRef } from 'react'
import { FiCode, FiCoffee, FiTerminal } from 'react-icons/fi'
import { gsap } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useResponsive'
import { DESK_OBJECTS } from './heroConfig'

const ICON_MAP = {
  code: FiCode,
  coffee: FiCoffee,
  terminal: FiTerminal,
}

export default function HeroLayers({ containerRef, subscribePointer }) {
  const reduced = useReducedMotion()
  const scrollLayerRefs = useRef([])
  const pointerCardRefs = useRef([])

  useEffect(() => {
    const scrollEls = scrollLayerRefs.current.filter(Boolean)
    const cardEls = pointerCardRefs.current.filter(Boolean)
    if (!scrollEls.length || !cardEls.length || reduced) return
    if (window.matchMedia('(max-width: 1023px)').matches) return

    const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches
    const isMobile = window.innerWidth < 768

    if (isTouch || isMobile) {
      const ctx = gsap.context(() => {
        cardEls.forEach((el, idx) => {
          gsap.to(el, {
            y: -6,
            duration: 2.8 + idx * 0.35,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            roundProps: 'y',
          })
        })
      })
      return () => ctx.revert()
    }

    const container = containerRef?.current
    const ctx = gsap.context(() => {
      if (container) {
        scrollEls.forEach((el, idx) => {
          const depth = DESK_OBJECTS[idx]?.depth ?? 0.5
          gsap.to(el, {
            y: Math.round(-depth * 72),
            ease: 'none',
            roundProps: 'y',
            force3D: true,
            scrollTrigger: {
              trigger: container,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.6,
            },
          })
        })
      }
    }, containerRef)

    const quickHandlers = cardEls.map((el, idx) => {
      const depth = DESK_OBJECTS[idx]?.depth ?? 0.5
      const pos = { x: 0, y: 0 }
      const applyTransform = () => {
        el.style.transform = `translate3d(${Math.round(pos.x)}px, ${Math.round(pos.y)}px, 0)`
      }
      return {
        depth,
        xTo: gsap.quickTo(pos, 'x', {
          duration: 0.65,
          ease: 'power3.out',
          onUpdate: applyTransform,
        }),
        yTo: gsap.quickTo(pos, 'y', {
          duration: 0.65,
          ease: 'power3.out',
          onUpdate: applyTransform,
        }),
      }
    })

    const unsubscribe = subscribePointer
      ? subscribePointer((pointer) => {
          if (!pointer.active) {
            quickHandlers.forEach(({ xTo, yTo }) => {
              xTo(0)
              yTo(0)
            })
            return
          }

          quickHandlers.forEach(({ depth, xTo, yTo }) => {
            xTo(pointer.x * depth * 22)
            yTo(pointer.y * depth * 16)
          })
        })
      : () => {}

    return () => {
      unsubscribe()
      ctx.revert()
    }
  }, [containerRef, subscribePointer, reduced])

  return (
    <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden" aria-hidden="true">
      {DESK_OBJECTS.map((obj, index) => {
        const Icon = ICON_MAP[obj.icon] || FiCode
        return (
          <div
            key={obj.id}
            ref={(el) => {
              scrollLayerRefs.current[index] = el
            }}
            data-hero-layer
            className={`absolute will-change-transform ${obj.positionClass}`}
          >
            <div
              ref={(el) => {
                pointerCardRefs.current[index] = el
              }}
              title={obj.label}
              className="flex h-11 w-11 items-center justify-center rounded-md border border-border bg-surface text-accent shadow-md will-change-transform"
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </div>
          </div>
        )
      })}
    </div>
  )
}
