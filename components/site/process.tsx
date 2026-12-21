"use client"

import { motion } from "framer-motion"
import { processSteps } from "@/lib/content"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"
import SectionHeading from "./section-heading"
import ProcessMark from "./process-mark"

export default function Process() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <section id="process" className="relative z-10 bg-[#05010d] section-pad px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="How I work"
          title="A clear path from idea to launch"
          description="Four steps, from the first call to a clean handoff."
        />

        <ol className="relative grid gap-5 lg:grid-cols-4">
          <motion.div
            aria-hidden
            className="pointer-events-none absolute left-0 right-0 top-7 hidden h-px origin-left overflow-visible bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-violet-400 lg:block"
            initial={reducedMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            {!reducedMotion && (
              <span className="timeline-pulse absolute top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-cyan-200 shadow-[0_0_16px_rgba(34,211,238,0.9)]" />
            )}
          </motion.div>
          {processSteps.map((step, index) => (
            <motion.li
              key={step.step}
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="surface relative p-5"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] border border-cyan-400/30 bg-cyan-400/10 font-display text-sm text-cyan-200">
                {step.step}
              </span>
              <ProcessMark step={step.step} />
              <h3 className="mt-4 font-display text-lg text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{step.description}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
