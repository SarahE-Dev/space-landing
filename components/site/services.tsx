"use client"

import { motion } from "framer-motion"
import { services } from "@/lib/content"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"
import SectionHeading from "./section-heading"

export default function Services() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <section id="services" className="relative z-10 bg-[#05010d] section-pad px-4 sm:px-6 lg:px-8">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-transparent to-[#05010d]"
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(34,211,238,0.05),_transparent_55%)]" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Services"
          title="What I build for businesses"
          description="Clear offers for owners who need a reliable technical partner, not a resume dump."
        />

        <div className="grid gap-8 md:grid-cols-3 md:gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.article
              key={service.id}
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="surface flex h-full flex-col p-6"
            >
              <p className="font-display text-xs font-medium uppercase tracking-[0.18em] text-cyan-300">
                0{index + 1}
              </p>
              <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-white">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                {service.description}
              </p>
              <ul className="mt-6 space-y-2.5">
                {service.outcomes.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm text-slate-300">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan-300" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
