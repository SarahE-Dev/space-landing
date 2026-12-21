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
 * The orb stays locked to the hero stage and fades with the first scroll,
 * so the handoff into featured work stays continuous.
 */
export default function SiteExperience() {
  const quality = useWebGLQuality()
  const scrollProgress = useRef(0)
  const shellRef = useRef<HTMLDivElement>(null)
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
      const shell = shellRef.current
      const stage = document.getElementById("hero-stage")
      if (!shell || !stage) return

      const stageRect = stage.getBoundingClientRect()
      const home = document.getElementById("home")
      const homeBottom = home?.getBoundingClientRect().bottom ?? window.innerHeight
      const fadeDistance = Math.max(1, window.innerHeight * 0.72)
      const nextOpacity = Math.min(1, Math.max(0, homeBottom / fadeDistance))
      scrollProgress.current = Math.min(1, Math.max(0, window.scrollY / fadeDistance))
      setOpacity((prev) => (Math.abs(prev - nextOpacity) < 0.015 ? prev : nextOpacity))

      shell.style.left = `${stageRect.left}px`
      shell.style.top = `${stageRect.top}px`
      shell.style.width = `${stageRect.width}px`
      shell.style.height = `${stageRect.height}px`

      const mask =
        "radial-gradient(ellipse 72% 68% at 50% 52%, #000 48%, rgba(0,0,0,0.58) 70%, transparent 84%)"
      shell.style.maskImage = mask
      shell.style.webkitMaskImage = mask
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
      ref={shellRef}
      aria-hidden
      className="pointer-events-none fixed z-0 hidden overflow-hidden md:block"
      style={{ opacity: ready ? opacity : 0 }}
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
    </div>
  )
}

/** Decorative static neural art for mobile hero / accents */
export function ExperienceFallback({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`}>
      <NeuralSceneFallback dense align="center" />
    </div>
  )
}
