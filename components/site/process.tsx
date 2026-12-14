"use client"

import { motion } from "framer-motion"
import { processSteps } from "@/lib/content"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"
import SectionHeading from "./section-heading"

export default function Process() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <section id="process" className="relative z-10 bg-[#05010d] px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="How I work"
          title="A clear path from idea to launch"
          description="Straightforward collaboration for business owners who want momentum without mystery."
        />

        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <motion.li
              key={step.step}
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="relative"
            >
              <span className="font-display text-3xl text-fuchsia-400/80">{step.step}</span>
              <h3 className="mt-3 font-display text-lg text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300/90">
                {step.description}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
