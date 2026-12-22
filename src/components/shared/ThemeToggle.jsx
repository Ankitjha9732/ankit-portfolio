import { FiMoon, FiSun } from 'react-icons/fi'
import { useTheme } from '../../hooks/useTheme'

export default function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      aria-pressed={!isDark}
      title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className={`inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full border border-border bg-surface text-text transition-colors duration-fast hover:border-accent hover:text-accent active:border-accent active:text-accent ${className}`}
    >
      {isDark ? <FiSun className="h-4 w-4" aria-hidden="true" /> : <FiMoon className="h-4 w-4" aria-hidden="true" />}
    </button>
  )
}
