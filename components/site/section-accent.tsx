"use client"

import { useMemo, useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import * as THREE from "three"
import { useWebGLQuality } from "@/hooks/use-webgl-quality"

function MiniOrb({ color = "#22d3ee" }: { color?: string }) {
  const group = useRef<THREE.Group>(null)
  const ring = useRef<THREE.Mesh>(null)
  const positions = useMemo(() => {
    const arr = new Float32Array(20 * 3)
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2
      arr[i * 3] = Math.cos(a) * 0.55
      arr[i * 3 + 1] = Math.sin(a * 2) * 0.15
      arr[i * 3 + 2] = Math.sin(a) * 0.55
    }
    return arr
  }, [])

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (group.current) {
      group.current.rotation.y = t * 0.45
      group.current.position.y = Math.sin(t * 1.2) * 0.06
    }
    if (ring.current) ring.current.rotation.z = t * 0.6
  })

  return (
    <group ref={group}>
      <mesh>
        <sphereGeometry args={[0.22, 20, 20]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.8} roughness={0.25} />
      </mesh>
      <mesh ref={ring} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[0.38, 0.012, 8, 40]} />
        <meshBasicMaterial color="#ff2d95" transparent opacity={0.7} />
      </mesh>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} count={20} />
        </bufferGeometry>
        <pointsMaterial size={0.04} color="#e0f7ff" transparent opacity={0.85} sizeAttenuation />
      </points>
      <pointLight color={color} intensity={1.1} distance={2} />
    </group>
  )
}

function AccentFallback({ color, className }: { color: string; className?: string }) {
  return (
    <div
      aria-hidden
      className={`relative h-14 w-14 ${className ?? ""}`}
      style={{
        background: `radial-gradient(circle at 40% 35%, ${color}cc, transparent 60%), radial-gradient(circle at 70% 70%, #ff2d9566, transparent 55%)`,
        borderRadius: "9999px",
        boxShadow: `0 0 28px ${color}44`,
      }}
    />
  )
}

/** Tiny animated orb — WebGL only on high-quality desktop; CSS otherwise. */
export function ServiceAccent({
  color = "#22d3ee",
  className = "",
}: {
  color?: string
  className?: string
}) {
  const quality = useWebGLQuality()

  if (quality !== "high") {
    return <AccentFallback color={color} className={className} />
  }

  return (
    <div aria-hidden className={`h-14 w-14 ${className}`}>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 1.6], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.3} />
        <MiniOrb color={color} />
      </Canvas>
    </div>
  )
}

export function CaseStudyRibbon({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute -right-8 top-1/2 hidden h-40 w-40 -translate-y-1/2 lg:block ${className}`}
      style={{
        background:
          "radial-gradient(circle at 50% 50%, rgba(34,211,238,0.18), transparent 65%), radial-gradient(circle at 60% 40%, rgba(255,45,149,0.12), transparent 60%)",
        filter: "blur(2px)",
      }}
    />
  )
}
