import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useTheme } from '../../hooks/useTheme'

// TODO: Replace primitive desk-cube assembly with Draco-compressed .glb from /models/ when ready.
function DeskObject({ pointerRef, active, accentHex, surfaceHex }) {
  const groupRef = useRef(null)
  const { invalidate } = useThree()

  const { boxGeo, ringGeo, coreMat, wireMat, ringMat } = useMemo(() => {
    const bGeo = new THREE.BoxGeometry(1.55, 1.55, 1.55)
    const rGeo = new THREE.TorusGeometry(1.45, 0.035, 16, 64)

    const cMat = new THREE.MeshStandardMaterial({
      color: surfaceHex,
      roughness: 0.35,
      metalness: 0.25,
    })
    const wMat = new THREE.MeshBasicMaterial({
      color: accentHex,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    })
    const rgMat = new THREE.MeshStandardMaterial({
      color: accentHex,
      roughness: 0.25,
      metalness: 0.6,
    })

    return {
      boxGeo: bGeo,
      ringGeo: rGeo,
      coreMat: cMat,
      wireMat: wMat,
      ringMat: rgMat,
    }
  }, [accentHex, surfaceHex])

  useEffect(() => {
    return () => {
      boxGeo.dispose()
      ringGeo.dispose()
      coreMat.dispose()
      wireMat.dispose()
      ringMat.dispose()
    }
  }, [boxGeo, ringGeo, coreMat, wireMat, ringMat])

  useFrame((_, delta) => {
    if (!active || !groupRef.current) return
    const targetY = pointerRef.current.x * 0.55
    const targetX = -pointerRef.current.y * 0.35
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetY + 0.45,
      Math.min(1, delta * 5),
    )
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetX + 0.25,
      Math.min(1, delta * 5),
    )
    invalidate()
  })

  return (
    <group ref={groupRef} rotation={[0.25, 0.45, 0]}>
      <mesh geometry={boxGeo} material={coreMat} />
      <mesh geometry={boxGeo} material={wireMat} scale={1.03} />
      <mesh geometry={ringGeo} material={ringMat} rotation={[Math.PI / 2.6, 0.3, 0]} />
    </group>
  )
}

export default function HeroScene() {
  const { theme } = useTheme()
  const containerRef = useRef(null)
  const pointerRef = useRef({ x: 0, y: 0 })
  const [inView, setInView] = useState(true)
  const [cursorActive, setCursorActive] = useState(false)

  useEffect(() => {
    const el = containerRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
      },
      { threshold: 0.1 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const accentHex = theme === 'light' ? '#3E5BFF' : '#7C8CFF'
  const surfaceHex = theme === 'light' ? '#FFFFFF' : '#17171A'

  const handlePointerMove = (e) => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return
    pointerRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
    pointerRef.current.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1)
    if (!cursorActive) setCursorActive(true)
  }

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        pointerRef.current = { x: 0, y: 0 }
        setCursorActive(false)
      }}
      className="relative aspect-square w-full max-w-[300px] sm:max-w-[360px]"
      aria-hidden="true"
    >
      <Canvas
        dpr={[1, 1.5]}
        frameloop={inView && cursorActive ? 'always' : 'demand'}
        camera={{ position: [0, 0, 4.4], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={theme === 'light' ? 1.1 : 0.8} />
        <directionalLight position={[4, 5, 4]} intensity={1.4} />
        <directionalLight position={[-4, -3, 2]} intensity={0.6} color={accentHex} />
        <DeskObject
          pointerRef={pointerRef}
          active={inView}
          accentHex={accentHex}
          surfaceHex={surfaceHex}
        />
      </Canvas>
    </div>
  )
}
