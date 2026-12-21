import { useCallback, useEffect, useRef } from 'react'

/**
 * Attaches a single passive pointermove + pointerleave listener to the hero
 * container and notifies subscribers at most once per animation frame without
 * triggering React re-renders.
 */
export function useHeroPointer(containerRef, enabled = true) {
  const pointerRef = useRef({
    x: 0,
    y: 0,
    clientX: 0,
    clientY: 0,
    timeStamp: 0,
    active: false,
    leaving: false,
  })
  const subscribersRef = useRef(new Set())

  const subscribePointer = useCallback((listener) => {
    subscribersRef.current.add(listener)
    return () => {
      subscribersRef.current.delete(listener)
    }
  }, [])

  useEffect(() => {
    const el = containerRef?.current
    if (!el || !enabled) {
      pointerRef.current = {
        x: 0,
        y: 0,
        clientX: 0,
        clientY: 0,
        timeStamp: 0,
        active: false,
        leaving: true,
      }
      subscribersRef.current.forEach((fn) => fn(pointerRef.current))
      return
    }

    let rafId = 0

    const flush = () => {
      rafId = 0
      const snapshot = pointerRef.current
      subscribersRef.current.forEach((fn) => fn(snapshot))
    }

    const scheduleFlush = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(flush)
      }
    }

    const onPointerMove = (e) => {
      const rect = el.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      const nx = Math.max(-1, Math.min(1, ((e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2))))
      const ny = Math.max(-1, Math.min(1, ((e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2))))

      pointerRef.current = {
        x: nx,
        y: ny,
        clientX: e.clientX,
        clientY: e.clientY,
        timeStamp: e.timeStamp || performance.now(),
        active: true,
        leaving: false,
      }
      scheduleFlush()
    }

    const onPointerLeave = () => {
      pointerRef.current = {
        x: 0,
        y: 0,
        clientX: pointerRef.current.clientX,
        clientY: pointerRef.current.clientY,
        timeStamp: performance.now(),
        active: false,
        leaving: true,
      }
      scheduleFlush()
    }

    el.addEventListener('pointermove', onPointerMove, { passive: true })
    el.addEventListener('pointerleave', onPointerLeave)
    window.addEventListener('blur', onPointerLeave)

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      el.removeEventListener('pointermove', onPointerMove)
      el.removeEventListener('pointerleave', onPointerLeave)
      window.removeEventListener('blur', onPointerLeave)
    }
  }, [containerRef, enabled])

  return { pointerRef, subscribePointer }
}

export default useHeroPointer
