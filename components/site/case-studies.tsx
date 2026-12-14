"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { ExternalLink, Github } from "lucide-react"
import { featuredCaseStudies } from "@/lib/content"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"
import SectionHeading from "./section-heading"
import { CaseStudyRibbon } from "./section-accent"

export default function CaseStudies() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <section id="work" className="relative z-10 bg-[#05010d] px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(255,45,149,0.07),_transparent_50%)]" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Featured work"
          title="Case studies in plain language"
          description="Problem, what I built, and the result—focused on the strongest AI and product builds."
        />

        <div className="space-y-16 md:space-y-20">
          {featuredCaseStudies.map((study, index) => (
            <motion.article
              key={study.id}
              initial={reducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55 }}
              className={`relative grid items-center gap-8 lg:grid-cols-2 ${
                index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              <CaseStudyRibbon />
              <div className="relative aspect-[16/10] overflow-hidden border border-white/10 bg-slate-950/40">
                <Image
                  src={study.image}
                  alt={`${study.title} preview`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top"
                  loading="lazy"
                  quality={70}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05010d]/70 via-transparent to-transparent" />
              </div>

              <div>
                <p className="font-display text-xs uppercase tracking-[0.24em] text-fuchsia-300/80">
                  {study.client}
                </p>
                <h3 className="mt-2 font-display text-2xl text-white sm:text-3xl">
                  {study.title}
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  {study.role}
                  {study.period ? ` · ${study.period}` : ""}
                </p>

                <dl className="mt-6 space-y-4 text-sm leading-relaxed sm:text-base">
                  <div>
                    <dt className="font-medium text-cyan-300">Problem</dt>
                    <dd className="mt-1 text-slate-300/90">{study.problem}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-cyan-300">What I built</dt>
                    <dd className="mt-1 text-slate-300/90">{study.built}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-cyan-300">Result</dt>
                    <dd className="mt-1 text-slate-300/90">{study.result}</dd>
                  </div>
                </dl>

                <div className="mt-5 flex flex-wrap gap-2">
                  {study.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border border-white/10 px-2.5 py-1 text-xs text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {(study.liveUrl || study.githubUrl) && (
                  <div className="mt-6 flex flex-wrap gap-3">
                    {study.liveUrl && (
                      <a
                        href={study.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium text-cyan-300 hover:text-cyan-200"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Live
                      </a>
                    )}
                    {study.githubUrl && (
                      <a
                        href={study.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium text-fuchsia-300 hover:text-fuchsia-200"
                      >
                        <Github className="h-4 w-4" />
                        Code
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/projects"
            className="inline-flex items-center justify-center border border-white/15 px-5 py-3 text-sm font-medium text-slate-200 transition hover:border-cyan-400/40 hover:text-cyan-200"
          >
            View all projects
          </Link>
        </div>
      </div>
    </section>
  )
}
