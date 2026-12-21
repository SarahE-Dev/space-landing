"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { ExternalLink } from "lucide-react"
import { featuredCaseStudies } from "@/lib/content"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"
import SectionHeading from "./section-heading"
import { CaseStudyRibbon } from "./section-accent"

/** Public results keep the confirmed qualitative outcome. Metric tokens stay in source until confirmed. */
function publicResult(result: string) {
  return result.replace(/\s*\[[^\]]+\]/g, "").trim()
}

export default function CaseStudies() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <section id="work" className="relative z-10 bg-[#05010d] section-pad px-4 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(255,45,149,0.07),_transparent_50%)]" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Featured work"
          title="Case studies in plain language"
          description="Problem, what I built, and the result, focused on the strongest AI and product builds."
        />

        <div className="space-y-14 md:space-y-16">
          {featuredCaseStudies.map((study, index) => (
            <motion.article
              key={study.id}
              initial={reducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
              className={`relative grid items-center gap-8 lg:grid-cols-2 ${
                index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              <CaseStudyRibbon />
              <div className="group/media relative aspect-[16/10] overflow-hidden rounded-[var(--radius)] border border-white/[0.12] bg-slate-950/50 transition duration-300 hover:border-cyan-400/25 hover:shadow-[0_16px_40px_rgba(34,211,238,0.08)]">
                <Image
                  src={study.image}
                  alt={`${study.title} preview`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top transition duration-500 group-hover/media:scale-[1.015]"
                  loading="lazy"
                  quality={90}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05010d]/40 via-transparent to-transparent" />
              </div>

              <div>
                <p className="font-display text-xs font-medium uppercase tracking-[0.2em] text-fuchsia-300">
                  {study.client}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  {study.title}
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  {study.role}
                  {study.period ? ` · ${study.period}` : ""}
                </p>

                <dl className="mt-6 space-y-4 text-sm leading-relaxed sm:text-base">
                  <div>
                    <dt className="font-medium text-cyan-300">Problem</dt>
                    <dd className="mt-1 text-slate-300">{study.problem}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-cyan-300">What I built</dt>
                    <dd className="mt-1 text-slate-300">{study.built}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-cyan-300">Result</dt>
                    <dd className="mt-1 text-slate-300">{publicResult(study.result)}</dd>
                  </div>
                </dl>

                <div className="mt-5 flex flex-wrap gap-2">
                  {study.technologies.map((tech) => (
                    <span key={tech} className="chip">
                      {tech}
                    </span>
                  ))}
                </div>

                {study.liveUrl && (
                  <div className="mt-6">
                    <a
                      href={study.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-cyan-300 hover:text-cyan-200"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Live site
                    </a>
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link href="/projects" className="btn-secondary">
            View all projects
          </Link>
        </div>
      </div>
    </section>
  )
}
