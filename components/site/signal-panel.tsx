"use client"

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"

/** Abstract signal field. Decorative only; no client marks or metrics. */
export default function SignalPanel({ label }: { label: string }) {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <div
      aria-hidden
      className="relative overflow-hidden rounded-[var(--radius)] border border-white/[0.12] bg-[#070414] p-5"
    >
      <p className="font-display text-[11px] font-medium uppercase tracking-[0.18em] text-cyan-300">
        {label}
      </p>
      <svg viewBox="0 0 320 180" className="mt-3 h-48 w-full" fill="none">
        <defs>
          <radialGradient id="signalGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#7dd3e8" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#7dd3e8" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="160" cy="92" r="54" fill="url(#signalGlow)" />
        <circle cx="160" cy="92" r="28" stroke="#7dd3e8" strokeOpacity="0.55" />
        <circle cx="160" cy="92" r="8" fill="#e8f7fc" />
        {[
          [48, 40],
          [268, 46],
          [42, 140],
          [274, 136],
          [160, 24],
          [160, 158],
        ].map(([x, y], i) => (
          <g key={i}>
            <path
              className={reducedMotion ? "" : "diagram-flow"}
              d={`M160 92 L${x} ${y}`}
              stroke={i % 2 === 0 ? "#22d3ee" : "#ff2d95"}
              strokeOpacity="0.45"
            />
            <circle cx={x} cy={y} r="4" fill={i % 2 === 0 ? "#7dd3e8" : "#d484b5"} />
          </g>
        ))}
      </svg>
    </div>
  )
}
