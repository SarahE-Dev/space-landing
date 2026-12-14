"use client"

import { useEffect, useState } from "react"
import { useMediaQuery } from "@/hooks/use-media-query"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"

export type WebGLQuality = "high" | "low" | "none"

/**
 * high  — desktop, motion OK, capable GPU → full scene + bloom
 * low   — tablet / constrained → lighter scene, no bloom, DPR capped
 * none  — mobile, reduced-motion, or Save-Data → static fallback only
 */
export function useWebGLQuality(): WebGLQuality {
  const reducedMotion = usePrefersReducedMotion()
  const isMobile = useMediaQuery("(max-width: 767px)")
  const isNarrow = useMediaQuery("(max-width: 1023px)")
  const [tier, setTier] = useState<WebGLQuality>("none")

  useEffect(() => {
    if (reducedMotion || isMobile) {
      setTier("none")
      return
    }

    const nav = navigator as Navigator & {
      deviceMemory?: number
      connection?: { saveData?: boolean }
    }

    if (nav.connection?.saveData) {
      setTier("none")
      return
    }

    const cores = navigator.hardwareConcurrency || 8
    const memory = nav.deviceMemory ?? 8
    // Only drop to low on clearly weak devices or narrow tablets — 4-core VMs still get high
    const constrained = cores <= 2 || memory <= 2 || isNarrow

    setTier(constrained ? "low" : "high")
  }, [reducedMotion, isMobile, isNarrow])

  return tier
}
