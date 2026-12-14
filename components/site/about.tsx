"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Download } from "lucide-react"
import { aboutContent, experience, siteConfig } from "@/lib/content"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"
import SectionHeading from "./section-heading"

export default function About() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <section id="about" className="relative z-10 bg-[#05010d] section-pad px-4 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_left,_rgba(34,211,238,0.06),_transparent_45%)]" />
      <div className="relative mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="About"
              title={aboutContent.headline}
            />
            <div className="space-y-4 text-base leading-relaxed text-slate-300">
              {aboutContent.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
            <blockquote className="mt-8 border-l-2 border-fuchsia-400/70 pl-4 text-lg italic tracking-tight text-slate-100">
              “{aboutContent.quote}”
            </blockquote>
            <div className="mt-8">
              <Link
                href={siteConfig.resumePath}
                download
                className="btn-secondary gap-2"
              >
                <Download className="h-4 w-4" />
                Download resume
              </Link>
            </div>
          </div>

          <motion.aside
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6 lg:pt-16"
          >
            {aboutContent.highlights.map((item) => (
              <div key={item.label} className="border-t border-white/[0.12] pt-4">
                <p className="font-display text-sm font-medium uppercase tracking-[0.16em] text-cyan-300">
                  {item.label}
                </p>
                <p className="mt-2 text-sm text-slate-300">{item.detail}</p>
              </div>
            ))}
          </motion.aside>
        </div>

        <div className="mt-16 border-t border-white/[0.12] pt-12">
          <h3 className="font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
            Experience
          </h3>
          <ul className="mt-8 divide-y divide-white/[0.12] border-t border-white/[0.12]">
            {experience.map((item) => (
              <li
                key={`${item.company}-${item.title}`}
                className="grid gap-1 py-4 sm:grid-cols-[9.5rem_1fr] sm:gap-4"
              >
                <p className="text-xs text-fuchsia-300 sm:text-sm">{item.year}</p>
                <div>
                  <p className="text-sm font-medium tracking-tight text-white sm:text-base">
                    {item.title}
                    <span className="text-slate-400"> · {item.company}</span>
                  </p>
                  <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
