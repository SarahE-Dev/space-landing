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
 * Hero canvas sits on the same center as the headline and CTAs.
 * As the services scene pins, the canvas eases to the right half so the orb stays visible.
 */
export default function SiteExperience() {
  const quality = useWebGLQuality()
  const scrollProgress = useRef(0)
  const shellRef = useRef<HTMLDivElement>(null)
  const shown = useRef({ left: 0, top: 0, width: 0, height: 0, primed: false, mode: "stage" })
  const [opacity, setOpacity] = useState(1)
  const [docked, setDocked] = useState(false)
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
      const home = document.getElementById("home")
      const services = document.getElementById("services")
      const fadeStart = services
        ? services.offsetTop + services.offsetHeight - window.innerHeight * 0.85
        : window.innerHeight * 0.72
      const span = Math.max(1, fadeStart + window.innerHeight * 0.35)
      scrollProgress.current = Math.min(1, Math.max(0, window.scrollY / span))
      const servicesBottom = services?.getBoundingClientRect().bottom ?? window.innerHeight
      const fadeLine = window.innerHeight * 0.9
      const exitFade = servicesBottom >= fadeLine ? 1 : Math.max(0, servicesBottom / fadeLine)
      const heroMask =
        "radial-gradient(ellipse 68% 64% at 50% 50%, #000 46%, rgba(0,0,0,0.55) 68%, transparent 82%)"

      if (!shell || !stage) return
      const stageRect = stage.getBoundingClientRect()
      const seeWork = home?.querySelector('a[href="#work"]')
      const seeRect = seeWork?.getBoundingClientRect()
      const seeBottom = seeRect?.bottom ?? window.innerHeight
      const headlineBottom = home?.querySelector("h1")?.getBoundingClientRect().bottom ?? window.innerHeight
      // Fade only as the stage itself leaves the top, so the orb stays with the hero.
      const stageFade = stageRect.bottom <= 0 ? 0 : stageRect.bottom < 128 ? stageRect.bottom / 128 : 1
      const ctaClear = seeBottom <= 0
      const headlineClear = headlineBottom < 84
      const sideLeft = Math.max((seeRect?.right ?? window.innerWidth * 0.62) + 28, window.innerWidth * 0.58)
      const sideWidth = window.innerWidth - sideLeft
      // After the headline leaves, park the orb to the right of the CTAs so services is not empty.
      const mode = ctaClear ? "full" : headlineClear && sideWidth >= 260 ? "side" : "stage"
      const nextOpacity = Math.min(exitFade, mode === "stage" ? stageFade : 1)
      setOpacity((prev) => (Math.abs(prev - nextOpacity) < 0.02 ? prev : nextOpacity))

      const dockWidth = window.innerWidth * (window.innerWidth >= 1280 ? 0.54 : 0.52)
      const target =
        mode === "full"
          ? { left: window.innerWidth - dockWidth, top: 0, width: dockWidth, height: window.innerHeight }
          : mode === "side"
            ? { left: sideLeft, top: 72, width: sideWidth, height: window.innerHeight - 72 }
            : { left: stageRect.left, top: stageRect.top, width: stageRect.width, height: stageRect.height }

      const current = shown.current
      const snap = !current.primed || mode === "stage" || current.mode === "stage"
      const ease = snap ? 1 : 0.16
      current.left += (target.left - current.left) * ease
      current.top += (target.top - current.top) * ease
      current.width += (target.width - current.width) * ease
      current.height += (target.height - current.height) * ease
      current.primed = true
      current.mode = mode
      shell.style.left = `${current.left}px`
      shell.style.top = `${current.top}px`
      shell.style.width = `${current.width}px`
      shell.style.height = `${current.height}px`

      const dockMask =
        "radial-gradient(ellipse 64% 70% at 64% 48%, #000 26%, rgba(0,0,0,0.5) 56%, transparent 80%), linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.2) 8%, #000 24%, #000 100%), linear-gradient(180deg, transparent 0%, #000 10%, #000 92%, transparent 100%)"
      const mask = mode === "stage" ? heroMask : dockMask
      shell.style.maskImage = mask
      shell.style.webkitMaskImage = mask
      shell.style.maskComposite = mode === "stage" ? "add" : "intersect"
      shell.style.webkitMaskComposite = mode === "stage" ? "source-over" : "source-in"
      const nextDocked = mode !== "stage"
      setDocked((prev) => (prev === nextDocked ? prev : nextDocked))

      const settled =
        Math.abs(target.left - current.left) < 0.6 &&
        Math.abs(target.top - current.top) < 0.6 &&
        Math.abs(target.width - current.width) < 0.6 &&
        Math.abs(target.height - current.height) < 0.6
      if (!settled) frame = requestAnimationFrame(update)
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
      style={{ opacity: ready ? opacity : 0, transition: "opacity 340ms cubic-bezier(0.22, 1, 0.36, 1)" }}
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
      <div
        className="absolute inset-y-0 left-0 z-[1] w-[46%] transition-opacity duration-500"
        style={{
          opacity: docked ? 1 : 0,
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
      <NeuralSceneFallback dense align="center" />
    </div>
  )
}
