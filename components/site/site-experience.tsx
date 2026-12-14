"use client"

import dynamic from "next/dynamic"
import { useEffect, useRef, useState } from "react"
import { useWebGLQuality } from "@/hooks/use-webgl-quality"
import { NeuralSceneFallback } from "./neural-scene"

const ExperienceCanvas = dynamic(
  () => import("./neural-scene").then((m) => m.ExperienceCanvas),
  { ssr: false, loading: () => null }
)

/**
 * Fixed hero 3D layer for desktop — behind content (z-0).
 * Fully fades out before Services/Work so body copy stays clean.
 */
export default function SiteExperience() {
  const quality = useWebGLQuality()
  const scrollProgress = useRef(0)
  const [opacity, setOpacity] = useState(1)

  useEffect(() => {
    if (quality === "none") return
    let frame = 0
    const update = () => {
      frame = 0
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      scrollProgress.current = Math.min(1, Math.max(0, window.scrollY / max))

      // Visible only through the hero. Gone by ~70% of first viewport.
      const t = window.scrollY / Math.max(1, window.innerHeight * 0.7)
      setOpacity(Math.max(0, 1 - t))
    }
    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [quality])

  if (quality === "none") return null
  // Unmount when fully faded to free GPU and guarantee no bleed-through
  if (opacity <= 0.02) return null

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 hidden md:block"
      style={{ opacity, transition: "opacity 100ms linear" }}
    >
      <div
        className="absolute inset-0"
        style={{
          maskImage:
            "linear-gradient(90deg, transparent 0%, transparent 34%, rgba(0,0,0,0.4) 48%, black 60%)",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent 0%, transparent 34%, rgba(0,0,0,0.4) 48%, black 60%)",
        }}
      >
        <ExperienceCanvas quality={quality} scrollProgress={scrollProgress} />
      </div>
    </div>
  )
}

/** Decorative static neural art for mobile hero / accents */
export function ExperienceFallback({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`}>
      <NeuralSceneFallback dense />
    </div>
  )
}
