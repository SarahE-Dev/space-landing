"use client"

import { useEffect, useMemo, useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import * as THREE from "three"
import type { WebGLQuality } from "@/hooks/use-webgl-quality"

/** Soft radial glow texture for additive billboard "fake bloom" (keeps canvas alpha). */
let cachedGlowTexture: THREE.CanvasTexture | null | undefined

function getGlowTexture() {
  if (cachedGlowTexture !== undefined) return cachedGlowTexture
  if (typeof document === "undefined") {
    cachedGlowTexture = null
    return null
  }
  const size = 160
  const canvas = document.createElement("canvas")
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext("2d")
  if (!ctx) {
    cachedGlowTexture = null
    return null
  }
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  g.addColorStop(0, "rgba(255,255,255,1)")
  g.addColorStop(0.22, "rgba(255,255,255,0.65)")
  g.addColorStop(0.5, "rgba(255,255,255,0.18)")
  g.addColorStop(1, "rgba(255,255,255,0)")
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  cachedGlowTexture = tex
  return tex
}

function GlowSprite({
  color,
  scale = 2.4,
  opacity = 0.55,
  position = [0, 0, 0] as [number, number, number],
}: {
  color: string
  scale?: number
  opacity?: number
  position?: [number, number, number]
}) {
  const texture = useMemo(() => getGlowTexture(), [])
  if (!texture) return null
  return (
    <sprite position={position} scale={[scale, scale, 1]}>
      <spriteMaterial
        map={texture}
        color={color}
        transparent
        opacity={opacity}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </sprite>
  )
}

type NodeData = {
  position: THREE.Vector3
  phase: number
  speed: number
  size: number
}

type LinkData = {
  curve: THREE.QuadraticBezierCurve3
}

function buildGraph(count: number) {
  const nodes: NodeData[] = []
  for (let i = 0; i < count; i++) {
    const theta = Math.acos(1 - (2 * (i + 0.5)) / count)
    const phi = Math.PI * (1 + Math.sqrt(5)) * i
    const shell = i % 3
    // Compact radius: keeps streams near the core, out of the text column
    const radius = (0.95 + (i % 7) * 0.035) * (shell === 0 ? 0.62 : shell === 1 ? 0.88 : 1.05)
    let x = radius * Math.sin(theta) * Math.cos(phi)
    const y = radius * Math.cos(theta) * 0.72
    let z = radius * Math.sin(theta) * Math.sin(phi)
    // Bias slightly outward on +X so the silhouette reads to the right
    x = x * 0.92 + 0.08
    nodes.push({
      position: new THREE.Vector3(x, y, z),
      phase: (i * 0.37) % (Math.PI * 2),
      speed: 0.22 + (i % 5) * 0.07,
      size: 0.012 + (i % 4) * 0.004,
    })
  }

  const links: LinkData[] = []
  for (let i = 0; i < nodes.length; i++) {
    const nearest = nodes
      .map((node, j) => ({ j, d: nodes[i].position.distanceTo(node.position) }))
      .filter((e) => e.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 2)

    for (const entry of nearest) {
      if (entry.j <= i) continue
      const a = nodes[i].position
      const b = nodes[entry.j].position
      const mid = a.clone().add(b).multiplyScalar(0.5)
      const outward = mid.clone().normalize().multiplyScalar(0.32 + entry.d * 0.1)
      links.push({
        curve: new THREE.QuadraticBezierCurve3(a.clone(), mid.add(outward), b.clone()),
      })
    }
  }

  return { nodes, links }
}

const coreVertex = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = -mv.xyz;
    gl_Position = projectionMatrix * mv;
  }
`

const coreFragment = /* glsl */ `
  uniform float uTime;
  uniform float uMorph;
  uniform vec3 uColorCore;
  uniform vec3 uColorRim;
  varying vec3 vNormal;
  varying vec3 vViewPosition;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x),
          mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
          mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
      f.z
    );
  }

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.55);

    float n = noise(normal * 3.6 + vec3(uTime * 0.42, uTime * 0.26, uMorph));
    float n2 = noise(normal * 7.5 - vec3(uTime * 0.18, uMorph, uTime * 0.31));
    float pulse = 0.58 + 0.42 * sin(uTime * 1.45 + n * 6.2831);
    float bands = smoothstep(0.35, 0.75, fract(n2 * 2.4 + uTime * 0.22));
    float energy = smoothstep(0.55, 0.95, fresnel) * (0.35 + bands * 0.65);

    vec3 color = mix(uColorCore, uColorRim, fresnel * 0.85 + n * 0.15);
    color += uColorRim * fresnel * (0.45 + uMorph * 0.4);
    color += vec3(0.14, 0.32, 0.38) * n * pulse;
    color += vec3(0.55, 0.85, 0.95) * energy * 0.55;
    color *= 0.9 + pulse * 0.14;

    float alpha = 0.86 + fresnel * 0.12 + energy * 0.06;
    gl_FragColor = vec4(color, alpha);
  }
`

function ShaderCore({
  animate,
  morph,
}: {
  animate: boolean
  morph: React.MutableRefObject<number>
}) {
  const matRef = useRef<THREE.ShaderMaterial>(null)
  const groupRef = useRef<THREE.Group>(null)
  const shellRef = useRef<THREE.Mesh>(null)
  const latticeRef = useRef<THREE.Mesh>(null)

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMorph: { value: 0 },
      uColorCore: { value: new THREE.Color("#7dd3e8") },
      uColorRim: { value: new THREE.Color("#d484b5") },
    }),
    []
  )

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    const m = morph.current
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = t
      matRef.current.uniforms.uMorph.value = m
    }
    if (!animate || !groupRef.current) return

    const breathe = 1 + Math.sin(t * 1.25) * 0.035 + m * 0.12
    groupRef.current.scale.setScalar(breathe)

    if (shellRef.current) {
      shellRef.current.rotation.y = t * 0.16
      shellRef.current.rotation.z = Math.sin(t * 0.3) * 0.12
      shellRef.current.scale.setScalar(1 + m * 0.25)
    }
    if (latticeRef.current) {
      latticeRef.current.rotation.y = -t * 0.22
      latticeRef.current.rotation.x = t * 0.08 + m * 0.4
    }
  })

  return (
    <group ref={groupRef}>
      {/* Soft bloom sprites: luminous but controlled */}
      <GlowSprite color="#7dd3e8" scale={4.1} opacity={0.62} />
      <GlowSprite color="#d484b5" scale={3.1} opacity={0.46} />
      <GlowSprite color="#e8f7fc" scale={1.55} opacity={0.74} />

      <mesh ref={shellRef}>
        <sphereGeometry args={[0.9, 48, 48]} />
        <meshBasicMaterial
          color="#d484b5"
          transparent
          opacity={0.12}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.05, 32, 32]} />
        <meshBasicMaterial
          color="#5eb8cc"
          transparent
          opacity={0.07}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      <mesh>
        <icosahedronGeometry args={[0.52, 3]} />
        <shaderMaterial
          ref={matRef}
          vertexShader={coreVertex}
          fragmentShader={coreFragment}
          uniforms={uniforms}
          transparent
          depthWrite={false}
        />
      </mesh>

      <mesh ref={latticeRef}>
        <icosahedronGeometry args={[0.46, 1]} />
        <meshBasicMaterial
          color="#8ad4e6"
          wireframe
          transparent
          opacity={0.45}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      <mesh>
        <sphereGeometry args={[0.18, 48, 48]} />
        <meshBasicMaterial color="#d8eef5" toneMapped={false} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.075, 24, 24]} />
        <meshBasicMaterial color="#f4fbff" toneMapped={false} />
      </mesh>

      <pointLight color="#7dd3e8" intensity={2.0} distance={5} decay={2} />
      <pointLight color="#d484b5" intensity={1.2} distance={4} decay={2} position={[0.35, -0.2, 0.25]} />
    </group>
  )
}

function NeuralNetwork({
  nodes,
  links,
  animate,
  morph,
  light,
}: {
  nodes: NodeData[]
  links: LinkData[]
  animate: boolean
  morph: React.MutableRefObject<number>
  light: boolean
}) {
  const nodesRef = useRef<THREE.Group>(null)
  const tubesRef = useRef<THREE.Group>(null)
  const tubes = useMemo(
    () =>
      links.map((link, i) => ({
        geometry: new THREE.TubeGeometry(
          link.curve,
          light ? 14 : 28,
          light ? 0.0022 : 0.0026,
          4,
          false
        ),
        color: i % 2 === 0 ? "#6ec4d4" : "#c48eae",
        opacity: 0.26 + (i % 3) * 0.08,
      })),
    [links, light]
  )

  useFrame((state) => {
    if (!animate) return
    const t = state.clock.getElapsedTime()
    const m = morph.current
    if (nodesRef.current) {
      nodesRef.current.children.forEach((child, i) => {
        const node = nodes[i]
        if (!node || !(child instanceof THREE.Mesh)) return
        const pulse = 1 + Math.sin(t * node.speed + node.phase) * (0.1 + m * 0.08)
        child.scale.setScalar(pulse)
      })
    }
    if (tubesRef.current) {
      tubesRef.current.children.forEach((child, i) => {
        if (!(child instanceof THREE.Mesh)) return
        const mat = child.material as THREE.MeshBasicMaterial
        const base = tubes[i]?.opacity ?? 0.3
        mat.opacity = base * (0.75 + 0.25 * Math.sin(t * 1.8 + i * 0.7))
      })
    }
  })

  return (
    <group>
      <group ref={tubesRef}>
        {tubes.map((tube, i) => (
          <mesh key={i} geometry={tube.geometry}>
            <meshBasicMaterial
              color={tube.color}
              transparent
              opacity={tube.opacity}
              depthWrite={false}
              toneMapped={false}
            />
          </mesh>
        ))}
      </group>
      <group ref={nodesRef}>
        {nodes.map((node, i) => (
          <mesh key={i} position={node.position}>
            <sphereGeometry args={[node.size, light ? 8 : 12, light ? 8 : 12]} />
            <meshBasicMaterial
              color={i % 3 === 0 ? "#c48eae" : "#7ec8d8"}
              transparent
              opacity={0.9}
              toneMapped={false}
            />
          </mesh>
        ))}
      </group>
    </group>
  )
}

function DataFlows({
  links,
  animate,
  morph,
  count,
}: {
  links: LinkData[]
  animate: boolean
  morph: React.MutableRefObject<number>
  count: number
}) {
  const fineRef = useRef<THREE.Points>(null)
  const pulseRef = useRef<THREE.Points>(null)
  const pulseCount = Math.max(8, Math.floor(count / 3))
  const { positions, meta, pulsePositions, pulseMeta } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const meta = Array.from({ length: count }, (_, i) => ({
      linkIndex: i % Math.max(links.length, 1),
      offset: (i * 0.17) % 1,
      speed: 0.12 + (i % 6) * 0.035,
    }))
    const pulsePositions = new Float32Array(pulseCount * 3)
    const pulseMeta = Array.from({ length: pulseCount }, (_, i) => ({
      linkIndex: (i * 3) % Math.max(links.length, 1),
      offset: (i * 0.29) % 1,
      speed: 0.08 + (i % 4) * 0.02,
    }))
    return { positions, meta, pulsePositions, pulseMeta }
  }, [count, links.length, pulseCount])

  useFrame((state) => {
    if (!animate || links.length === 0) return
    const t = state.clock.getElapsedTime()
    const boost = 1 + morph.current * 0.9
    if (fineRef.current) {
      const attr = fineRef.current.geometry.attributes.position as THREE.BufferAttribute
      for (let i = 0; i < count; i++) {
        const m = meta[i]
        const link = links[m.linkIndex]
        if (!link) continue
        const u = (m.offset + t * m.speed * boost) % 1
        const p = link.curve.getPoint(u)
        attr.setXYZ(i, p.x, p.y, p.z)
      }
      attr.needsUpdate = true
    }
    if (pulseRef.current) {
      const attr = pulseRef.current.geometry.attributes.position as THREE.BufferAttribute
      for (let i = 0; i < pulseCount; i++) {
        const m = pulseMeta[i]
        const link = links[m.linkIndex]
        if (!link) continue
        const u = (m.offset + t * m.speed * boost) % 1
        const p = link.curve.getPoint(u)
        attr.setXYZ(i, p.x, p.y, p.z)
      }
      attr.needsUpdate = true
    }
  })

  return (
    <group>
      <points ref={fineRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} count={count} />
        </bufferGeometry>
        <pointsMaterial
          size={0.024}
          color="#c5e8f0"
          transparent
          opacity={0.7}
          sizeAttenuation
          depthWrite={false}
          toneMapped={false}
        />
      </points>
      <points ref={pulseRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[pulsePositions, 3]}
            count={pulseCount}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.055}
          color="#e8f7fc"
          transparent
          opacity={0.85}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </points>
    </group>
  )
}

function DriftField({ count, animate }: { count: number; animate: boolean }) {
  const ref = useRef<THREE.Points>(null)
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 8
      arr[i * 3 + 1] = (Math.random() - 0.5) * 6
      arr[i * 3 + 2] = (Math.random() - 0.5) * 5 - 1
    }
    return arr
  }, [count])

  useFrame((state) => {
    if (!animate || !ref.current) return
    ref.current.rotation.y = state.clock.getElapsedTime() * 0.02
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} count={count} />
      </bufferGeometry>
      <pointsMaterial
        size={0.01}
        color="#9b7eb8"
        transparent
        opacity={0.28}
        depthWrite={false}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </points>
  )
}

export type ExperienceProps = {
  quality: Exclude<WebGLQuality, "none">
  scrollProgress: React.MutableRefObject<number>
  active?: boolean
}

function SceneContent({ quality, scrollProgress }: ExperienceProps) {
  const rootRef = useRef<THREE.Group>(null)
  const parallaxRef = useRef<THREE.Group>(null)
  const morph = useRef(0)
  const pointer = useRef({ x: 0, y: 0 })
  const light = quality === "low"
  const graph = useMemo(() => buildGraph(light ? 18 : 28), [light])

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener("pointermove", onMove, { passive: true })
    return () => window.removeEventListener("pointermove", onMove)
  }, [])

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    const p = scrollProgress.current
    const targetMorph =
      THREE.MathUtils.smoothstep(p, 0.02, 0.28) * 0.85 +
      THREE.MathUtils.smoothstep(p, 0.28, 0.55) * 0.4
    morph.current += (targetMorph - morph.current) * 0.06

    // Core centered in the right-panel canvas (~70-75% of page width)
    const cam = state.camera
    const camX = 0.12 + p * 0.18
    const camY = 0.06 + Math.sin(p * Math.PI) * 0.1
    const camZ = 3.2 - p * 0.42
    cam.position.x += (camX - cam.position.x) * 0.05
    cam.position.y += (camY - cam.position.y) * 0.05
    cam.position.z += (camZ - cam.position.z) * 0.05
    cam.lookAt(0.08, 0.03, 0)

    if (rootRef.current) {
      const compact = state.size.width < 560
      rootRef.current.position.x = compact ? 0.28 : 0.1
      rootRef.current.scale.setScalar((compact ? 0.98 : 1.12) + morph.current * 0.08)
      rootRef.current.rotation.y = t * 0.04 + p * 0.55
      rootRef.current.rotation.x = Math.sin(t * 0.22) * 0.045 + p * 0.12
      rootRef.current.rotation.z = Math.sin(t * 0.15) * 0.02
      const fade = 1 - THREE.MathUtils.smoothstep(p, 0.62, 0.9)
      rootRef.current.scale.multiplyScalar(1 + Math.sin(t * 0.9) * 0.012)
      rootRef.current.visible = fade > 0.05
      rootRef.current.position.z = -p * 0.7
    }

    if (parallaxRef.current) {
      const tx = pointer.current.x * (0.26 + morph.current * 0.1)
      const ty = pointer.current.y * 0.14
      parallaxRef.current.rotation.y += (tx - parallaxRef.current.rotation.y) * 0.07
      parallaxRef.current.rotation.x += (-ty - parallaxRef.current.rotation.x) * 0.07
      parallaxRef.current.position.x += (pointer.current.x * 0.08 - parallaxRef.current.position.x) * 0.05
      parallaxRef.current.position.y += (-pointer.current.y * 0.05 - parallaxRef.current.position.y) * 0.05
    }

    const key = state.scene.getObjectByName("key-light") as THREE.PointLight | undefined
    if (key) {
      key.position.x = 0.8 + pointer.current.x * 0.6
      key.position.y = 0.9 + pointer.current.y * 0.4
      key.intensity = 1.2 + morph.current * 0.5
    }
  })

  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[2.5, 1.8, 3]} intensity={0.45} color="#b8a8d8" />
      <pointLight name="key-light" position={[0.8, 0.9, 1.8]} intensity={1.4} color="#7dd3e8" distance={8} />

      <group ref={parallaxRef}>
        <group ref={rootRef} position={[0.1, 0.02, 0]} scale={1.12}>
          <ShaderCore animate morph={morph} />
          <NeuralNetwork nodes={graph.nodes} links={graph.links} animate morph={morph} light={light} />
          <DataFlows
            links={graph.links}
            animate
            morph={morph}
            count={light ? 42 : 84}
          />
          <DriftField count={light ? 32 : 56} animate />
        </group>
      </group>
    </>
  )
}

export function NeuralSceneFallback({ dense = false }: { dense?: boolean }) {
  return (
    <div
      aria-hidden
      className="absolute inset-0 overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 50% 48% at 72% 55%, rgba(125,211,232,0.18), transparent 58%), radial-gradient(ellipse 42% 38% at 78% 60%, rgba(212,132,181,0.14), transparent 55%), radial-gradient(ellipse 35% 32% at 85% 70%, rgba(155,126,184,0.12), transparent 50%)",
      }}
    >
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 900 700" fill="none" preserveAspectRatio="xMaxYMid slice">
        <defs>
          <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f4fbff" stopOpacity="0.9" />
            <stop offset="35%" stopColor="#7dd3e8" stopOpacity="0.7" />
            <stop offset="70%" stopColor="#d484b5" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#d484b5" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="arcCyan" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6ec4d4" stopOpacity="0" />
            <stop offset="50%" stopColor="#7dd3e8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#6ec4d4" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="arcMag" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#c48eae" stopOpacity="0" />
            <stop offset="50%" stopColor="#d484b5" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#9b7eb8" stopOpacity="0" />
          </linearGradient>
          <filter id="softBlur" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="8" />
          </filter>
        </defs>

        <circle cx="680" cy="380" r="110" fill="url(#coreGlow)" opacity="0.55" filter="url(#softBlur)" />
        <circle cx="680" cy="380" r="68" stroke="#9b7eb8" strokeOpacity="0.28" strokeWidth="1" />
        <circle cx="680" cy="380" r="44" stroke="#7dd3e8" strokeOpacity="0.35" strokeWidth="0.9" />
        <circle cx="680" cy="380" r="20" fill="#7dd3e8" fillOpacity="0.75" />
        <circle cx="680" cy="380" r="7" fill="#f4fbff" />

        <path d="M680 380 C600 280, 560 250, 520 270" stroke="url(#arcCyan)" strokeWidth="0.9" />
        <path d="M680 380 C760 290, 820 300, 850 350" stroke="url(#arcMag)" strokeWidth="0.9" />
        <path d="M680 380 C620 460, 580 520, 540 545" stroke="url(#arcMag)" strokeWidth="0.8" />
        <path d="M680 380 C750 450, 800 500, 835 530" stroke="url(#arcCyan)" strokeWidth="0.8" />
        <path d="M680 380 C640 340, 600 350, 575 400" stroke="url(#arcCyan)" strokeWidth="0.7" />
        <path d="M680 380 C735 410, 770 380, 805 340" stroke="url(#arcMag)" strokeWidth="0.7" />
        {dense && (
          <>
            <path d="M680 380 C650 260, 700 230, 745 250" stroke="url(#arcCyan)" strokeWidth="0.6" />
            <path d="M680 380 C705 510, 660 560, 620 575" stroke="url(#arcMag)" strokeWidth="0.6" />
          </>
        )}

        {[
          [520, 270, "#7dd3e8"],
          [850, 350, "#d484b5"],
          [540, 545, "#c48eae"],
          [835, 530, "#7dd3e8"],
          [575, 400, "#7ec8d8"],
          [805, 340, "#c48eae"],
        ].map(([x, y, color], i) => (
          <g key={i}>
            <circle cx={x as number} cy={y as number} r="3.5" fill={color as string} fillOpacity="0.85" />
            <circle cx={x as number} cy={y as number} r="8" fill={color as string} fillOpacity="0.12" />
          </g>
        ))}
      </svg>
    </div>
  )
}

/** Full interactive experience canvas (desktop / low tier). */
export function ExperienceCanvas({ quality, scrollProgress, active = true }: ExperienceProps) {
  // Match device pixel ratio (capped at 2) so the core stays crisp
  const dpr: [number, number] = quality === "high" ? [1, 2] : [1, 1.75]

  return (
    <Canvas
      dpr={dpr}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0.12, 0.06, 3.2], fov: 38, near: 0.1, far: 40 }}
      gl={{
        antialias: true,
        alpha: true,
        premultipliedAlpha: true,
        preserveDrawingBuffer: true,
        powerPreference: "high-performance",
        toneMapping: THREE.NoToneMapping,
        toneMappingExposure: 1,
      }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0)
        gl.setClearAlpha(0)
        gl.outputColorSpace = THREE.SRGBColorSpace
      }}
      style={{ background: "transparent", width: "100%", height: "100%" }}
    >
      <SceneContent quality={quality} scrollProgress={scrollProgress} />
    </Canvas>
  )
}

/** Hero-only mount kept for dynamic import compatibility. */
export default function NeuralScene({
  className = "",
  quality = "high",
}: {
  className?: string
  quality?: Exclude<WebGLQuality, "none">
}) {
  const scrollProgress = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      scrollProgress.current = Math.min(1, Math.max(0, window.scrollY / max))
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <div className={`relative h-full w-full ${className}`}>
      <ExperienceCanvas quality={quality} scrollProgress={scrollProgress} />
    </div>
  )
}
