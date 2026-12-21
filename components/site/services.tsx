"use client"

import { motion } from "framer-motion"
import { services } from "@/lib/content"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"
import SectionHeading from "./section-heading"
import ServiceDiagram from "./service-diagram"

export default function Services() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <section id="services" className="relative z-10 bg-[#05010d] section-pad px-4 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(34,211,238,0.06),_transparent_55%)]" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Services"
          title="What I build for businesses"
          description="Websites, web apps, and AI systems, shown as the work itself."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service, index) => (
            <motion.article
              key={service.id}
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="surface flex h-full flex-col p-5"
            >
              <ServiceDiagram id={service.id} />
              <p className="font-display text-xs font-medium uppercase tracking-[0.18em] text-cyan-300">
                0{index + 1}
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-white">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {service.description}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {service.outcomes.map((item) => (
                  <li key={item} className="chip">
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
