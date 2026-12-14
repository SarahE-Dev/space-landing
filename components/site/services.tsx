"use client"

import { motion } from "framer-motion"
import { services } from "@/lib/content"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"
import SectionHeading from "./section-heading"
import { ServiceAccent } from "./section-accent"

const accentColors = {
  websites: "#22d3ee",
  "web-apps": "#a855f7",
  ai: "#ff2d95",
}

export default function Services() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <section id="services" className="relative z-10 bg-[#05010d] section-pad px-4 sm:px-6 lg:px-8">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-transparent to-[#05010d]"
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(34,211,238,0.06),_transparent_55%)]" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Services"
          title="What I build for businesses"
          description="Clear offers for owners who need a reliable technical partner, not a resume dump."
        />

        <div className="grid gap-10 md:grid-cols-3 md:gap-8 lg:gap-10">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative border-t border-cyan-400/35 pt-7 transition duration-300 hover:border-cyan-300/60"
            >
              <ServiceAccent
                color={accentColors[service.id as keyof typeof accentColors] ?? "#22d3ee"}
                className="mb-5"
              />
              <h3 className="font-display text-xl text-white md:text-[1.35rem]">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                {service.description}
              </p>
              <ul className="mt-6 space-y-2.5">
                {service.outcomes.map((item) => (
                  <li key={item} className="text-sm text-slate-300/90">
                    <span className="mr-2 text-fuchsia-400" aria-hidden>
                      /
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
