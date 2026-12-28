"use client"

import { useEffect, useRef } from "react"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"

type Star = {
  x: number
  y: number
  z: number
  r: number
  alpha: number
  twinkleSpeed: number
  phase: number
  color: string
  vx: number
  vy: number
}

type Meteor = {
  x: number
  y: number
  vx: number
  vy: number
  length: number
  life: number
  maxLife: number
  color: string
}

const STAR_COLORS = ["#ffffff", "#d8faff", "#00f0ff", "#c084fc", "#ff5db1"]

export default function CosmicBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let width = 0
    let height = 0
    let rafId = 0
    let visible = document.visibilityState === "visible"
    let stars: Star[] = []
    let meteors: Meteor[] = []
    let lastMeteor = 0
    const mouse = { x: -9999, y: -9999 }

    const initStars = () => {
      const count = Math.min(200, Math.max(85, Math.floor((width * height) / 9200)))
      stars = Array.from({ length: count }, () => {
        const z = 0.4 + Math.random() * 1.4
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          z,
          r: (Math.random() < 0.18 ? 1.4 : 0.7) * z,
          alpha: 0.3 + Math.random() * 0.65,
          twinkleSpeed: 0.7 + Math.random() * 1.8,
          phase: Math.random() * Math.PI * 2,
          color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
          vx: (Math.random() - 0.5) * 0.14 * z,
          vy: (-0.06 - Math.random() * 0.16) * z,
        }
      })
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      initStars()
      drawFrame(0)
    }

    const spawnMeteor = () => {
      const fromLeft = Math.random() > 0.35
      const startX = fromLeft ? Math.random() * width * 0.6 : width * (0.4 + Math.random() * 0.6)
      const startY = Math.random() * height * 0.45
      const angle = fromLeft ? 0.38 + Math.random() * 0.22 : Math.PI - (0.38 + Math.random() * 0.22)
      const speed = 9 + Math.random() * 6
      meteors.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: 110 + Math.random() * 90,
        life: 0,
        maxLife: 42 + Math.random() * 20,
        color: Math.random() > 0.45 ? "0, 240, 255" : "255, 45, 149",
      })
    }

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height)
      const t = time * 0.001

      // Moving subtle cyberpunk grid pulse lines
      const gridSize = 72
      const offsetY = reducedMotion ? 0 : (t * 14) % gridSize
      ctx.strokeStyle = "rgba(0, 240, 255, 0.032)"
      ctx.lineWidth = 1
      ctx.beginPath()
      for (let x = 0; x < width; x += gridSize) {
        ctx.moveTo(x, 0)
        ctx.lineTo(x, height)
      }
      for (let y = offsetY; y < height; y += gridSize) {
        ctx.moveTo(0, y)
        ctx.lineTo(width, y)
      }
      ctx.stroke()

      // Stars + interactive constellation links near cursor
      const nearMouse: Star[] = []
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i]
        if (!reducedMotion) {
          s.x += s.vx
          s.y += s.vy
          if (s.y < -6) {
            s.y = height + 6
            s.x = Math.random() * width
          }
          if (s.x < -6) s.x = width + 6
          if (s.x > width + 6) s.x = -6
        }

        const dx = s.x - mouse.x
        const dy = s.y - mouse.y
        const distSq = dx * dx + dy * dy
        if (distSq < 180 * 180) {
          nearMouse.push(s)
        }

        const twinkle = reducedMotion ? 0.85 : 0.48 + 0.52 * Math.sin(t * s.twinkleSpeed + s.phase)
        ctx.globalAlpha = Math.min(1, s.alpha * twinkle)
        ctx.fillStyle = s.color
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fill()
      }

      // Draw glowing neural links around pointer
      if (!reducedMotion && nearMouse.length > 0) {
        ctx.lineWidth = 0.85
        for (let i = 0; i < nearMouse.length; i++) {
          const a = nearMouse[i]
          const distM = Math.hypot(a.x - mouse.x, a.y - mouse.y)
          if (distM < 160) {
            ctx.globalAlpha = (1 - distM / 160) * 0.28
            ctx.strokeStyle = "#00f0ff"
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(mouse.x, mouse.y)
            ctx.stroke()
          }
          for (let j = i + 1; j < nearMouse.length; j++) {
            const b = nearMouse[j]
            const d = Math.hypot(a.x - b.x, a.y - b.y)
            if (d < 115) {
              ctx.globalAlpha = (1 - d / 115) * 0.24
              ctx.strokeStyle = j % 2 === 0 ? "#a855f7" : "#ff2d95"
              ctx.beginPath()
              ctx.moveTo(a.x, a.y)
              ctx.lineTo(b.x, b.y)
              ctx.stroke()
            }
          }
        }
      }

      // Shooting neon plasma streaks
      if (!reducedMotion) {
        if (time - lastMeteor > 2800 && meteors.length < 3 && Math.random() < 0.045) {
          spawnMeteor()
          lastMeteor = time
        }

        for (let i = meteors.length - 1; i >= 0; i--) {
          const m = meteors[i]
          m.x += m.vx
          m.y += m.vy
          m.life += 1
          const progress = m.life / m.maxLife
          const alpha = Math.sin(progress * Math.PI) * 0.88
          const mag = Math.hypot(m.vx, m.vy) || 1
          const tx = m.x - (m.vx / mag) * m.length
          const ty = m.y - (m.vy / mag) * m.length

          const grad = ctx.createLinearGradient(m.x, m.y, tx, ty)
          grad.addColorStop(0, `rgba(${m.color}, ${alpha})`)
          grad.addColorStop(1, `rgba(${m.color}, 0)`)

          ctx.globalAlpha = 1
          ctx.strokeStyle = grad
          ctx.lineWidth = 1.8
          ctx.beginPath()
          ctx.moveTo(m.x, m.y)
          ctx.lineTo(tx, ty)
          ctx.stroke()

          // Glowing head spark
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`
          ctx.beginPath()
          ctx.arc(m.x, m.y, 1.8, 0, Math.PI * 2)
          ctx.fill()

          if (m.life >= m.maxLife) {
            meteors.splice(i, 1)
          }
        }
      }

      ctx.globalAlpha = 1
    }

    const loop = (time: number) => {
      if (visible && !reducedMotion) {
        drawFrame(time)
      }
      rafId = requestAnimationFrame(loop)
    }

    const onVisibility = () => {
      visible = document.visibilityState === "visible"
    }

    const onPointerMove = (e: PointerEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      // Also feed cursor spotlight coordinates to hovered .cyber-card
      const target = (e.target as HTMLElement | null)?.closest?.(".cyber-card") as HTMLElement | null
      if (target) {
        const rect = target.getBoundingClientRect()
        target.style.setProperty("--mx", `${e.clientX - rect.left}px`)
        target.style.setProperty("--my", `${e.clientY - rect.top}px`)
      }
    }

    const onPointerLeave = () => {
      mouse.x = -9999
      mouse.y = -9999
    }

    resize()
    window.addEventListener("resize", resize, { passive: true })
    window.addEventListener("pointermove", onPointerMove, { passive: true })
    window.addEventListener("pointerleave", onPointerLeave)
    document.addEventListener("visibilitychange", onVisibility)

    if (!reducedMotion) {
      rafId = requestAnimationFrame(loop)
    }

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener("resize", resize)
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("pointerleave", onPointerLeave)
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [reducedMotion])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Vibrant deep-space cyberpunk nebulae */}
      <div
        className="absolute inset-0"
        style={{
          background: [
            "radial-gradient(ellipse 68% 52% at 15% 14%, rgba(0, 240, 255, 0.16), transparent 60%)",
            "radial-gradient(ellipse 60% 50% at 85% 20%, rgba(255, 45, 149, 0.16), transparent 58%)",
            "radial-gradient(ellipse 65% 58% at 50% 58%, rgba(168, 85, 247, 0.13), transparent 64%)",
            "radial-gradient(ellipse 55% 44% at 82% 88%, rgba(0, 240, 255, 0.11), transparent 60%)",
            "linear-gradient(180deg, #03010a 0%, #060218 46%, #03010a 100%)",
          ].join(", "),
        }}
      />
      {/* Interactive constellation starfield + plasma streaks + drifting grid */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      {/* Subtle CRT / hologram texture */}
      <div className="scanlines absolute inset-0 opacity-35" />
    </div>
  )
}
