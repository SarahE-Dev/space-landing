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
  const showFallback = isMobile || reducedMotion

  return (
    <section id="home" className="relative isolate min-h-[100svh] overflow-hidden pt-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 42% 36% at 50% 32%, rgba(125,211,232,0.16), transparent 64%), radial-gradient(ellipse 34% 28% at 50% 28%, rgba(212,132,181,0.1), transparent 62%)",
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

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-4rem)] w-full max-w-6xl flex-col items-center justify-center px-4 pb-8 pt-4 text-center sm:px-6 lg:px-8 [@media(max-height:700px)]:justify-start [@media(max-height:700px)]:pb-4 [@media(max-height:700px)]:pt-3">
        <div
          id="hero-stage"
          className="relative h-[min(38svh,340px)] w-[min(78vw,520px)] shrink-0 [@media(max-height:700px)]:h-[min(26svh,176px)] [@media(max-height:700px)]:w-[min(62vw,300px)]"
        >
          {showFallback && (
            <div className="pointer-events-none absolute inset-0">
              <ExperienceFallback />
            </div>
          )}
        </div>

        <motion.h1
          className="mt-5 max-w-3xl text-balance font-display text-[1.85rem] font-semibold leading-[1.08] tracking-[-0.04em] text-white sm:mt-6 sm:text-[2.35rem] md:text-[2.6rem] lg:text-[2.85rem] [@media(max-height:700px)]:mt-3 [@media(max-height:700px)]:text-[1.7rem] [@media(max-height:700px)]:leading-[1.06] md:[@media(max-height:700px)]:text-[1.95rem]"
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.06, ease: easeOut }}
        >
          {siteConfig.tagline}
        </motion.h1>

        <motion.p
          className="mt-3 max-w-xl text-base leading-snug text-slate-300 sm:mt-4 sm:text-lg [@media(max-height:700px)]:mt-2 [@media(max-height:700px)]:text-[0.95rem]"
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.16, ease: easeOut }}
        >
          {siteConfig.heroSupport}
        </motion.p>

        <motion.div
          className="mt-6 flex w-full max-w-md flex-col items-stretch justify-center gap-3 sm:mt-7 sm:w-auto sm:max-w-none sm:flex-row sm:items-center [@media(max-height:700px)]:mt-4"
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.26, ease: easeOut }}
        >
          <Link href="#contact" className="btn-primary h-12 sm:min-w-36">
            Book a call
          </Link>
          <Link href="#work" className="btn-secondary h-12 sm:min-w-36">
            See work
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
