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
 * Fixed page-wide 3D layer for desktop — always BEHIND content (z-0).
 * Fades as you leave the hero so case studies stay readable.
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
      const p = Math.min(1, Math.max(0, window.scrollY / max))
      scrollProgress.current = p

      // Strong in hero, soft through services, mostly gone by case studies
      const hero = Math.max(0, 1 - window.scrollY / (window.innerHeight * 0.85))
      const soft = Math.max(0, 1 - (window.scrollY - window.innerHeight * 0.5) / (window.innerHeight * 1.2))
      setOpacity(Math.min(1, hero * 0.35 + soft * 0.65))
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

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 hidden md:block"
      style={{ opacity, transition: "opacity 120ms linear" }}
    >
      <div
        className="absolute inset-0"
        style={{
          maskImage:
            "linear-gradient(90deg, transparent 0%, transparent 30%, rgba(0,0,0,0.45) 44%, black 56%)",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent 0%, transparent 30%, rgba(0,0,0,0.45) 44%, black 56%)",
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
