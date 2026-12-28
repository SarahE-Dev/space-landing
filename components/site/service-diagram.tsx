"use client"

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"

const stroke = {
  websites: "#22d3ee",
  "web-apps": "#a855f7",
  ai: "#ff2d95",
} as const

function Packet({
  path,
  color,
  dur,
  reduced,
}: {
  path: string
  color: string
  dur: string
  reduced: boolean
}) {
  if (reduced) return null
  return (
    <circle r="3.2" fill={color}>
      <animateMotion dur={dur} repeatCount="indefinite" path={path} />
    </circle>
  )
}

export default function ServiceDiagram({ id, tall = false }: { id: string; tall?: boolean }) {
  const reducedMotion = usePrefersReducedMotion()
  const color = stroke[id as keyof typeof stroke] ?? "#22d3ee"
  const motionClass = reducedMotion ? "" : "diagram-flow"

  return (
    <div
      aria-hidden
      className={`relative overflow-hidden rounded-[var(--radius-sm)] border border-white/[0.1] bg-[#070414] ${tall ? "h-64 sm:h-80 [@media(max-height:700px)]:h-36" : "mb-5 h-44"}`}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_42%,rgba(34,211,238,0.16),transparent_46%),radial-gradient(circle_at_18%_80%,rgba(255,45,149,0.1),transparent_42%)]" />
      <svg viewBox="0 0 320 148" className="relative h-full w-full" fill="none">
        <defs>
          <pattern id={`grid-${id}`} width="16" height="16" patternUnits="userSpaceOnUse">
            <path d="M16 0 H0 V16" stroke="rgba(255,255,255,0.05)" />
          </pattern>
          <linearGradient id={`fade-${id}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={color} stopOpacity="0.2" />
            <stop offset="55%" stopColor={color} stopOpacity="0.95" />
            <stop offset="100%" stopColor="#ff2d95" stopOpacity="0.45" />
          </linearGradient>
        </defs>
        <rect width="320" height="148" fill={`url(#grid-${id})`} />

        {id === "websites" && (
          <>
            <rect x="22" y="28" width="168" height="96" rx="8" stroke={color} strokeOpacity="0.55" />
            <rect x="22" y="28" width="168" height="18" rx="8" fill={color} fillOpacity="0.12" />
            <circle cx="34" cy="37" r="2.4" fill="#ff2d95" fillOpacity="0.8" />
            <circle cx="44" cy="37" r="2.4" fill="#fbbf24" fillOpacity="0.7" />
            <circle cx="54" cy="37" r="2.4" fill="#22d3ee" fillOpacity="0.8" />
            <rect x="36" y="58" width="72" height="9" rx="2" fill={color} fillOpacity="0.75" />
            <rect x="36" y="74" width="118" height="5" rx="2" fill="#94a3b8" fillOpacity="0.4" />
            <rect x="36" y="86" width="96" height="5" rx="2" fill="#94a3b8" fillOpacity="0.28" />
            <rect x="36" y="102" width="52" height="10" rx="3" fill="#ff2d95" fillOpacity="0.75" />
            <path className={motionClass} d="M190 78 H248" stroke={`url(#fade-${id})`} strokeWidth="1.6" />
            <path className={motionClass} d="M248 78 C268 78, 268 48, 286 48" stroke={`url(#fade-${id})`} strokeWidth="1.4" />
            <path className={motionClass} d="M248 78 C268 78, 268 108, 286 108" stroke={`url(#fade-${id})`} strokeWidth="1.4" />
            <circle cx="286" cy="48" r="9" stroke={color} strokeOpacity="0.85" />
            <circle cx="286" cy="108" r="9" stroke="#ff2d95" strokeOpacity="0.8" />
            <Packet path="M190 78 H286" color="#e8f7fc" dur="3.4s" reduced={reducedMotion} />
            <Packet path="M248 78 C268 78, 268 48, 286 48" color="#22d3ee" dur="4.1s" reduced={reducedMotion} />
          </>
        )}

        {id === "web-apps" && (
          <>
            <rect x="18" y="26" width="92" height="100" rx="8" stroke={color} strokeOpacity="0.55" />
            <rect x="30" y="40" width="42" height="7" rx="2" fill={color} fillOpacity="0.7" />
            <rect x="30" y="58" width="68" height="22" rx="4" fill={color} fillOpacity="0.16" />
            <rect x="30" y="88" width="30" height="24" rx="4" fill="#22d3ee" fillOpacity="0.22" />
            <rect x="66" y="88" width="30" height="24" rx="4" fill="#ff2d95" fillOpacity="0.18" />
            <path className={motionClass} d="M110 76 H138" stroke={`url(#fade-${id})`} strokeWidth="1.6" />
            <rect x="138" y="26" width="108" height="100" rx="8" stroke="#22d3ee" strokeOpacity="0.5" />
            <rect x="152" y="86" width="16" height="26" rx="2" fill="#22d3ee" fillOpacity="0.35" />
            <rect x="174" y="68" width="16" height="44" rx="2" fill="#22d3ee" fillOpacity="0.55" />
            <rect x="196" y="52" width="16" height="60" rx="2" fill="#a855f7" fillOpacity="0.55" />
            <rect x="218" y="74" width="16" height="38" rx="2" fill="#22d3ee" fillOpacity="0.4" />
            <path className={motionClass} d="M246 76 H272" stroke={`url(#fade-${id})`} strokeWidth="1.6" />
            <circle cx="286" cy="76" r="12" stroke="#ff2d95" strokeOpacity="0.8" />
            <circle cx="286" cy="76" r="4" fill="#ff2d95" />
            <Packet path="M110 76 H138" color="#e8f7fc" dur="3.2s" reduced={reducedMotion} />
            <Packet path="M246 76 H286" color="#22d3ee" dur="3.6s" reduced={reducedMotion} />
          </>
        )}

        {id === "ai" && (
          <>
            <circle cx="48" cy="74" r="22" stroke={color} strokeOpacity="0.85" />
            <circle cx="48" cy="74" r="8" fill={color} fillOpacity="0.9" />
            <path className={motionClass} d="M70 74 H118" stroke={`url(#fade-${id})`} strokeWidth="1.6" />
            <rect x="118" y="46" width="78" height="56" rx="8" stroke="#22d3ee" strokeOpacity="0.6" />
            <path d="M132 64 H182 M132 76 H174 M132 88 H166" stroke="#22d3ee" strokeOpacity="0.7" />
            <path className={motionClass} d="M196 74 H236" stroke={`url(#fade-${id})`} strokeWidth="1.6" />
            <circle cx="258" cy="46" r="12" stroke="#a855f7" strokeOpacity="0.85" />
            <circle cx="278" cy="74" r="12" stroke="#22d3ee" strokeOpacity="0.85" />
            <circle cx="258" cy="104" r="12" stroke="#ff2d95" strokeOpacity="0.85" />
            <path d="M236 74 L248 52 M236 74 H266 M236 74 L248 98" stroke={color} strokeOpacity="0.55" />
            <Packet path="M70 74 H118" color="#ff2d95" dur="3.1s" reduced={reducedMotion} />
            <Packet path="M196 74 H278" color="#e8f7fc" dur="3.8s" reduced={reducedMotion} />
            <Packet path="M236 74 L258 46" color="#a855f7" dur="4.2s" reduced={reducedMotion} />
          </>
        )}
      </svg>
    </div>
  )
}
