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
 * Fixed hero 3D: right half only so the core sits ~70-75% across the page.
 * Soft left fade (painted overlay) keeps seam-free blending into the text column.
 */
export default function SiteExperience() {
  const quality = useWebGLQuality()
  const scrollProgress = useRef(0)
  const [opacity, setOpacity] = useState(1)
  const [ready, setReady] = useState(false)
  const [pageVisible, setPageVisible] = useState(true)

  useEffect(() => {
    if (quality === "none") return
    let idle = 0
    const start = () => setReady(true)
    if (typeof window.requestIdleCallback === "function") {
      idle = window.requestIdleCallback(start, { timeout: 700 })
    } else {
      idle = window.setTimeout(start, 180)
    }
    const onVisibility = () => setPageVisible(document.visibilityState === "visible")
    document.addEventListener("visibilitychange", onVisibility)
    return () => {
      if (typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(idle)
      else window.clearTimeout(idle)
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [quality])

  useEffect(() => {
    if (quality === "none") return
    let frame = 0
    const update = () => {
      frame = 0
      // Drive the scene from hero scroll so motion stays purposeful while it is visible.
      scrollProgress.current = Math.min(1, Math.max(0, window.scrollY / Math.max(1, window.innerHeight)))

      const t = window.scrollY / Math.max(1, window.innerHeight * 0.72)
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
  if (opacity <= 0.02) return null

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-y-0 right-0 z-0 hidden w-[50%] md:block lg:w-[48%] xl:w-[50%]"
      style={{ opacity: ready ? opacity : 0, transition: "opacity 700ms ease" }}
    >
      <div className="absolute inset-0">
        {ready ? (
          <ExperienceCanvas
            quality={quality}
            scrollProgress={scrollProgress}
            active={pageVisible}
          />
        ) : null}
      </div>
      {/* Soft dissolve into the text column: no hard panel edge */}
      <div
        className="absolute inset-y-0 left-0 z-[1] w-[56%] max-w-[320px]"
        style={{
          background:
            "linear-gradient(90deg, #05010d 0%, rgba(5,1,13,0.92) 22%, rgba(5,1,13,0.55) 52%, rgba(5,1,13,0.18) 78%, transparent 100%)",
        }}
      />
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
