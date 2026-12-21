"use client"

import { motion } from "framer-motion"
import { services } from "@/lib/content"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"
import ServiceDiagram from "./service-diagram"

export default function Services() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <section id="services" className="relative z-10 bg-[#05010d] px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="font-display text-[11px] font-medium uppercase tracking-[0.22em] text-cyan-300">
          Services
        </p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.035em] text-white sm:text-4xl">
          What I build
        </h2>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {services.map((item, index) => (
            <motion.article
              key={item.id}
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="surface p-4"
            >
              <ServiceDiagram id={item.id} />
              <p className="mt-4 font-display text-xs uppercase tracking-[0.18em] text-cyan-300">
                0{index + 1}
              </p>
              <h3 className="mt-2 font-display text-2xl text-white">{item.title}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {item.outcomes.map((outcome) => (
                  <li key={outcome} className="chip">
                    {outcome}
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
