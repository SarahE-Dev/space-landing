"use client"

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"

const marks = {
  "01": (
    <>
      <circle cx="28" cy="36" r="10" stroke="#22d3ee" strokeOpacity="0.8" />
      <circle cx="92" cy="22" r="7" stroke="#a855f7" strokeOpacity="0.75" />
      <circle cx="108" cy="52" r="8" stroke="#ff2d95" strokeOpacity="0.8" />
      <path d="M38 34 L84 24 M38 40 L100 50" stroke="#22d3ee" strokeOpacity="0.45" />
    </>
  ),
  "02": (
    <>
      <rect x="18" y="14" width="86" height="48" rx="6" stroke="#22d3ee" strokeOpacity="0.7" />
      <rect x="28" y="26" width="36" height="6" rx="2" fill="#22d3ee" fillOpacity="0.7" />
      <rect x="28" y="38" width="58" height="4" rx="2" fill="#94a3b8" fillOpacity="0.4" />
      <rect x="28" y="48" width="28" height="8" rx="2" fill="#ff2d95" fillOpacity="0.7" />
    </>
  ),
  "03": (
    <>
      <rect x="22" y="40" width="92" height="16" rx="4" stroke="#22d3ee" strokeOpacity="0.55" />
      <rect x="30" y="28" width="76" height="16" rx="4" stroke="#a855f7" strokeOpacity="0.6" />
      <rect x="38" y="16" width="60" height="16" rx="4" stroke="#ff2d95" strokeOpacity="0.65" />
    </>
  ),
  "04": (
    <>
      <circle cx="36" cy="38" r="12" stroke="#22d3ee" strokeOpacity="0.8" />
      <path d="M52 38 H92" stroke="#22d3ee" strokeOpacity="0.55" />
      <path d="M92 38 L108 24 M92 38 L108 52" stroke="#ff2d95" strokeOpacity="0.7" />
      <circle cx="112" cy="24" r="5" fill="#a855f7" />
      <circle cx="112" cy="52" r="5" fill="#22d3ee" />
    </>
  ),
} as const

export default function ProcessMark({ step }: { step: string }) {
  const reducedMotion = usePrefersReducedMotion()
  const art = marks[step as keyof typeof marks]

  return (
    <div
      aria-hidden
      className="relative mt-4 h-20 overflow-hidden rounded-[var(--radius-sm)] border border-white/[0.08] bg-[#070414]"
    >
      <svg viewBox="0 0 128 72" className="h-full w-full" fill="none">
        {art}
        {!reducedMotion && (
          <circle r="2.6" fill="#e8f7fc">
            <animateMotion dur="2.4s" repeatCount="indefinite" path="M16 58 H112" />
          </circle>
        )}
        <path className={reducedMotion ? "" : "diagram-flow"} d="M16 58 H112" stroke="#22d3ee" strokeOpacity="0.35" />
      </svg>
    </div>
  )
}
