import { useEffect, useState } from 'react'

const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)'

function getGraphicQuality() {
  if (typeof window === 'undefined') return 'low'
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const coarse = window.matchMedia('(hover: none), (pointer: coarse)').matches
  const weak = navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4
  if (reduce || coarse || weak || window.innerWidth < 1024) return 'low'
  return 'high'
}

/**
 * Hook that reports a "quality" level for 3D scenes and animations based on
 * viewport width and capability/power.
 * Returns 'high' | 'low'.
 */
export function useGraphicQuality() {
  const [quality, setQuality] = useState(getGraphicQuality)

  useEffect(() => {
    const compute = () => setQuality(getGraphicQuality())
    compute()
    const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mqCoarse = window.matchMedia('(hover: none), (pointer: coarse)')
    window.addEventListener('resize', compute)
    mqReduce.addEventListener('change', compute)
    mqCoarse.addEventListener('change', compute)
    return () => {
      window.removeEventListener('resize', compute)
      mqReduce.removeEventListener('change', compute)
      mqCoarse.removeEventListener('change', compute)
    }
  }, [])

  return quality
}

/**
 * Reports whether the primary input supports hover + a fine pointer.
 * Used to gate cursor, magnetic, and hover-preview effects.
 */
export function useFinePointer() {
  const [fine, setFine] = useState(() => {
    try {
      return window.matchMedia(FINE_POINTER_QUERY).matches
    } catch {
      return false
    }
  })

  useEffect(() => {
    const mq = window.matchMedia(FINE_POINTER_QUERY)
    const handler = (e) => setFine(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  return fine
}

/**
 * Reports whether reduced motion is preferred.
 */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    try {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches
    } catch {
      return false
    }
  })
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handler = (e) => setReduced(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])
  return reduced
}
