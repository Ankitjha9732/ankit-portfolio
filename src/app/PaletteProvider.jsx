import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { PaletteContext } from './PaletteContext'

function isEditableTarget(target) {
  if (!target || !(target instanceof Element)) return false
  const tag = target.tagName.toLowerCase()
  if (tag === 'input' || tag === 'textarea' || tag === 'select') return true
  return target.getAttribute('contenteditable') === 'true'
}

export function PaletteProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false)
  const triggerRef = useRef(null)

  const openPalette = useCallback(() => {
    triggerRef.current = document.activeElement
    setIsOpen(true)
  }, [])

  const closePalette = useCallback(() => {
    setIsOpen(false)
    const prev = triggerRef.current
    if (prev && typeof prev.focus === 'function') {
      requestAnimationFrame(() => prev.focus())
    }
  }, [])

  const togglePalette = useCallback(() => {
    setIsOpen((prev) => {
      if (!prev) {
        triggerRef.current = document.activeElement
        return true
      }
      const prevEl = triggerRef.current
      if (prevEl && typeof prevEl.focus === 'function') {
        requestAnimationFrame(() => prevEl.focus())
      }
      return false
    })
  }, [])

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        togglePalette()
        return
      }

      if (!e.ctrlKey && !e.metaKey && !e.altKey && e.key.toLowerCase() === 'k') {
        if (isOpen || isEditableTarget(e.target)) return
        e.preventDefault()
        openPalette()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, openPalette, togglePalette])

  const value = useMemo(
    () => ({
      isOpen,
      openPalette,
      closePalette,
      togglePalette,
    }),
    [isOpen, openPalette, closePalette, togglePalette],
  )

  return <PaletteContext.Provider value={value}>{children}</PaletteContext.Provider>
}
