"use client"

import { useMemo, useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import * as THREE from "three"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"

type NodeData = {
  position: THREE.Vector3
  phase: number
  speed: number
}

function buildGraph(count = 42) {
  const nodes: NodeData[] = []
  for (let i = 0; i < count; i++) {
    const theta = Math.acos(1 - (2 * (i + 0.5)) / count)
    const phi = Math.PI * (1 + Math.sqrt(5)) * i
    const radius = 1.55 + (i % 5) * 0.08
    nodes.push({
      position: new THREE.Vector3(
        radius * Math.sin(theta) * Math.cos(phi),
        radius * Math.cos(theta) * 0.85,
        radius * Math.sin(theta) * Math.sin(phi)
      ),
      phase: Math.random() * Math.PI * 2,
      speed: 0.35 + Math.random() * 0.45,
    })
  }

  const links: [number, number][] = []
  for (let i = 0; i < nodes.length; i++) {
    const distances = nodes
      .map((node, j) => ({ j, d: nodes[i].position.distanceTo(node.position) }))
      .filter((entry) => entry.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 3)
    for (const entry of distances) {
      if (entry.j > i) links.push([i, entry.j])
    }
  }

  return { nodes, links }
}

function NeuralGraph({ animate }: { animate: boolean }) {
  const { nodes, links } = useMemo(() => buildGraph(48), [])
  const groupRef = useRef<THREE.Group>(null)
  const pointsRef = useRef<THREE.Points>(null)
  const linesRef = useRef<THREE.LineSegments>(null)

  const positions = useMemo(() => {
    const arr = new Float32Array(nodes.length * 3)
    nodes.forEach((node, i) => {
      arr[i * 3] = node.position.x
      arr[i * 3 + 1] = node.position.y
      arr[i * 3 + 2] = node.position.z
    })
    return arr
  }, [nodes])

  const linePositions = useMemo(() => {
    const arr = new Float32Array(links.length * 6)
    links.forEach(([a, b], i) => {
      arr[i * 6] = nodes[a].position.x
      arr[i * 6 + 1] = nodes[a].position.y
      arr[i * 6 + 2] = nodes[a].position.z
      arr[i * 6 + 3] = nodes[b].position.x
      arr[i * 6 + 4] = nodes[b].position.y
      arr[i * 6 + 5] = nodes[b].position.z
    })
    return arr
  }, [links, nodes])

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (groupRef.current && animate) {
      groupRef.current.rotation.y = t * 0.08
      groupRef.current.rotation.x = Math.sin(t * 0.15) * 0.08
    }

    if (!pointsRef.current || !animate) return
    const geo = pointsRef.current.geometry
    const pos = geo.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i]
      const pulse = 1 + Math.sin(t * node.speed + node.phase) * 0.04
      pos.setXYZ(
        i,
        node.position.x * pulse,
        node.position.y * pulse,
        node.position.z * pulse
      )
    }
    pos.needsUpdate = true
  })

  return (
    <group ref={groupRef} position={[0.2, 0, 0]} scale={1.15}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
            count={nodes.length}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.055}
          color="#67e8f9"
          transparent
          opacity={0.95}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[linePositions, 3]}
            count={links.length * 2}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#c026d3" transparent opacity={0.35} />
      </lineSegments>

      <mesh>
        <icosahedronGeometry args={[0.42, 1]} />
        <meshStandardMaterial
          color="#0b1020"
          emissive="#ff2d95"
          emissiveIntensity={0.55}
          wireframe
          transparent
          opacity={0.55}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.18, 24, 24]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#22d3ee"
          emissiveIntensity={0.9}
          transparent
          opacity={0.85}
        />
      </mesh>

      <ambientLight intensity={0.35} />
      <pointLight position={[2, 2, 2]} intensity={1.2} color="#67e8f9" />
      <pointLight position={[-2, -1, 1]} intensity={0.8} color="#ff2d95" />
    </group>
  )
}

export function NeuralSceneFallback() {
  return (
    <div
      aria-hidden
      className="absolute inset-0 overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 60% 50% at 70% 40%, rgba(34,211,238,0.18), transparent 60%), radial-gradient(ellipse 50% 45% at 55% 55%, rgba(255,45,149,0.14), transparent 55%), radial-gradient(ellipse 40% 40% at 75% 70%, rgba(168,85,247,0.12), transparent 50%)",
      }}
    >
      <svg className="absolute inset-0 h-full w-full opacity-50" viewBox="0 0 800 600" fill="none">
        <g stroke="#22d3ee" strokeOpacity="0.35" strokeWidth="1">
          <path d="M520 120 L610 210 L700 160 L650 300 L740 340" />
          <path d="M480 280 L580 320 L640 420 L560 470" />
          <path d="M540 200 L500 340 L620 380" />
        </g>
        <g fill="#67e8f9">
          <circle cx="520" cy="120" r="4" />
          <circle cx="610" cy="210" r="3.5" />
          <circle cx="700" cy="160" r="3" />
          <circle cx="650" cy="300" r="4" />
          <circle cx="580" cy="320" r="3.5" />
          <circle cx="640" cy="420" r="3" />
        </g>
        <g fill="#ff2d95">
          <circle cx="500" cy="340" r="3.5" />
          <circle cx="560" cy="470" r="3" />
          <circle cx="740" cy="340" r="3.5" />
        </g>
        <circle cx="600" cy="300" r="28" stroke="#ff2d95" strokeOpacity="0.5" fill="none" />
        <circle cx="600" cy="300" r="10" fill="#22d3ee" fillOpacity="0.7" />
      </svg>
    </div>
  )
}

export default function NeuralScene({ className = "" }: { className?: string }) {
  const reducedMotion = usePrefersReducedMotion()

  if (reducedMotion) {
    return (
      <div className={className}>
        <NeuralSceneFallback />
      </div>
    )
  }

  return (
    <div className={className}>
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 4.2], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ background: "transparent" }}
      >
        <NeuralGraph animate={!reducedMotion} />
      </Canvas>
    </div>
  )
}
