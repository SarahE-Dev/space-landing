"use client"

import { motion } from "framer-motion"
import { testimonials } from "@/lib/content"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"
import SectionHeading from "./section-heading"

export default function Testimonials() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <section id="testimonials" className="relative z-10 bg-[#05010d] px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Testimonials"
          title="What clients say"
          description="Placeholders until Sarah confirms real quotes—nothing here is invented as fact."
        />

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.figure
              key={`${item.name}-${index}`}
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="border border-dashed border-fuchsia-400/35 bg-fuchsia-500/[0.04] p-5"
            >
              <blockquote className="text-sm leading-relaxed text-slate-200/90">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-5 text-xs uppercase tracking-[0.16em] text-slate-400">
                <span className="block text-cyan-200/80">{item.name}</span>
                <span className="mt-1 block normal-case tracking-normal text-slate-500">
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
