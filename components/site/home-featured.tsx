"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { featuredCaseStudies } from "@/lib/content"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"

const featured = featuredCaseStudies.slice(0, 2)

export default function HomeFeatured() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <section
      id="work"
      className="relative z-10 -mt-20 scroll-mt-16 px-4 pb-16 pt-24 sm:px-6 lg:px-8"
      style={{
        background:
          "linear-gradient(180deg, rgba(5,1,13,0) 0%, #05010d 18%, #05010d 100%)",
      }}
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-semibold tracking-[-0.035em] text-white">
            Work
          </h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/work" className="btn-secondary h-10 px-4">
              Case studies
            </Link>
            <Link href="/projects" className="btn-secondary h-10 px-4">
              All projects
            </Link>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {featured.map((study, index) => (
            <motion.article
              key={study.id}
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden rounded-[var(--radius)] border border-white/[0.12] bg-white/[0.02]"
            >
              <Link href="/work" className="block">
                <div className="relative h-48 bg-slate-950/60 sm:h-56">
                  <Image
                    src={study.image}
                    alt={`${study.title} preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, 560px"
                    className="object-cover object-top"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05010d] via-[#05010d]/55 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <p className="font-display text-xs uppercase tracking-[0.18em] text-fuchsia-300">
                      {study.client}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-semibold tracking-tight text-white">
                      {study.title}
                    </h3>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
