import { useEffect, useMemo, useRef, useState } from 'react'
import { FiSearch, FiX } from 'react-icons/fi'
import { usePalette } from '../../hooks/usePalette'
import { useCommands } from './useCommands'

export default function CommandPalette() {
  const { isOpen, closePalette } = usePalette()
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)

  const dialogRef = useRef(null)
  const inputRef = useRef(null)
  const commands = useCommands(closePalette)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return commands
    return commands.filter((cmd) => {
      const haystack = `${cmd.label} ${cmd.group} ${cmd.meta || ''} ${cmd.keywords || ''}`.toLowerCase()
      return haystack.includes(q)
    })
  }, [commands, query])

  const safeActiveIndex = filtered.length === 0 ? -1 : Math.min(activeIndex, filtered.length - 1)

  useEffect(() => {
    if (!isOpen) return
    requestAnimationFrame(() => {
      inputRef.current?.focus()
    })
  }, [isOpen])

  const handleClose = () => {
    setQuery('')
    setActiveIndex(0)
    closePalette()
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      handleClose()
      return
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (filtered.length > 0) {
        setActiveIndex((prev) => (prev + 1) % filtered.length)
      }
      return
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (filtered.length > 0) {
        setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length)
      }
      return
    }

    if (e.key === 'Enter' && safeActiveIndex >= 0 && filtered[safeActiveIndex]) {
      e.preventDefault()
      setQuery('')
      setActiveIndex(0)
      filtered[safeActiveIndex].run()
      return
    }

    if (e.key === 'Tab' && dialogRef.current) {
      const focusables = dialogRef.current.querySelectorAll(
        'input, button, [href], [tabindex]:not([tabindex="-1"])',
      )
      if (focusables.length === 0) return
      const first = focusables[0]
      const last = focusables[focusables.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
  }

  if (!isOpen) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={handleClose}
      onKeyDown={handleKeyDown}
      className="fixed inset-0 z-[110] flex items-start justify-center bg-bg/75 px-4 pt-[12vh] backdrop-blur-sm"
    >
      <div
        ref={dialogRef}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg overflow-hidden rounded-md border border-border bg-surface shadow-lg"
      >
        <div className="flex items-center gap-3 border-b border-border px-4">
          <FiSearch className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setActiveIndex(0)
            }}
            placeholder="Jump to page, project, or action..."
            aria-label="Search commands"
            aria-controls="command-palette-list"
            aria-activedescendant={
              safeActiveIndex >= 0 && filtered[safeActiveIndex]
                ? `cmd-${filtered[safeActiveIndex].id}`
                : undefined
            }
            className="h-14 w-full min-w-0 bg-transparent text-base text-text placeholder:text-muted focus:outline-none sm:text-sm"
          />
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close command palette"
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-sm text-muted hover:text-text active:text-text"
          >
            <FiX className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="sr-only" aria-live="polite">
          {filtered.length === 0
            ? 'No matching commands found.'
            : `${filtered.length} commands available.`}
        </div>

        <ul
          id="command-palette-list"
          role="listbox"
          aria-label="Commands"
          className="max-h-[50dvh] overflow-y-auto p-2 sm:max-h-[340px]"
        >
          {filtered.length === 0 ? (
            <li className="px-3 py-8 text-center font-mono text-xs text-muted">
              No matching commands.
            </li>
          ) : (
            filtered.map((cmd, index) => {
              const active = index === safeActiveIndex
              return (
                <li
                  key={cmd.id}
                  id={`cmd-${cmd.id}`}
                  role="option"
                  aria-selected={active}
                >
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => {
                      setQuery('')
                      setActiveIndex(0)
                      cmd.run()
                    }}
                    className={`flex min-h-[44px] w-full items-center justify-between gap-3 rounded-sm px-3 py-2 text-left transition-colors duration-fast ${
                      active ? 'bg-surface-2 text-accent' : 'text-text hover:bg-surface-2 active:bg-surface-2'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-muted">
                        {cmd.group}
                      </span>
                      <span className="break-words text-sm font-medium">{cmd.label}</span>
                    </div>
                    {cmd.meta && (
                      <span className="max-w-[45%] shrink-0 break-words text-right font-mono text-[11px] text-muted">
                        {cmd.meta}
                      </span>
                    )}
                  </button>
                </li>
              )
            })
          )}
        </ul>

        <div className="hidden items-center justify-between border-t border-border px-4 py-2.5 font-mono text-[11px] text-muted sm:flex">
          <span>↑↓ navigate · ↵ select</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  )
}
