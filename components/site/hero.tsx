"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { siteConfig } from "@/lib/content"
import { useMediaQuery } from "@/hooks/use-media-query"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"
import { ExperienceFallback } from "./site-experience"
import { onSiteScroll } from "@/lib/site-scroll"

const easeOut = [0.22, 1, 0.36, 1] as const

export default function Hero() {
  const isMobile = useMediaQuery("(max-width: 767px)")
  const reducedMotion = usePrefersReducedMotion()
  const showFallback = isMobile || reducedMotion
  const copyRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const copy = copyRef.current
    if (!copy) return
    let frame = 0
    const update = () => {
      frame = 0
      const navBottom = 64
      const top = copy.getBoundingClientRect().top
      // Hide the headline and CTAs before they slide under the sticky nav.
      const fadeStart = navBottom + 72
      const fadeEnd = navBottom + 10
      const opacity = top >= fadeStart ? 1 : top <= fadeEnd ? 0 : (top - fadeEnd) / (fadeStart - fadeEnd)
      copy.style.opacity = opacity.toFixed(3)
      copy.style.pointerEvents = opacity < 0.05 ? "none" : "auto"
    }
    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(update)
    }
    update()
    const stop = onSiteScroll(onScroll)
    return () => {
      stop()
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section id="home" className="relative isolate min-h-[calc(100svh-4rem)] overflow-hidden pb-10">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 54% 46% at 50% 38%, rgba(125,211,232,0.18), transparent 68%), radial-gradient(ellipse 40% 34% at 50% 34%, rgba(212,132,181,0.12), transparent 64%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-soft-light"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")",
        }}
      />

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-4rem)] w-full max-w-5xl flex-col items-center justify-center px-4 pb-8 pt-2 text-center sm:px-6 [@media(max-height:700px)]:justify-start [@media(max-height:700px)]:pb-4 [@media(max-height:700px)]:pt-2">
        <div className="flex w-full flex-col items-center">
          <div
            id="hero-stage"
            className="relative -mb-10 h-[min(42svh,400px)] w-[min(88vw,560px)] shrink-0 sm:-mb-12 max-md:-mb-16 max-md:h-[min(36svh,300px)] [@media(max-height:700px)]:-mb-4 [@media(max-height:700px)]:h-[min(28svh,188px)] [@media(max-height:700px)]:w-[min(64vw,320px)]"
          >
            {showFallback && (
              <div className="pointer-events-none absolute inset-0">
                <ExperienceFallback />
              </div>
            )}
          </div>

          <div ref={copyRef} className="relative z-10 flex w-full flex-col items-center">
            <motion.h1
              className="max-w-3xl text-balance font-display text-[1.85rem] font-semibold leading-[1.08] tracking-[-0.04em] text-white sm:text-[2.4rem] md:text-[2.7rem] lg:text-[3rem] [@media(max-height:700px)]:text-[1.65rem] [@media(max-height:700px)]:leading-[1.06] md:[@media(max-height:700px)]:text-[1.9rem]"
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.06, ease: easeOut }}
            >
              {siteConfig.tagline}
            </motion.h1>

            <motion.p
              className="mt-3 max-w-xl text-base leading-snug text-slate-300 sm:text-lg [@media(max-height:700px)]:mt-2 [@media(max-height:700px)]:text-[0.95rem]"
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: easeOut }}
            >
              {siteConfig.heroSupport}
            </motion.p>

            <motion.div
              className="mt-5 flex w-full max-w-md flex-col items-stretch justify-center gap-3 sm:mt-6 sm:w-auto sm:max-w-none sm:flex-row sm:items-center [@media(max-height:700px)]:mt-3"
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.26, ease: easeOut }}
            >
              <Link href="/contact" className="btn-primary h-12 sm:min-w-36">
                Book a call
              </Link>
            <Link
              href="#work"
              className="btn-secondary h-12 sm:min-w-36"
              onClick={(event) => {
                event.preventDefault()
                document.getElementById("work")?.scrollIntoView({ behavior: "smooth", block: "start" })
              }}
            >
              See work
            </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
