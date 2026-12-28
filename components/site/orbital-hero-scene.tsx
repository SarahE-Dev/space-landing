"use client"

import dynamic from "next/dynamic"
import { useEffect, useMemo, useRef, useState } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import * as THREE from "three"
import { Sparkles } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"
import { useWebGLQuality, type WebGLQuality } from "@/hooks/use-webgl-quality"

const MAGIC_WHISPERS = [
  "Making magic",
  "Neural core energized",
  "Always learning",
  "Idea to live product",
  "Built with love & AI",
]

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
  g.addColorStop(0.24, "rgba(255,255,255,0.72)")
  g.addColorStop(0.55, "rgba(255,255,255,0.18)")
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
  scale = 2.8,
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

const coreVertex = /* glsl */ `
  uniform float uTime;
  uniform float uBoost;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  void main() {
    float wave = sin(position.x * 5.0 + uTime * 2.2) * cos(position.y * 5.0 - uTime * 1.8) * (0.018 + uBoost * 0.042);
    vec3 displaced = position + normal * wave;
    vNormal = normalize(normalMatrix * normal);
    vec4 mv = modelViewMatrix * vec4(displaced, 1.0);
    vViewPosition = -mv.xyz;
    gl_Position = projectionMatrix * mv;
  }
`

const coreFragment = /* glsl */ `
  uniform float uTime;
  uniform float uBoost;
  uniform vec3 uColorCyan;
  uniform vec3 uColorMagenta;
  uniform vec3 uColorViolet;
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
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.2);
    float flow = noise(normal * 2.1 + vec3(uTime * 0.22, uTime * 0.14, -uTime * 0.12));
    float ripple = noise(normal * 3.8 - vec3(uTime * 0.16, 0.2, uTime * 0.18));
    float rim = smoothstep(0.08, 0.9, fresnel);
    float facing = max(dot(normal, viewDir), 0.0);
    vec3 lightDir = normalize(vec3(0.45, 0.72, 0.55));
    float spec = pow(max(dot(reflect(-viewDir, normal), lightDir), 0.0), 34.0);

    vec3 deep = vec3(0.03, 0.02, 0.14);
    vec3 plasma = mix(uColorViolet, uColorCyan, smoothstep(0.22, 0.76, flow));
    vec3 body = mix(deep, plasma, 0.58 + ripple * 0.28);
    vec3 color = mix(body, uColorMagenta, rim * (0.62 + uBoost * 0.3));
    color += uColorCyan * pow(facing, 1.35) * (0.4 + uBoost * 0.35);
    color += vec3(0.86, 0.98, 1.0) * pow(rim, 1.45) * 0.92;
    color += vec3(1.0, 0.95, 1.0) * spec * 0.65;

    float alpha = 0.9 + rim * 0.1;
    gl_FragColor = vec4(color, alpha);
  }
`

type NodeData = {
  position: THREE.Vector3
  size: number
}

function buildOrbitalGraph(count: number) {
  const nodes: NodeData[] = []
  for (let i = 0; i < count; i++) {
    const theta = Math.acos(1 - (2 * (i + 0.5)) / count)
    const phi = Math.PI * (1 + Math.sqrt(5)) * i
    const shell = i % 3
    const radius = (1.16 + (i % 6) * 0.05) * (shell === 0 ? 0.82 : shell === 1 ? 1.0 : 1.18)
    nodes.push({
      position: new THREE.Vector3(
        radius * Math.sin(theta) * Math.cos(phi),
        radius * Math.cos(theta) * 0.84,
        radius * Math.sin(theta) * Math.sin(phi)
      ),
      size: 0.02 + (i % 3) * 0.008,
    })
  }

  const curves: THREE.QuadraticBezierCurve3[] = []
  for (let i = 0; i < nodes.length; i++) {
    const nearest = nodes
      .map((n, j) => ({ j, d: nodes[i].position.distanceTo(n.position) }))
      .filter((e) => e.j > i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 2)

    for (const entry of nearest) {
      const a = nodes[i].position
      const b = nodes[entry.j].position
      const mid = a.clone().add(b).multiplyScalar(0.5)
      const outward = mid.clone().normalize().multiplyScalar(0.32 + entry.d * 0.09)
      curves.push(new THREE.QuadraticBezierCurve3(a.clone(), mid.add(outward), b.clone()))
    }
  }

  return { nodes, curves }
}

/** 3D stardust burst emitted whenever the user sparks magic! */
function MagicBurst({ burstSignal }: { burstSignal: React.MutableRefObject<number> }) {
  const pointsRef = useRef<THREE.Points>(null)
  const matRef = useRef<THREE.PointsMaterial>(null)
  const count = 80
  const lastSignal = useRef(0)
  const progress = useRef(1)

  const { positions, directions } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const dirs: THREE.Vector3[] = []
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      const speed = 1.1 + Math.random() * 1.4
      dirs.push(
        new THREE.Vector3(
          Math.sin(phi) * Math.cos(theta) * speed,
          Math.cos(phi) * speed,
          Math.sin(phi) * Math.sin(theta) * speed
        )
      )
    }
    return { positions: pos, directions: dirs }
  }, [])

  useFrame((_, delta) => {
    if (burstSignal.current !== lastSignal.current) {
      lastSignal.current = burstSignal.current
      progress.current = 0
    }
    if (progress.current >= 1 || !pointsRef.current || !matRef.current) {
      if (matRef.current) matRef.current.opacity = 0
      return
    }
    progress.current = Math.min(1, progress.current + delta * 1.15)
    const ease = 1 - Math.pow(1 - progress.current, 3)
    const attr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < count; i++) {
      const d = directions[i]
      attr.setXYZ(i, d.x * ease, d.y * ease, d.z * ease)
    }
    attr.needsUpdate = true
    matRef.current.opacity = Math.sin(progress.current * Math.PI) * 0.95
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} count={count} />
      </bufferGeometry>
      <pointsMaterial
        ref={matRef}
        size={0.075}
        color="#ff79c6"
        transparent
        opacity={0}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </points>
  )
}

function OrbitalCoreContent({
  quality,
  boostRef,
  burstSignal,
}: {
  quality: Exclude<WebGLQuality, "none">
  boostRef: React.MutableRefObject<number>
  burstSignal: React.MutableRefObject<number>
}) {
  const rootRef = useRef<THREE.Group>(null)
  const matRef = useRef<THREE.ShaderMaterial>(null)
  const latticeRef = useRef<THREE.Mesh>(null)
  const ringARef = useRef<THREE.Mesh>(null)
  const ringBRef = useRef<THREE.Mesh>(null)
  const ringCRef = useRef<THREE.Mesh>(null)
  const satARef = useRef<THREE.Mesh>(null)
  const satBRef = useRef<THREE.Mesh>(null)
  const satCRef = useRef<THREE.Mesh>(null)
  const pulsesRef = useRef<THREE.Points>(null)
  const starsRef = useRef<THREE.Points>(null)
  const pointer = useRef({ x: 0, y: 0 })
  const smoothBoost = useRef(0)

  const light = quality === "low"
  const graph = useMemo(() => buildOrbitalGraph(light ? 18 : 28), [light])

  const tubes = useMemo(
    () =>
      graph.curves.map((curve, i) => ({
        geometry: new THREE.TubeGeometry(curve, light ? 14 : 24, 0.0032, 4, false),
        color: i % 3 === 0 ? "#ff2d95" : i % 2 === 0 ? "#00f0ff" : "#a855f7",
        opacity: 0.35 + (i % 3) * 0.08,
      })),
    [graph.curves, light]
  )

  const pulseCount = light ? 48 : 96
  const { pulsePositions, pulseMeta } = useMemo(() => {
    const arr = new Float32Array(pulseCount * 3)
    const meta = Array.from({ length: pulseCount }, (_, i) => ({
      curveIndex: i % Math.max(graph.curves.length, 1),
      offset: (i * 0.19) % 1,
      speed: 0.085 + (i % 5) * 0.022,
    }))
    return { pulsePositions: arr, pulseMeta: meta }
  }, [graph.curves.length, pulseCount])

  const starCount = light ? 110 : 220
  const starPositions = useMemo(() => {
    const arr = new Float32Array(starCount * 3)
    for (let i = 0; i < starCount; i++) {
      const r = 1.65 + Math.random() * 2.4
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = r * Math.cos(phi)
      arr[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta)
    }
    return arr
  }, [starCount])

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uBoost: { value: 0 },
      uColorCyan: { value: new THREE.Color("#00f0ff") },
      uColorMagenta: { value: new THREE.Color("#ff2d95") },
      uColorViolet: { value: new THREE.Color("#a855f7") },
    }),
    []
  )

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener("pointermove", onMove, { passive: true })
    return () => window.removeEventListener("pointermove", onMove)
  }, [])

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    boostRef.current *= 0.95
    smoothBoost.current += (boostRef.current - smoothBoost.current) * 0.1
    const b = smoothBoost.current

    if (matRef.current) {
      matRef.current.uniforms.uTime.value = t
      matRef.current.uniforms.uBoost.value = b
    }

    if (rootRef.current) {
      const targetY = t * 0.24 + pointer.current.x * 0.45
      const targetX = Math.sin(t * 0.4) * 0.12 - pointer.current.y * 0.24
      rootRef.current.rotation.y += (targetY - rootRef.current.rotation.y) * 0.06
      rootRef.current.rotation.x += (targetX - rootRef.current.rotation.x) * 0.06
      rootRef.current.scale.setScalar(1.0 + b * 0.1)
    }

    if (latticeRef.current) {
      latticeRef.current.rotation.y = -t * (0.34 + b * 0.5)
      latticeRef.current.rotation.x = t * 0.14
    }

    if (ringARef.current) ringARef.current.rotation.z = t * (0.28 + b * 0.6)
    if (ringBRef.current) ringBRef.current.rotation.z = -t * (0.22 + b * 0.5)
    if (ringCRef.current) {
      ringCRef.current.rotation.y = t * 0.18
      ringCRef.current.rotation.z = -t * 0.12
    }

    if (satARef.current) {
      const a = t * 1.05
      satARef.current.position.set(Math.cos(a) * 1.18, Math.sin(a * 0.8) * 0.42, Math.sin(a) * 1.18)
    }
    if (satBRef.current) {
      const ang = -t * 0.82 + 2.1
      satBRef.current.position.set(Math.cos(ang) * 1.42, Math.cos(ang * 0.9) * 0.56, Math.sin(ang) * 1.42)
    }
    if (satCRef.current) {
      const c = t * 0.68 + 4.2
      satCRef.current.position.set(Math.sin(c) * 1.56, Math.cos(c * 1.2) * 0.65, Math.cos(c) * 1.56)
    }

    if (starsRef.current) {
      starsRef.current.rotation.y = -t * 0.06
    }

    if (pulsesRef.current && graph.curves.length > 0) {
      const attr = pulsesRef.current.geometry.attributes.position as THREE.BufferAttribute
      const speedMult = 1 + b * 2.1
      for (let i = 0; i < pulseCount; i++) {
        const m = pulseMeta[i]
        const curve = graph.curves[m.curveIndex]
        const p = curve.getPoint((m.offset + t * m.speed * speedMult) % 1)
        attr.setXYZ(i, p.x, p.y, p.z)
      }
      attr.needsUpdate = true
    }
  })

  return (
    <>
      <ambientLight intensity={0.45} />
      <pointLight position={[2.2, 2.0, 2.4]} intensity={2.6} color="#00f0ff" distance={10} />
      <pointLight position={[-2.2, -1.5, 1.8]} intensity={2.1} color="#ff2d95" distance={9} />

      <group ref={rootRef}>
        <GlowSprite color="#00f0ff" scale={3.1} opacity={0.48} />
        <GlowSprite color="#ff2d95" scale={2.45} opacity={0.32} position={[0.24, -0.16, -0.2]} />
        <GlowSprite color="#a855f7" scale={2.2} opacity={0.3} position={[-0.22, 0.2, -0.2]} />

        <MagicBurst burstSignal={burstSignal} />

        <mesh>
          <icosahedronGeometry args={[0.66, 5]} />
          <shaderMaterial
            ref={matRef}
            vertexShader={coreVertex}
            fragmentShader={coreFragment}
            uniforms={uniforms}
            transparent
            depthWrite={false}
          />
        </mesh>

        <mesh>
          <sphereGeometry args={[0.22, 32, 32]} />
          <meshBasicMaterial color="#e8fdff" toneMapped={false} />
        </mesh>

        <mesh ref={latticeRef}>
          <icosahedronGeometry args={[0.8, 2]} />
          <meshBasicMaterial
            color="#00f0ff"
            wireframe
            transparent
            opacity={0.26}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>

        <mesh ref={ringARef} rotation={[1.18, 0.22, 0]}>
          <torusGeometry args={[1.12, 0.011, 10, 128]} />
          <meshBasicMaterial color="#00f0ff" transparent opacity={0.85} depthWrite={false} toneMapped={false} />
        </mesh>
        <mesh ref={ringBRef} rotation={[0.45, 0.85, -0.45]}>
          <torusGeometry args={[1.34, 0.008, 10, 140]} />
          <meshBasicMaterial color="#ff2d95" transparent opacity={0.68} depthWrite={false} toneMapped={false} />
        </mesh>
        <mesh ref={ringCRef} rotation={[-0.65, -0.3, 0.5]}>
          <torusGeometry args={[1.54, 0.005, 8, 140]} />
          <meshBasicMaterial color="#a855f7" transparent opacity={0.46} depthWrite={false} toneMapped={false} />
        </mesh>

        <mesh ref={satARef}>
          <sphereGeometry args={[0.056, 18, 18]} />
          <meshBasicMaterial color="#67e8f9" toneMapped={false} />
        </mesh>
        <mesh ref={satBRef}>
          <sphereGeometry args={[0.048, 18, 18]} />
          <meshBasicMaterial color="#ff2d95" toneMapped={false} />
        </mesh>
        <mesh ref={satCRef}>
          <sphereGeometry args={[0.04, 16, 16]} />
          <meshBasicMaterial color="#c084fc" toneMapped={false} />
        </mesh>

        <group>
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
          {graph.nodes.map((node, i) => (
            <mesh key={i} position={node.position}>
              <sphereGeometry args={[node.size, 10, 10]} />
              <meshBasicMaterial
                color={i % 3 === 0 ? "#ff2d95" : i % 2 === 0 ? "#00f0ff" : "#c084fc"}
                transparent
                opacity={0.95}
                toneMapped={false}
              />
            </mesh>
          ))}
        </group>

        <points ref={pulsesRef}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[pulsePositions, 3]} count={pulseCount} />
          </bufferGeometry>
          <pointsMaterial
            size={0.045}
            color="#e8fdff"
            transparent
            opacity={0.95}
            sizeAttenuation
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            toneMapped={false}
          />
        </points>

        <points ref={starsRef}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[starPositions, 3]} count={starCount} />
          </bufferGeometry>
          <pointsMaterial
            size={0.028}
            color="#c4b5fd"
            transparent
            opacity={0.65}
            sizeAttenuation
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            toneMapped={false}
          />
        </points>
      </group>
    </>
  )
}

function OrbitalCanvasInner({
  quality,
  active,
  boostRef,
  burstSignal,
}: {
  quality: Exclude<WebGLQuality, "none">
  active: boolean
  boostRef: React.MutableRefObject<number>
  burstSignal: React.MutableRefObject<number>
}) {
  return (
    <Canvas
      dpr={quality === "high" ? [1, 2] : [1, 1.5]}
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, 4.6], fov: 42, near: 0.1, far: 30 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
        toneMapping: THREE.NoToneMapping,
      }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0)
        gl.outputColorSpace = THREE.SRGBColorSpace
      }}
      style={{ width: "100%", height: "100%", background: "transparent" }}
    >
      <OrbitalCoreContent
        quality={quality}
        boostRef={boostRef}
        burstSignal={burstSignal}
      />
    </Canvas>
  )
}

const DynamicOrbitalCanvas = dynamic(() => Promise.resolve(OrbitalCanvasInner), {
  ssr: false,
})

export function OrbitalFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center" aria-hidden>
      <div className="animate-pulse-soft absolute h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(0,240,255,0.42)_0%,rgba(168,85,247,0.24)_48%,rgba(255,45,149,0.12)_72%,transparent_100%)] blur-2xl sm:h-80 sm:w-80" />
      <svg
        viewBox="0 0 420 420"
        className="relative h-full w-full max-h-[390px] max-w-[390px]"
        fill="none"
      >
        <defs>
          <radialGradient id="orbitalSphere" cx="42%" cy="38%" r="58%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="28%" stopColor="#00f0ff" stopOpacity="0.95" />
            <stop offset="68%" stopColor="#7c3aed" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#ff2d95" stopOpacity="0.45" />
          </radialGradient>
        </defs>

        <g className="animate-orbit" style={{ transformOrigin: "210px 210px" }}>
          <ellipse
            cx="210"
            cy="210"
            rx="172"
            ry="64"
            stroke="#00f0ff"
            strokeOpacity="0.7"
            strokeWidth="1.5"
            transform="rotate(-22 210 210)"
          />
          <circle cx="366" cy="146" r="6" fill="#67e8f9" />
        </g>

        <g className="animate-orbit-reverse" style={{ transformOrigin: "210px 210px" }}>
          <ellipse
            cx="210"
            cy="210"
            rx="148"
            ry="54"
            stroke="#ff2d95"
            strokeOpacity="0.65"
            strokeWidth="1.4"
            transform="rotate(28 210 210)"
          />
          <circle cx="88" cy="144" r="5" fill="#ff2d95" />
        </g>

        <circle
          cx="210"
          cy="210"
          r="106"
          stroke="#a855f7"
          strokeOpacity="0.42"
          strokeWidth="1.2"
          strokeDasharray="4 6"
        />
        <circle cx="210" cy="210" r="78" fill="url(#orbitalSphere)" />
        <circle cx="210" cy="210" r="24" fill="#ffffff" fillOpacity="0.92" />
      </svg>
    </div>
  )
}

export default function OrbitalHeroScene() {
  const quality = useWebGLQuality()
  const containerRef = useRef<HTMLDivElement>(null)
  const boostRef = useRef(0)
  const burstSignal = useRef(0)
  const [mounted, setMounted] = useState(false)
  const [inView, setInView] = useState(true)
  const [tabVisible, setTabVisible] = useState(true)
  const [sparkCount, setSparkCount] = useState(0)
  const [whisper, setWhisper] = useState<string | null>(null)

  useEffect(() => {
    if (quality === "none") return
    const timer = window.setTimeout(() => setMounted(true), 80)
    const onVisibility = () => setTabVisible(document.visibilityState === "visible")
    document.addEventListener("visibilitychange", onVisibility)

    const el = containerRef.current
    const observer =
      el && typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
            threshold: 0.05,
          })
        : null
    if (el && observer) observer.observe(el)

    return () => {
      window.clearTimeout(timer)
      document.removeEventListener("visibilitychange", onVisibility)
      observer?.disconnect()
    }
  }, [quality])

  useEffect(() => {
    if (!whisper) return
    const t = window.setTimeout(() => setWhisper(null), 1900)
    return () => window.clearTimeout(t)
  }, [whisper, sparkCount])

  const sparkMagic = () => {
    boostRef.current = 1.65
    burstSignal.current += 1
    setSparkCount((prev) => {
      const next = prev + 1
      setWhisper(MAGIC_WHISPERS[(next - 1) % MAGIC_WHISPERS.length])
      return next
    })
  }

  return (
    <div
      ref={containerRef}
      onClick={sparkMagic}
      onPointerEnter={() => {
        boostRef.current = Math.max(boostRef.current, 0.75)
      }}
      className="relative h-full w-full cursor-pointer"
      title="Click to spark magic"
    >
      {/* Animated holographic SVG radar ring overlay */}
      <svg
        aria-hidden
        viewBox="0 0 460 460"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
        fill="none"
      >
        <g className="animate-orbit" style={{ transformOrigin: "230px 230px" }}>
          <circle
            cx="230"
            cy="230"
            r="208"
            stroke="#00f0ff"
            strokeOpacity="0.32"
            strokeWidth="1"
            strokeDasharray="10 14 2 14"
          />
          <circle cx="230" cy="22" r="3" fill="#00f0ff" />
        </g>
        <g className="animate-orbit-reverse" style={{ transformOrigin: "230px 230px" }}>
          <circle
            cx="230"
            cy="230"
            r="184"
            stroke="#ff2d95"
            strokeOpacity="0.28"
            strokeWidth="1"
            strokeDasharray="4 10"
          />
          <circle cx="414" cy="230" r="2.5" fill="#ff2d95" />
        </g>
      </svg>

      {/* Playful whisper toast when sparked */}
      <AnimatePresence>
        {whisper && (
          <motion.div
            key={`${whisper}-${sparkCount}`}
            initial={{ opacity: 0, y: 8, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.28 }}
            className="pointer-events-none absolute left-1/2 top-4 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-fuchsia-400/50 bg-[#08031a]/90 px-3.5 py-1 font-mono text-[11px] text-fuchsia-200 shadow-[0_0_20px_rgba(255,45,149,0.3)] backdrop-blur-md"
          >
            ✨ {whisper}
          </motion.div>
        )}
      </AnimatePresence>

      <div
        className="h-full w-full"
        style={{
          maskImage: "radial-gradient(circle at 50% 50%, black 56%, transparent 74%)",
          WebkitMaskImage: "radial-gradient(circle at 50% 50%, black 56%, transparent 74%)",
        }}
      >
        {quality !== "none" && mounted ? (
          <DynamicOrbitalCanvas
            quality={quality}
            active={inView && tabVisible}
            boostRef={boostRef}
            burstSignal={burstSignal}
          />
        ) : (
          <OrbitalFallback />
        )}
      </div>

      {/* Interactive Spark Magic button */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          sparkMagic()
        }}
        className="absolute bottom-2 left-1/2 z-20 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-cyan-400/35 bg-[#060216]/85 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-200 backdrop-blur-md transition hover:border-fuchsia-400/70 hover:bg-fuchsia-500/15 hover:text-white hover:shadow-[0_0_20px_rgba(255,45,149,0.28)] active:scale-95"
      >
        <Sparkles className="h-3 w-3 text-fuchsia-400" />
        Spark magic
        {sparkCount > 0 && (
          <span className="ml-1 rounded-full bg-cyan-400/20 px-1.5 py-0.5 text-[9px] text-cyan-200">
            {sparkCount}
          </span>
        )}
      </button>
    </div>
  )
}
