"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Download } from "lucide-react"
import { aboutContent, experience, siteConfig } from "@/lib/content"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"
import SectionHeading from "./section-heading"
import SignalPanel from "./signal-panel"

function firstSentence(text: string) {
  const index = text.indexOf(". ")
  return index === -1 ? text : text.slice(0, index + 1)
}

export default function About() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <section id="about" className="relative z-10 bg-[#05010d] section-pad px-4 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_left,_rgba(34,211,238,0.06),_transparent_45%)]" />
      <div className="relative mx-auto max-w-6xl">
        <div className="grid items-start gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div>
            <SectionHeading eyebrow="About" title={aboutContent.headline} />
            <p className="text-base leading-relaxed text-slate-300">{aboutContent.paragraphs[0]}</p>
            <p className="mt-4 text-base leading-relaxed text-slate-300">{aboutContent.paragraphs[1]}</p>
            <div className="mt-8">
              <Link href={siteConfig.resumePath} download className="btn-secondary gap-2">
                <Download className="h-4 w-4" />
                Download resume
              </Link>
            </div>
          </div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <SignalPanel label="Systems, retrieval, and product" />
            <div className="grid gap-3 sm:grid-cols-2">
              {aboutContent.highlights.map((item) => (
                <div key={item.label} className="surface p-4">
                  <p className="font-display text-xs font-medium uppercase tracking-[0.16em] text-cyan-300">
                    {item.label}
                  </p>
                  <p className="mt-2 text-sm text-slate-300">{item.detail}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="mt-14">
          <h3 className="font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
            Experience
          </h3>
          <ol className="relative mt-6 space-y-3 border-l border-cyan-400/25 pl-5">
            {experience.map((item) => (
              <li key={`${item.company}-${item.title}`} className="relative">
                <span className="absolute -left-[1.54rem] top-2 h-2.5 w-2.5 rounded-full border border-cyan-300/70 bg-[#05010d]" />
                <div className="surface p-4">
                  <p className="text-xs text-fuchsia-300">{item.year}</p>
                  <p className="mt-1 text-sm font-medium tracking-tight text-white sm:text-base">
                    {item.title}
                    <span className="text-slate-400"> · {item.company}</span>
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-400">
                    {firstSentence(item.description)}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
