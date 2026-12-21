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
      className="relative isolate min-h-[100svh] overflow-hidden pt-16"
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
            : "radial-gradient(ellipse 55% 50% at 12% 24%, rgba(125,211,232,0.12), transparent 55%), radial-gradient(ellipse 46% 50% at 80% 48%, rgba(212,132,181,0.1), transparent 62%), linear-gradient(90deg, #05010d 0%, rgba(5,1,13,0.98) 26%, rgba(5,1,13,0.88) 42%, rgba(5,1,13,0.5) 54%, rgba(5,1,13,0.12) 66%, transparent 78%)",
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

      {/* Desktop reduced-motion art stays in the right panel, clear of the copy. */}
      {showFallback && !isMobile && (
        <div className="pointer-events-none absolute inset-y-0 right-0 left-[44%] z-0 opacity-95">
          <ExperienceFallback />
        </div>
      )}

      {isMobile && (
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 z-[1] h-[78%] bg-gradient-to-b from-[#05010d] via-[#05010d]/96 to-transparent"
        />
      )}

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col justify-center px-4 pb-6 pt-5 sm:px-6 sm:pb-8 sm:pt-6 lg:px-8 [@media(max-height:700px)]:justify-start [@media(max-height:700px)]:pt-4">
        <div className="max-w-xl lg:max-w-[48%]">
          <motion.h1
            className="max-w-xl text-balance font-display text-[1.85rem] font-semibold leading-[1.05] tracking-[-0.04em] text-white sm:text-[2.45rem] md:text-[2.7rem] lg:text-[3.05rem] [@media(max-height:700px)]:text-[2.05rem] [@media(max-height:700px)]:leading-[1.04] md:[@media(max-height:700px)]:text-[2.2rem]"
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: easeOut }}
          >
            {siteConfig.tagline}
          </motion.h1>

          <motion.p
            className="mt-3 max-w-lg text-pretty text-base leading-snug text-slate-300 sm:mt-4 sm:text-lg sm:leading-relaxed [@media(max-height:700px)]:mt-2.5 [@media(max-height:700px)]:text-[0.95rem] [@media(max-height:700px)]:leading-snug"
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: easeOut }}
          >
            {siteConfig.supporting}
          </motion.p>
          <motion.p
            className="mt-2.5 text-sm leading-snug text-slate-400 [@media(max-height:700px)]:mt-2"
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.28 }}
          >
            Based in {siteConfig.location}. Selected work with Fair Chance Futures, Banyan Labs, and We’ve Got Trailers.
          </motion.p>

          <motion.div
            className="mt-5 flex flex-col gap-3 sm:mt-5 sm:flex-row sm:items-center [@media(max-height:700px)]:mt-4"
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34, ease: easeOut }}
          >
            <Link href="#contact" className="btn-primary h-12">
              Book a call
            </Link>
            <Link href="#work" className="btn-secondary h-12">
              See work
            </Link>
          </motion.div>
        </div>
        {showFallback && isMobile && (
          <div className="pointer-events-none relative mt-5 h-36 w-full overflow-hidden">
            <ExperienceFallback />
          </div>
        )}
      </div>
    </section>
  )
}
