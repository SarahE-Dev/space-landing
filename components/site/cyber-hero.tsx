"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react"
import { heroSpecialties, siteConfig, techMarqueeItems } from "@/lib/content"
import OrbitalHeroScene from "./orbital-hero-scene"

export default function CyberHero() {
  const [specialtyIdx, setSpecialtyIdx] = useState(0)

  useEffect(() => {
    const interval = window.setInterval(() => {
      setSpecialtyIdx((i) => (i + 1) % heroSpecialties.length)
    }, 3000)
    return () => window.clearInterval(interval)
  }, [])

  return (
    <section
      id="top"
      className="relative z-10 flex min-h-[100svh] flex-col justify-between pt-16 pb-0"
    >
      <div className="site-container my-auto py-5 sm:py-6">
        <div className="grid items-center gap-6 lg:grid-cols-[1.06fr_0.94fr] lg:gap-6">
          {/* Left human + electric cyberpunk hero */}
          <div className="relative z-10 flex flex-col items-start text-left">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-cyan-400/35 bg-cyan-400/[0.08] px-3.5 py-1.5 backdrop-blur-md"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-200">
                Open for select freelance projects
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06 }}
              className="font-display text-5xl font-bold leading-[1.02] tracking-[-0.04em] text-white sm:text-6xl lg:text-[4.25rem]"
            >
              <span className="gradient-text">{siteConfig.name}</span>
            </motion.h1>

            {/* Animated personal & AI voice ticker */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="mt-4 flex h-9 items-center gap-2.5 overflow-hidden"
            >
              <Sparkles className="h-4 w-4 shrink-0 text-fuchsia-400" />
              <AnimatePresence mode="wait">
                <motion.span
                  key={heroSpecialties[specialtyIdx]}
                  initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -12, filter: "blur(4px)" }}
                  transition={{ duration: 0.35 }}
                  className="font-mono text-sm font-medium tracking-wide text-cyan-200 sm:text-base"
                >
                  {heroSpecialties[specialtyIdx]}
                </motion.span>
              </AnimatePresence>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-3 max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              {siteConfig.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.26 }}
              className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center"
            >
              <a href="#contact" className="btn-primary h-12 px-7 text-sm">
                Let&apos;s build something
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a href="#work" className="btn-secondary h-12 px-7 text-sm">
                See my work
                <ArrowDown className="h-4 w-4" />
              </a>
            </motion.div>
          </div>

          {/* Right interactive 3D Orbital AI Core */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative mx-auto flex h-[min(46svh,360px)] w-full max-w-[440px] items-center justify-center sm:h-[min(52svh,420px)] lg:h-[min(60svh,470px)] lg:max-w-none"
          >
            <OrbitalHeroScene />
          </motion.div>
        </div>
      </div>

      {/* Animated Tech Stack Marquee */}
      <div className="relative mt-2 border-y border-white/[0.08] bg-[#060215]/70 py-3 backdrop-blur-md">
        <div
          className="overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(90deg, transparent 0%, black 10%, black 90%, transparent 100%)",
          }}
        >
          <div className="animate-marquee flex w-max items-center gap-4">
            {[...techMarqueeItems, ...techMarqueeItems].map((tech, i) => (
              <span
                key={`${tech}-${i}`}
                className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-white/[0.03] px-3.5 py-1 font-mono text-xs text-slate-200"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-fuchsia-500" />
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
