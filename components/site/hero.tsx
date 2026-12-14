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
      {/* Full-bleed atmospheric wash — no hard right edge; soft radial fades only */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 18% 22%, rgba(34,211,238,0.11), transparent 58%), radial-gradient(ellipse 55% 50% at 72% 48%, rgba(255,45,149,0.1), transparent 60%), radial-gradient(ellipse 80% 70% at 40% 100%, rgba(88,28,135,0.28), transparent 55%), linear-gradient(180deg, #05010d 0%, #0a0618 50%, #070312 100%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.12] mix-blend-soft-light"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")",
        }}
      />
      {/* Soft readability veil behind copy — long fade into the 3D, no hard cutoff */}
      {!isMobile && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background:
              "linear-gradient(90deg, rgba(5,1,13,0.82) 0%, rgba(5,1,13,0.55) 36%, rgba(5,1,13,0.18) 58%, transparent 76%)",
          }}
        />
      )}

      {showFallback && (
        <div
          className={`pointer-events-none absolute inset-y-0 right-0 z-0 ${
            isMobile ? "left-0 opacity-55" : "left-[28%] opacity-95"
          }`}
        >
          <ExperienceFallback />
        </div>
      )}

      {isMobile && (
        <div
          aria-hidden
          className="absolute inset-0 z-[1] bg-gradient-to-b from-[#05010d]/55 via-[#05010d]/72 to-[#05010d]/92"
        />
      )}

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-5rem)] max-w-6xl flex-col justify-center px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        <div className="max-w-xl lg:max-w-2xl">
          <motion.p
            className="font-display text-[2.5rem] font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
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
            className="mt-4 max-w-lg text-pretty text-base leading-relaxed text-slate-300 sm:text-lg"
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {siteConfig.supporting}
          </motion.p>
          <motion.p
            className="mt-3 text-sm uppercase tracking-[0.22em] text-cyan-300/80"
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.28 }}
          >
            Based in {siteConfig.location}
          </motion.p>

          <motion.div
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28 }}
          >
            <Link
              href="#contact"
              className="btn-primary h-12 shadow-[0_0_28px_rgba(34,211,238,0.28)]"
            >
              Book a call
            </Link>
            <Link href="#work" className="btn-secondary h-12">
              See featured work
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
