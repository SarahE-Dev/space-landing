"use client"

import { motion } from "framer-motion"
import { processSteps } from "@/lib/content"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"
import SectionHeading from "./section-heading"

export default function Process() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <section id="process" className="relative z-10 bg-[#05010d] section-pad px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="How I work"
          title="A clear path from idea to launch"
          description="Straightforward collaboration for business owners who want momentum without mystery."
        />

        <ol className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <div
            aria-hidden
            className="pointer-events-none absolute left-0 right-0 top-0 hidden h-px bg-gradient-to-r from-cyan-400/40 via-fuchsia-400/35 to-violet-400/30 lg:block"
          />
          {processSteps.map((step, index) => (
            <motion.li
              key={step.step}
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="relative border-t border-white/10 pt-5 lg:border-t-0 lg:pt-6"
            >
              <span className="font-display text-2xl text-fuchsia-400/90">{step.step}</span>
              <h3 className="mt-3 font-display text-lg text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {step.description}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
