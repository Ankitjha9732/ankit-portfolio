import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useReducedMotion } from '../../hooks/useResponsive'

function readSceneColors() {
  if (typeof window === 'undefined') {
    return {
      accent: 'rgb(17, 17, 17)',
      surface: 'rgb(255, 255, 255)',
      surface2: 'rgb(245, 245, 245)',
      text: 'rgb(17, 17, 17)',
      bg: 'rgb(245, 245, 245)',
    }
  }
  const styles = getComputedStyle(document.documentElement)
  return {
    accent: styles.getPropertyValue('--accent').trim() || 'rgb(17, 17, 17)',
    surface: styles.getPropertyValue('--surface').trim() || 'rgb(255, 255, 255)',
    surface2: styles.getPropertyValue('--surface-2').trim() || 'rgb(245, 245, 245)',
    text: styles.getPropertyValue('--text').trim() || 'rgb(17, 17, 17)',
    bg: styles.getPropertyValue('--bg').trim() || 'rgb(245, 245, 245)',
  }
}

// TODO: Replace sculpted TorusKnot centerpiece with Draco-compressed .glb from /models/ when ready.
function DeskObject({
  pointerRef,
  subscribePointer,
  scrollProgressRef,
  subscribeScroll,
  active,
  reduced,
  colors,
}) {
  const groupRef = useRef(null)
  const { invalidate } = useThree()

  const { knotGeo, coreGeo, shellMat, coreMat } = useMemo(() => {
    const kGeo = new THREE.TorusKnotGeometry(0.64, 0.21, 160, 28, 2, 3)
    const cGeo = new THREE.IcosahedronGeometry(0.28, 1)

    const accentColor = new THREE.Color(colors.accent)
    const surfaceColor = new THREE.Color(colors.surface2)

    const bodyColor = surfaceColor.clone().lerp(accentColor, 0.28)

    const sMat = new THREE.MeshPhysicalMaterial({
      color: bodyColor,
      roughness: 0.26,
      metalness: 0.18,
      clearcoat: 0.85,
      clearcoatRoughness: 0.16,
      reflectivity: 0.85,
      emissive: accentColor,
      emissiveIntensity: 0.04,
    })

    const cMat = new THREE.MeshStandardMaterial({
      color: accentColor,
      roughness: 0.2,
      metalness: 0.45,
      emissive: accentColor,
      emissiveIntensity: 0.12,
    })

    return {
      knotGeo: kGeo,
      coreGeo: cGeo,
      shellMat: sMat,
      coreMat: cMat,
    }
  }, [colors.accent, colors.surface2])

  useEffect(() => {
    return () => {
      knotGeo.dispose()
      coreGeo.dispose()
      shellMat.dispose()
      coreMat.dispose()
    }
  }, [knotGeo, coreGeo, shellMat, coreMat])

  useEffect(() => {
    invalidate()
  }, [colors, active, invalidate])

  useEffect(() => {
    if (!active || reduced) return
    const unsubPointer = subscribePointer ? subscribePointer(() => invalidate()) : () => {}
    const unsubScroll = subscribeScroll ? subscribeScroll(() => invalidate()) : () => {}
    return () => {
      unsubPointer()
      unsubScroll()
    }
  }, [active, reduced, subscribePointer, subscribeScroll, invalidate])

  useFrame((_, delta) => {
    if (!active || reduced || !groupRef.current) return

    const clampedDelta = Math.min(delta, 0.05)
    const factor = Math.min(1, clampedDelta * 5.5)

    const px = pointerRef?.current?.active ? pointerRef.current.x : 0
    const py = pointerRef?.current?.active ? pointerRef.current.y : 0
    const scroll = scrollProgressRef?.current ?? 0

    const targetRotY = 0.35 + px * 0.42 + scroll * 0.75
    const targetRotX = 0.22 - py * 0.28 + scroll * 0.2
    const targetPosX = px * 0.06
    const targetPosY = -scroll * 0.18

    const g = groupRef.current
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, targetRotY, factor)
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, targetRotX, factor)
    g.position.x = THREE.MathUtils.lerp(g.position.x, targetPosX, factor)
    g.position.y = THREE.MathUtils.lerp(g.position.y, targetPosY, factor)

    const moving =
      Math.abs(targetRotY - g.rotation.y) > 0.0005 ||
      Math.abs(targetRotX - g.rotation.x) > 0.0005 ||
      Math.abs(targetPosX - g.position.x) > 0.0005 ||
      Math.abs(targetPosY - g.position.y) > 0.0005

    if (moving) {
      invalidate()
    }
  })

  return (
    <group ref={groupRef} rotation={[0.22, 0.35, 0]}>
      <mesh geometry={knotGeo} material={shellMat} />
      <mesh geometry={coreGeo} material={coreMat} />
    </group>
  )
}

export default function HeroScene({
  pointerRef,
  subscribePointer,
  scrollProgressRef,
  subscribeScroll,
}) {
  const reduced = useReducedMotion()
  const containerRef = useRef(null)
  const [inView, setInView] = useState(true)
  const [colors] = useState(() => readSceneColors())
  useEffect(() => {
    const el = containerRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
      },
      { threshold: 0.05 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={containerRef}
      className="relative aspect-square w-full max-w-[210px] xl:max-w-[230px]"
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.5]}
        frameloop="demand"
        camera={{ position: [0, 0, 4.9], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <hemisphereLight args={[colors.text, colors.bg, 1.15]} />
        <directionalLight position={[4, 5, 5]} intensity={1.6} color={colors.text} />
        <directionalLight position={[-4, -2, 3]} intensity={1.1} color={colors.accent} />
        <directionalLight position={[0, -4, -3]} intensity={0.6} color={colors.accent} />
        <DeskObject
          pointerRef={pointerRef}
          subscribePointer={subscribePointer}
          scrollProgressRef={scrollProgressRef}
          subscribeScroll={subscribeScroll}
          active={inView}
          reduced={reduced}
          colors={colors}
        />
      </Canvas>
    </div>
  )
}
