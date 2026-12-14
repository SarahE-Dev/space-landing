"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { siteConfig } from "@/lib/content"
import { useMediaQuery } from "@/hooks/use-media-query"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"
import { ExperienceFallback } from "./site-experience"

export default function Hero() {
  const isMobile = useMediaQuery("(max-width: 767px)")
  const reducedMotion = usePrefersReducedMotion()
  // Desktop WebGL lives in SiteExperience (scroll-driven). Mobile/reduced-motion get a polished static fallback.
  const showFallback = isMobile || reducedMotion

  return (
    <section
      id="home"
      className="relative isolate min-h-[100svh] overflow-hidden pt-20"
    >
      {/* Base wash — fully opaque on mobile; on desktop the right side stays clear so the fixed WebGL layer shows through */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 md:right-[42%]"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 20% 20%, rgba(34,211,238,0.12), transparent 55%), radial-gradient(ellipse 90% 70% at 40% 100%, rgba(88,28,135,0.35), transparent 55%), linear-gradient(180deg, #05010d 0%, #0a0618 45%, #070312 100%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.14] mix-blend-soft-light md:right-[42%]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")",
        }}
      />
      {/* Soft blend into the 3D plane on desktop */}
      {!isMobile && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-[48%] right-[20%] z-[1] bg-gradient-to-r from-[#05010d] via-[#05010d]/55 to-transparent"
        />
      )}

      {showFallback && (
        <div
          className={`pointer-events-none absolute inset-y-0 right-0 z-0 ${
            isMobile ? "left-0 opacity-45" : "left-[38%] opacity-90"
          }`}
        >
          <ExperienceFallback />
        </div>
      )}

      {isMobile && (
        <div
          aria-hidden
          className="absolute inset-0 z-[1] bg-gradient-to-b from-[#05010d]/75 via-[#05010d]/88 to-[#05010d]"
        />
      )}

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-5rem)] max-w-6xl flex-col justify-center px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        <div className="max-w-xl lg:max-w-2xl">
          <motion.p
            className="font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="bg-gradient-to-r from-cyan-200 via-white to-fuchsia-200 bg-clip-text text-transparent">
              {siteConfig.name}
            </span>
          </motion.p>

          <motion.h1
            className="mt-5 max-w-xl text-balance text-xl font-medium leading-snug text-slate-100 sm:text-2xl md:text-3xl"
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}
          >
            {siteConfig.tagline}
          </motion.h1>

          <motion.p
            className="mt-4 max-w-lg text-pretty text-base leading-relaxed text-slate-300/90 sm:text-lg"
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {siteConfig.supporting}
          </motion.p>
          <motion.p
            className="mt-3 text-sm uppercase tracking-[0.22em] text-cyan-300/70"
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.28 }}
          >
            Based in {siteConfig.location}
          </motion.p>

          <motion.div
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28 }}
          >
            <Link
              href="#contact"
              className="inline-flex h-12 items-center justify-center rounded-md bg-gradient-to-r from-cyan-400 to-fuchsia-500 px-6 text-sm font-semibold text-slate-950 shadow-[0_0_28px_rgba(34,211,238,0.28)] transition hover:opacity-90"
            >
              Book a call
            </Link>
            <Link
              href="#work"
              className="inline-flex h-12 items-center justify-center rounded-md border border-cyan-400/40 bg-white/5 px-6 text-sm font-semibold text-cyan-100 backdrop-blur-sm transition hover:border-cyan-300/70 hover:bg-white/10"
            >
              See featured work
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
