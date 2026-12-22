import { lazy, Suspense, useEffect, useState } from 'react'
import { useReducedMotion } from '../../../hooks/useResponsive'
import { useTheme } from '../../../hooks/useTheme'

const DotGrid = lazy(() => import('./DotGrid'))

const INTRO_SESSION_KEY = 'dotgrid-intro-seen'

function hasWebGL2() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2'))
  } catch {
    return false
  }
}

function getIsDesktopPointer() {
  if (typeof window === 'undefined') return false
  try {
    const isWide = window.innerWidth >= 768
    const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches
    return isWide && !isTouch
  } catch {
    return false
  }
}

function cssColorToHex(value) {
  const trimmed = String(value).trim()
  const hexMatch = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(trimmed)
  if (hexMatch) {
    const raw = hexMatch[1]
    return raw.length === 3
      ? `#${raw[0]}${raw[0]}${raw[1]}${raw[1]}${raw[2]}${raw[2]}`
      : `#${raw.toLowerCase()}`
  }

  const rgbMatch = /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i.exec(trimmed)
  if (rgbMatch) {
    const [, r, g, b] = rgbMatch
    const toHex = (n) => Math.max(0, Math.min(255, Number(n))).toString(16).padStart(2, '0')
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`
  }

  return null
}

function readThemeHexColors() {
  if (typeof window === 'undefined') {
    return { baseColor: '#a3a3ad', activeColor: '#7c8cff' }
  }
  const styles = getComputedStyle(document.documentElement)
  const baseColor = cssColorToHex(styles.getPropertyValue('--text-muted')) || '#a3a3ad'
  const activeColor = cssColorToHex(styles.getPropertyValue('--accent')) || '#7c8cff'
  return { baseColor, activeColor }
}

const DESKTOP_MASK =
  'radial-gradient(ellipse 38% 46% at 50% 48%, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.08) 55%, rgba(0, 0, 0, 0.85) 84%, rgba(0, 0, 0, 0) 100%)'

const MOBILE_MASK =
  'radial-gradient(ellipse 75% 45% at 50% 82%, rgba(0, 0, 0, 0.55) 0%, rgba(0, 0, 0, 0.12) 55%, rgba(0, 0, 0, 0) 90%)'

function StaticDotFallback({ isDesktop }) {
  const mask = isDesktop ? DESKTOP_MASK : MOBILE_MASK
  return (
    <div
      className="h-full w-full"
      style={{
        backgroundImage:
          'radial-gradient(circle, var(--border) 1.5px, transparent 1.5px)',
        backgroundSize: '24px 24px',
        opacity: isDesktop ? 0.55 : 0.45,
        maskImage: mask,
        WebkitMaskImage: mask,
      }}
    />
  )
}

export default function DotGridBackground({ subscribePointer }) {
  const { theme } = useTheme()
  const reduced = useReducedMotion()
  const [webgl2] = useState(() => getIsDesktopPointer() && !reduced && hasWebGL2())
  const [desktopPointer, setDesktopPointer] = useState(() => getIsDesktopPointer())
  const [colors, setColors] = useState(() => readThemeHexColors())
  const [shouldIntro] = useState(() => {
    try {
      return sessionStorage.getItem(INTRO_SESSION_KEY) !== '1'
    } catch {
      return false
    }
  })

  useEffect(() => {
    const updateViewport = () => setDesktopPointer(getIsDesktopPointer())
    window.addEventListener('resize', updateViewport)
    const mq = window.matchMedia('(hover: none), (pointer: coarse)')
    mq.addEventListener('change', updateViewport)
    return () => {
      window.removeEventListener('resize', updateViewport)
      mq.removeEventListener('change', updateViewport)
    }
  }, [])

  useEffect(() => {
    const syncColors = () => setColors(readThemeHexColors())
    syncColors()
    const observer = new MutationObserver(syncColors)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })
    return () => observer.disconnect()
  }, [theme])

  const useLiveGrid = webgl2 && desktopPointer && !reduced

  useEffect(() => {
    if (!useLiveGrid || !shouldIntro) return
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, '1')
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [useLiveGrid, shouldIntro])

  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      style={
        useLiveGrid
          ? {
              maskImage: DESKTOP_MASK,
              WebkitMaskImage: DESKTOP_MASK,
            }
          : undefined
      }
      aria-hidden="true"
    >
      {useLiveGrid ? (
        <Suspense fallback={<StaticDotFallback isDesktop={desktopPointer} />}>
          <DotGrid
            dotSize={4}
            gap={22}
            baseColor={colors.baseColor}
            activeColor={colors.activeColor}
            proximity={120}
            shockStrength={3}
            fade={0.75}
            glow={0.35}
            opacity={theme === 'dark' ? 0.18 : 0.16}
            intro={shouldIntro}
            mouseInteraction={true}
            clickShock={true}
            dpr={1.5}
            subscribePointer={subscribePointer}
          />
        </Suspense>
      ) : (
        <StaticDotFallback isDesktop={desktopPointer} />
      )}
    </div>
  )
}
