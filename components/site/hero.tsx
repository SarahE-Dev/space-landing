"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { siteConfig } from "@/lib/content"
import { useMediaQuery } from "@/hooks/use-media-query"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"
import { ExperienceFallback } from "./site-experience"

const easeOut = [0.22, 1, 0.36, 1] as const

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
      {/*
        Atmosphere: left text column stays opaque; right stays transparent so
        the fixed right-panel WebGL (z-0) shows through without a hard seam.
      */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: isMobile
            ? "radial-gradient(ellipse 70% 50% at 85% 78%, rgba(125,211,232,0.14), transparent 55%), radial-gradient(ellipse 80% 55% at 90% 100%, rgba(88,28,135,0.28), transparent 50%), linear-gradient(180deg, #05010d 0%, #0a0618 50%, #070312 100%)"
            : "radial-gradient(ellipse 55% 50% at 12% 24%, rgba(125,211,232,0.1), transparent 55%), radial-gradient(ellipse 40% 45% at 78% 48%, rgba(212,132,181,0.05), transparent 60%), linear-gradient(90deg, #05010d 0%, rgba(5,1,13,0.98) 28%, rgba(5,1,13,0.88) 42%, rgba(5,1,13,0.55) 52%, rgba(5,1,13,0.18) 62%, transparent 74%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.08] mix-blend-soft-light md:right-[48%]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Mobile/reduced-motion art: bottom-right only, clear of copy + CTAs */}
      {showFallback && (
        <div
          className={`pointer-events-none absolute z-0 ${
            isMobile
              ? "bottom-[-10%] right-[-24%] h-[34%] w-[68%] opacity-55"
              : "inset-y-0 right-0 left-[42%] opacity-90"
          }`}
        >
          <ExperienceFallback />
        </div>
      )}

      {isMobile && (
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 z-[1] h-[78%] bg-gradient-to-b from-[#05010d] via-[#05010d]/94 to-transparent"
        />
      )}

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-5rem)] max-w-6xl flex-col justify-center px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        <div className="max-w-xl lg:max-w-[50%]">
          <motion.p
            className="font-display text-[2.5rem] font-semibold leading-[1.02] tracking-[-0.04em] text-white sm:text-5xl md:text-6xl lg:text-7xl"
            initial={reducedMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: easeOut }}
          >
            <span className="bg-gradient-to-r from-cyan-200 via-white to-fuchsia-200 bg-clip-text text-transparent">
              {siteConfig.name}
            </span>
          </motion.p>

          <motion.h1
            className="mt-5 max-w-xl text-balance text-xl font-medium leading-snug tracking-tight text-slate-50 sm:text-2xl md:text-3xl"
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: easeOut }}
          >
            {siteConfig.tagline}
          </motion.h1>

          <motion.p
            className="mt-4 max-w-lg text-pretty text-base leading-relaxed text-slate-300 sm:text-lg"
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: easeOut }}
          >
            {siteConfig.supporting}
          </motion.p>
          <motion.p
            className="mt-3 text-sm font-medium uppercase tracking-[0.18em] text-cyan-300"
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.3 }}
          >
            Based in {siteConfig.location}
          </motion.p>

          <motion.div
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.36, ease: easeOut }}
          >
            <Link href="#contact" className="btn-primary h-12">
              Book a call
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
