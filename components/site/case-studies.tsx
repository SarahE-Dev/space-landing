"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { featuredCaseStudies } from "@/lib/content"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"
import SectionHeading from "./section-heading"

function publicResult(result: string) {
  return result.replace(/\s*\[[^\]]+\]/g, "").trim()
}

export default function CaseStudies() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <section id="work" className="relative z-10 bg-[#05010d] section-pad px-4 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(255,45,149,0.08),_transparent_50%)]" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Featured work"
          title="Case studies in plain language"
          description="Each build is shown with the product screen, then the problem, the work, and the result."
        />

        <div className="space-y-10">
          {featuredCaseStudies.map((study, index) => (
            <motion.article
              key={study.id}
              initial={reducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden rounded-[var(--radius)] border border-white/[0.12] bg-white/[0.02]"
            >
              <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
                <div className="group/media relative min-h-[240px] overflow-hidden bg-slate-950/60 lg:min-h-[340px]">
                  <Image
                    src={study.image}
                    alt={`${study.title} preview`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover object-top transition duration-700 group-hover/media:scale-[1.03]"
                    loading="lazy"
                    quality={90}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05010d]/55 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 rounded-[var(--radius-xs)] border border-white/15 bg-[#05010d]/75 px-2.5 py-1 text-xs text-cyan-100">
                    0{index + 1} / 04
                  </div>
                </div>

                <div className="flex flex-col p-5 sm:p-6">
                  <p className="font-display text-xs font-medium uppercase tracking-[0.2em] text-fuchsia-300">
                    {study.client}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white">
                    {study.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">
                    {study.role}
                    {study.period ? ` · ${study.period}` : ""}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300">{study.problem}</p>
                  <ul className="mt-4 space-y-2">
                    {study.highlights.map((item) => (
                      <li key={item} className="flex gap-2.5 text-sm text-slate-200">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300" aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 border-l-2 border-cyan-400/50 pl-3 text-sm leading-relaxed text-slate-300">
                    {publicResult(study.result)}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {study.technologies.map((tech) => (
                      <span key={tech} className="chip">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link href="/projects" className="btn-secondary">
            View all projects
          </Link>
        </div>
      </div>
    </section>
  )
}
