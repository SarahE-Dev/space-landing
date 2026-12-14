"use client"

import { motion } from "framer-motion"
import { testimonials } from "@/lib/content"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"
import SectionHeading from "./section-heading"

export default function Testimonials() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <section
      id="testimonials"
      className="relative z-10 bg-[#05010d] section-pad px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Testimonials"
          title="What clients say"
          description="Placeholders until Sarah confirms real quotes. Nothing here is invented as fact."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.figure
              key={`${item.name}-${index}`}
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="rounded-[var(--radius)] border border-dashed border-fuchsia-400/35 bg-fuchsia-500/[0.04] p-5 sm:p-6"
            >
              <blockquote className="text-sm leading-relaxed text-slate-200 sm:text-[15px]">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-6 border-t border-white/[0.12] pt-4 text-xs font-medium uppercase tracking-[0.14em] text-slate-400">
                <span className="block text-cyan-200">{item.name}</span>
                <span className="mt-1.5 block normal-case tracking-normal text-slate-400">
                  {item.role}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
