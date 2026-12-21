"use client"

import dynamic from "next/dynamic"
import { useEffect, useId, useRef, useState } from "react"
import { useWebGLQuality } from "@/hooks/use-webgl-quality"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"

const SignalShader = dynamic(() => import("./signal-shader"), { ssr: false })

const nodes = [
  [46, 38],
  [274, 42],
  [38, 142],
  [282, 138],
  [160, 22],
  [160, 162],
  [92, 92],
  [228, 92],
] as const

/** Abstract signal field. Decorative only; no client marks or metrics. */
export default function SignalPanel({ label }: { label: string }) {
  const reducedMotion = usePrefersReducedMotion()
  const quality = useWebGLQuality()
  const rootRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const useShader = quality !== "none" && !reducedMotion
  const glowId = useId().replace(/:/g, "")

  useEffect(() => {
    const node = rootRef.current
    if (!node || !useShader) return
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "120px" }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [useShader])

  return (
    <div
      ref={rootRef}
      aria-hidden
      className="relative overflow-hidden rounded-[var(--radius)] border border-white/[0.12] bg-[#070414] p-5"
    >
      <p className="relative z-10 font-display text-[11px] font-medium uppercase tracking-[0.18em] text-cyan-300">
        {label}
      </p>
      <div className="relative mt-3 h-52 overflow-hidden rounded-[var(--radius-sm)] bg-[radial-gradient(circle_at_50%_50%,rgba(34,211,238,0.16),transparent_58%)]">
        {useShader && visible ? (
          <SignalShader animate={visible} />
        ) : (
          <svg viewBox="0 0 320 180" className="h-full w-full" fill="none">
            <defs>
              <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#7dd3e8" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#7dd3e8" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="160" cy="92" r="62" fill={`url(#${glowId})`} />
            <circle cx="160" cy="92" r="36" stroke="#7dd3e8" strokeOpacity="0.4" />
            <circle cx="160" cy="92" r="22" stroke="#d484b5" strokeOpacity="0.45" />
            <circle cx="160" cy="92" r="8" fill="#e8f7fc" />
            {nodes.map(([x, y], i) => (
              <g key={i}>
                <path
                  className={reducedMotion ? "" : "diagram-flow"}
                  d={`M160 92 L${x} ${y}`}
                  stroke={i % 2 === 0 ? "#22d3ee" : "#ff2d95"}
                  strokeOpacity="0.5"
                />
                <circle cx={x} cy={y} r="4.5" fill={i % 2 === 0 ? "#7dd3e8" : "#d484b5"} />
              </g>
            ))}
            {!reducedMotion && (
              <circle r="3" fill="#e8f7fc">
                <animateMotion dur="3.2s" repeatCount="indefinite" path="M160 92 L274 42 L282 138 L160 92" />
              </circle>
            )}
          </svg>
        )}
      </div>
    </div>
  )
}
