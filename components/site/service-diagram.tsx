"use client"

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"

const stroke = {
  websites: "#22d3ee",
  "web-apps": "#a855f7",
  ai: "#ff2d95",
} as const

export default function ServiceDiagram({ id }: { id: string }) {
  const reducedMotion = usePrefersReducedMotion()
  const color = stroke[id as keyof typeof stroke] ?? "#22d3ee"
  const motionClass = reducedMotion ? "" : "diagram-flow"

  return (
    <div
      aria-hidden
      className="relative mb-5 h-36 overflow-hidden rounded-[var(--radius-sm)] border border-white/[0.1] bg-[radial-gradient(circle_at_30%_40%,rgba(34,211,238,0.12),transparent_55%),#070414]"
    >
      <svg viewBox="0 0 280 112" className="h-full w-full" fill="none">
        <defs>
          <linearGradient id={`fade-${id}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={color} stopOpacity="0.15" />
            <stop offset="50%" stopColor={color} stopOpacity="0.9" />
            <stop offset="100%" stopColor="#ff2d95" stopOpacity="0.35" />
          </linearGradient>
        </defs>
        {id === "websites" && (
          <>
            <rect x="28" y="22" width="150" height="68" rx="6" stroke={color} strokeOpacity="0.55" />
            <rect x="40" y="34" width="54" height="8" rx="2" fill={color} fillOpacity="0.7" />
            <rect x="40" y="50" width="96" height="5" rx="2" fill="#94a3b8" fillOpacity="0.45" />
            <rect x="40" y="62" width="78" height="5" rx="2" fill="#94a3b8" fillOpacity="0.3" />
            <rect x="40" y="74" width="42" height="8" rx="2" fill="#ff2d95" fillOpacity="0.7" />
            <path className={motionClass} d="M178 56 H236" stroke={`url(#fade-${id})`} strokeWidth="1.4" />
            <circle cx="246" cy="56" r="8" stroke={color} strokeOpacity="0.8" />
          </>
        )}
        {id === "web-apps" && (
          <>
            <rect x="24" y="24" width="70" height="64" rx="6" stroke={color} strokeOpacity="0.5" />
            <rect x="34" y="36" width="50" height="6" rx="2" fill={color} fillOpacity="0.65" />
            <rect x="34" y="50" width="36" height="28" rx="3" fill={color} fillOpacity="0.18" />
            <path className={motionClass} d="M94 56 H126" stroke={`url(#fade-${id})`} strokeWidth="1.4" />
            <rect x="126" y="24" width="70" height="64" rx="6" stroke="#22d3ee" strokeOpacity="0.45" />
            <rect x="138" y="38" width="18" height="36" rx="2" fill="#22d3ee" fillOpacity="0.35" />
            <rect x="162" y="50" width="18" height="24" rx="2" fill="#22d3ee" fillOpacity="0.55" />
            <path className={motionClass} d="M196 56 H228" stroke={`url(#fade-${id})`} strokeWidth="1.4" />
            <circle cx="242" cy="56" r="10" stroke="#ff2d95" strokeOpacity="0.75" />
          </>
        )}
        {id === "ai" && (
          <>
            <circle cx="52" cy="56" r="16" stroke={color} strokeOpacity="0.8" />
            <circle cx="52" cy="56" r="5" fill={color} />
            <path className={motionClass} d="M68 56 H112" stroke={`url(#fade-${id})`} strokeWidth="1.4" />
            <rect x="112" y="34" width="56" height="44" rx="6" stroke="#22d3ee" strokeOpacity="0.55" />
            <path d="M124 50 H156 M124 62 H148" stroke="#22d3ee" strokeOpacity="0.7" />
            <path className={motionClass} d="M168 56 H208" stroke={`url(#fade-${id})`} strokeWidth="1.4" />
            <circle cx="228" cy="40" r="8" stroke="#a855f7" strokeOpacity="0.8" />
            <circle cx="228" cy="72" r="8" stroke="#22d3ee" strokeOpacity="0.8" />
            <path d="M208 56 L220 44 M208 56 L220 68" stroke={color} strokeOpacity="0.55" />
          </>
        )}
      </svg>
    </div>
  )
}
