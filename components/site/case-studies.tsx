"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { featuredCaseStudies } from "@/lib/content"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"

function publicResult(result: string) {
  return result.replace(/\s*\[[^\]]+\]/g, "").trim()
}

export default function CaseStudies() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <section id="work" className="relative z-10 bg-[#05010d] px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-display text-3xl font-semibold tracking-[-0.035em] text-white sm:text-4xl">
          Work
        </h2>

        <div className="mt-8 space-y-8">
          {featuredCaseStudies.map((study, index) => (
            <motion.article
              key={study.id}
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.56, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden rounded-[var(--radius)] border border-white/[0.12] bg-white/[0.02]"
            >
                <div className="relative min-h-[200px] bg-slate-950/60 sm:min-h-[280px] lg:min-h-[320px]">
                <Image
                  src={study.image}
                  alt={`${study.title} preview`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 1100px"
                  className="object-cover object-top"
                  loading="lazy"
                  quality={90}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05010d] via-[#05010d]/75 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <p className="font-display text-xs uppercase tracking-[0.18em] text-fuchsia-300">
                    {study.client}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    {study.title}
                  </h3>
                </div>
                <div className="absolute left-4 top-4 rounded-[var(--radius-xs)] border border-white/15 bg-[#05010d]/75 px-2.5 py-1 text-xs text-cyan-100">
                  0{index + 1} / 04
                </div>
              </div>
              {study.highlights.length > 0 && (
                <div className="flex flex-wrap gap-2 p-4">
                  {study.highlights.map((item) => (
                    <span key={item} className="chip">
                      {item}
                    </span>
                  ))}
                </div>
              )}
              <details className="border-t border-white/[0.08] px-4 py-3 text-sm text-slate-300">
                <summary className="cursor-pointer text-cyan-200">Details</summary>
                <p className="mt-3 leading-relaxed">{study.problem}</p>
                {publicResult(study.result) ? (
                  <p className="mt-2 leading-relaxed text-slate-400">{publicResult(study.result)}</p>
                ) : null}
              </details>
            </motion.article>
          ))}
        </div>

        <div className="mt-8">
          <Link href="/projects" className="btn-secondary">
            View all projects
          </Link>
        </div>
      </div>
    </section>
  )
}
