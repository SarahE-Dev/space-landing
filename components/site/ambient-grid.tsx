"use client"

import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"

/** Low-contrast animated grid for atmosphere. Disabled when reduced motion is preferred. */
export default function AmbientGrid() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 hidden overflow-hidden md:block"
    >
      <div
        className={`site-grid absolute inset-0 opacity-60 ${
          reducedMotion ? "" : "site-grid-drift"
        }`}
      />
    </div>
  )
}
