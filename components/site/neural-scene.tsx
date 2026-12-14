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
    const radius = (1.35 + (i % 7) * 0.05) * (shell === 0 ? 0.7 : shell === 1 ? 1 : 1.2)
    nodes.push({
      position: new THREE.Vector3(
        radius * Math.sin(theta) * Math.cos(phi),
        radius * Math.cos(theta) * 0.78,
        radius * Math.sin(theta) * Math.sin(phi)
      ),
      phase: (i * 0.37) % (Math.PI * 2),
      speed: 0.22 + (i % 5) * 0.07,
      size: 0.025 + (i % 4) * 0.009,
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
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.4);

    float n = noise(normal * 3.2 + vec3(uTime * 0.35, uTime * 0.22, uMorph));
    float pulse = 0.55 + 0.45 * sin(uTime * 1.6 + n * 6.2831);

    vec3 color = mix(uColorCore, uColorRim, fresnel);
    color += uColorRim * fresnel * (1.1 + uMorph * 0.7);
    color += vec3(0.25, 0.55, 0.65) * n * pulse;
    color *= 1.15 + pulse * 0.35;

    // High alpha so transparent-canvas compositing stays visible (additive alpha was ~0)
    float alpha = 0.92 + fresnel * 0.08;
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
      uColorCore: { value: new THREE.Color("#67e8f9") },
      uColorRim: { value: new THREE.Color("#ff2d95") },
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
      {/* Additive glow shells — fake bloom without opaque EffectComposer */}
      <GlowSprite color="#67e8f9" scale={3.8} opacity={0.65} />
      <GlowSprite color="#ff2d95" scale={3.0} opacity={0.55} />
      <GlowSprite color="#a5f3fc" scale={1.5} opacity={0.75} />

      <mesh ref={shellRef}>
        <sphereGeometry args={[0.98, 48, 48]} />
        <meshBasicMaterial
          color="#ff2d95"
          transparent
          opacity={0.22}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.18, 32, 32]} />
        <meshBasicMaterial
          color="#22d3ee"
          transparent
          opacity={0.12}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      <mesh>
        <icosahedronGeometry args={[0.58, 3]} />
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
        <icosahedronGeometry args={[0.52, 1]} />
        <meshBasicMaterial
          color="#67e8f9"
          wireframe
          transparent
          opacity={0.85}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      <mesh>
        <sphereGeometry args={[0.22, 48, 48]} />
        <meshBasicMaterial color="#e0f7ff" toneMapped={false} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.1, 24, 24]} />
        <meshBasicMaterial color="#ffffff" toneMapped={false} />
      </mesh>

      <pointLight color="#67e8f9" intensity={3.2} distance={6} decay={2} />
      <pointLight color="#ff2d95" intensity={2.2} distance={5} decay={2} position={[0.4, -0.25, 0.3]} />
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
  const tubes = useMemo(
    () =>
      links.map((link, i) => ({
        geometry: new THREE.TubeGeometry(link.curve, light ? 16 : 28, light ? 0.005 : 0.0065, 5, false),
        color: i % 2 === 0 ? "#22d3ee" : "#ff2d95",
      })),
    [links, light]
  )

  useFrame((state) => {
    if (!animate || !nodesRef.current) return
    const t = state.clock.getElapsedTime()
    const m = morph.current
    nodesRef.current.children.forEach((child, i) => {
      const node = nodes[i]
      if (!node || !(child instanceof THREE.Mesh)) return
      const pulse = 1 + Math.sin(t * node.speed + node.phase) * (0.16 + m * 0.12)
      child.scale.setScalar(pulse)
    })
  })

  return (
    <group>
      {tubes.map((tube, i) => (
        <mesh key={i} geometry={tube.geometry}>
          <meshBasicMaterial
            color={tube.color}
            transparent
            opacity={0.75}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      ))}
      <group ref={nodesRef}>
        {nodes.map((node, i) => (
          <mesh key={i} position={node.position}>
            <sphereGeometry args={[node.size * 1.25, light ? 10 : 14, light ? 10 : 14]} />
            <meshBasicMaterial
              color={i % 3 === 0 ? "#ff2d95" : "#67e8f9"}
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
  const pointsRef = useRef<THREE.Points>(null)
  const { positions, meta } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const meta = Array.from({ length: count }, (_, i) => ({
      linkIndex: i % Math.max(links.length, 1),
      offset: (i * 0.17) % 1,
      speed: 0.1 + (i % 6) * 0.03,
    }))
    return { positions, meta }
  }, [count, links.length])

  useFrame((state) => {
    if (!animate || !pointsRef.current || links.length === 0) return
    const t = state.clock.getElapsedTime()
    const attr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute
    const boost = 1 + morph.current * 0.8
    for (let i = 0; i < count; i++) {
      const m = meta[i]
      const link = links[m.linkIndex]
      if (!link) continue
      const u = (m.offset + t * m.speed * boost) % 1
      const p = link.curve.getPoint(u)
      attr.setXYZ(i, p.x, p.y, p.z)
    }
    attr.needsUpdate = true
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} count={count} />
      </bufferGeometry>
      <pointsMaterial
        size={0.07}
        color="#e0f7ff"
        transparent
        opacity={1}
        sizeAttenuation
        depthWrite={false}
        toneMapped={false}
      />
    </points>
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
        size={0.022}
        color="#c084fc"
        transparent
        opacity={0.7}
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
}

function SceneContent({ quality, scrollProgress }: ExperienceProps) {
  const rootRef = useRef<THREE.Group>(null)
  const parallaxRef = useRef<THREE.Group>(null)
  const morph = useRef(0)
  const pointer = useRef({ x: 0, y: 0 })
  const light = quality === "low"
  const graph = useMemo(() => buildGraph(light ? 22 : 36), [light])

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
    // Hero → services → work morph curve
    const targetMorph = THREE.MathUtils.smoothstep(p, 0.02, 0.28) * 0.85 + THREE.MathUtils.smoothstep(p, 0.28, 0.55) * 0.4
    morph.current += (targetMorph - morph.current) * 0.06

    // Camera path: core framed mid-right so the whole sphere + streams stay on-screen
    const cam = state.camera
    const camX = 1.55 + p * 0.35
    const camY = 0.08 + Math.sin(p * Math.PI) * 0.25
    const camZ = 3.55 - p * 0.9
    cam.position.x += (camX - cam.position.x) * 0.05
    cam.position.y += (camY - cam.position.y) * 0.05
    cam.position.z += (camZ - cam.position.z) * 0.05
    cam.lookAt(1.35, 0.04, 0)

    if (rootRef.current) {
      rootRef.current.rotation.y = t * 0.04 + p * 1.2
      rootRef.current.rotation.x = Math.sin(t * 0.2) * 0.05 + p * 0.25
      const fade = 1 - THREE.MathUtils.smoothstep(p, 0.62, 0.9)
      rootRef.current.scale.setScalar(1.05 + morph.current * 0.15)
      rootRef.current.visible = fade > 0.05
      rootRef.current.traverse((obj) => {
        if (obj instanceof THREE.Mesh && obj.material && "opacity" in obj.material) {
          // leave materials alone; visibility handles late-scroll fade
        }
      })
      // Dim via group position push back late in page
      rootRef.current.position.z = -p * 0.8
    }

    if (parallaxRef.current) {
      const tx = pointer.current.x * (0.22 + morph.current * 0.1)
      const ty = pointer.current.y * 0.12
      parallaxRef.current.rotation.y += (tx - parallaxRef.current.rotation.y) * 0.05
      parallaxRef.current.rotation.x += (-ty - parallaxRef.current.rotation.x) * 0.05
    }

    // Mouse-reactive key light
    const key = state.scene.getObjectByName("key-light") as THREE.PointLight | undefined
    if (key) {
      key.position.x = 1.5 + pointer.current.x * 1.2
      key.position.y = 1.2 + pointer.current.y * 0.8
      key.intensity = 1.1 + morph.current * 0.8
    }
  })

  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[3, 2, 4]} intensity={0.7} color="#c4b5fd" />
      <pointLight name="key-light" position={[2.4, 1.2, 2]} intensity={2.1} color="#67e8f9" distance={12} />

      <group ref={parallaxRef}>
        <group ref={rootRef} position={[1.35, 0.04, 0]} scale={1.15}>
          <ShaderCore animate morph={morph} />
          <NeuralNetwork nodes={graph.nodes} links={graph.links} animate morph={morph} light={light} />
          <DataFlows
            links={graph.links}
            animate
            morph={morph}
            count={light ? 36 : 72}
          />
          <DriftField count={light ? 55 : 110} animate />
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
          "radial-gradient(ellipse 55% 50% at 68% 42%, rgba(34,211,238,0.24), transparent 58%), radial-gradient(ellipse 48% 42% at 62% 48%, rgba(255,45,149,0.22), transparent 55%), radial-gradient(ellipse 40% 36% at 74% 62%, rgba(168,85,247,0.18), transparent 50%)",
      }}
    >
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 900 700" fill="none">
        <defs>
          <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="35%" stopColor="#67e8f9" stopOpacity="0.85" />
            <stop offset="70%" stopColor="#ff2d95" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#ff2d95" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="arcCyan" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0" />
            <stop offset="50%" stopColor="#67e8f9" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="arcMag" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#ff2d95" stopOpacity="0" />
            <stop offset="50%" stopColor="#ff2d95" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
          </linearGradient>
          <filter id="softBlur" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="10" />
          </filter>
        </defs>

        <circle cx="620" cy="330" r="130" fill="url(#coreGlow)" opacity="0.6" filter="url(#softBlur)" />
        <circle cx="620" cy="330" r="82" stroke="#a855f7" strokeOpacity="0.4" strokeWidth="1.5" />
        <circle cx="620" cy="330" r="56" stroke="#22d3ee" strokeOpacity="0.5" strokeWidth="1.25" />
        <circle cx="620" cy="330" r="28" fill="#67e8f9" fillOpacity="0.88" />
        <circle cx="620" cy="330" r="11" fill="#ffffff" />

        <path d="M620 330 C510 200, 420 170, 340 205" stroke="url(#arcCyan)" strokeWidth="1.6" />
        <path d="M620 330 C720 215, 800 235, 840 305" stroke="url(#arcMag)" strokeWidth="1.6" />
        <path d="M620 330 C535 430, 470 510, 400 535" stroke="url(#arcMag)" strokeWidth="1.4" />
        <path d="M620 330 C710 420, 770 480, 815 515" stroke="url(#arcCyan)" strokeWidth="1.4" />
        <path d="M620 330 C555 275, 495 295, 455 360" stroke="url(#arcCyan)" strokeWidth="1.25" />
        <path d="M620 330 C690 365, 735 325, 780 275" stroke="url(#arcMag)" strokeWidth="1.25" />
        {dense && (
          <>
            <path d="M620 330 C580 180, 640 140, 700 160" stroke="url(#arcCyan)" strokeWidth="1.1" />
            <path d="M620 330 C650 500, 580 560, 520 580" stroke="url(#arcMag)" strokeWidth="1.1" />
          </>
        )}

        {[
          [340, 205, "#67e8f9"],
          [840, 305, "#ff2d95"],
          [400, 535, "#ff2d95"],
          [815, 515, "#67e8f9"],
          [455, 360, "#67e8f9"],
          [780, 275, "#ff2d95"],
          [530, 240, "#a855f7"],
          [710, 460, "#67e8f9"],
        ].map(([x, y, color], i) => (
          <g key={i}>
            <circle cx={x as number} cy={y as number} r="8" fill={color as string} fillOpacity="0.22" />
            <circle cx={x as number} cy={y as number} r="3.4" fill={color as string} />
          </g>
        ))}
      </svg>
    </div>
  )
}

/** Full interactive experience canvas (desktop / low tier). */
export function ExperienceCanvas({ quality, scrollProgress }: ExperienceProps) {
  const dpr: [number, number] = quality === "high" ? [1, 2] : [1, 1.35]

  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [1.55, 0.08, 3.55], fov: 40, near: 0.1, far: 40 }}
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
