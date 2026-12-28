"use client"

import { useMemo, useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import * as THREE from "three"

const vertex = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`

const fragment = /* glsl */ `
precision mediump float;
varying vec2 vUv;
uniform float uTime;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

void main() {
  vec2 uv = vUv;
  vec2 p = uv * 2.0 - 1.0;
  p.x *= 1.6;

  float glow = 0.0;
  for (int i = 0; i < 7; i++) {
    float fi = float(i);
    vec2 c = vec2(sin(uTime * 0.35 + fi * 1.7) * 0.62, cos(uTime * 0.28 + fi * 1.3) * 0.42);
    float d = length(p - c);
    glow += 0.045 / (d * d + 0.03);
  }

  float core = 0.18 / (length(p) * length(p) + 0.08);
  float ring = smoothstep(0.04, 0.0, abs(length(p) - 0.42 - sin(uTime * 0.6) * 0.02));
  float grid = step(0.96, fract(uv.x * 18.0)) + step(0.96, fract(uv.y * 10.0));

  vec3 cyan = vec3(0.13, 0.83, 0.93);
  vec3 mag = vec3(1.0, 0.18, 0.58);
  vec3 col = vec3(0.027, 0.016, 0.078);
  col += cyan * (glow * 0.55 + core * 0.7);
  col += mag * ring * 0.55;
  col += vec3(0.55, 0.7, 0.85) * grid * 0.05;
  col += cyan * hash(uv * 40.0 + uTime) * 0.015;

  gl_FragColor = vec4(col, 1.0);
}
`

function Field({ animate }: { animate: boolean }) {
  const mat = useRef<THREE.ShaderMaterial>(null)
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), [])

  useFrame((state) => {
    if (!animate || !mat.current) return
    mat.current.uniforms.uTime.value = state.clock.getElapsedTime()
  })

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={mat}
        vertexShader={vertex}
        fragmentShader={fragment}
        uniforms={uniforms}
        depthWrite={false}
      />
    </mesh>
  )
}

export default function SignalShader({ animate }: { animate: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.25]}
      frameloop={animate ? "always" : "demand"}
      gl={{ antialias: false, alpha: false, powerPreference: "low-power" }}
      camera={{ position: [0, 0, 1] }}
      style={{ width: "100%", height: "100%" }}
    >
      <Field animate={animate} />
    </Canvas>
  )
}
