"use client"

import { motion } from "framer-motion"
import { Bot, Globe2, LayoutDashboard } from "lucide-react"
import { services } from "@/lib/content"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"
import SectionHeading from "./section-heading"

const icons = {
  websites: Globe2,
  "web-apps": LayoutDashboard,
  ai: Bot,
}

export default function Services() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <section id="services" className="relative px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(34,211,238,0.06),_transparent_55%)]" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Services"
          title="What I build for businesses"
          description="Clear offers for owners who need a reliable technical partner—not a resume dump."
        />

        <div className="grid gap-8 md:grid-cols-3">
          {services.map((service, index) => {
            const Icon = icons[service.id as keyof typeof icons] ?? Globe2
            return (
              <motion.div
                key={service.id}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="relative border-t border-cyan-400/30 pt-6"
              >
                <Icon className="mb-4 h-6 w-6 text-fuchsia-300" aria-hidden />
                <h3 className="font-display text-xl text-white">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300/90 sm:text-base">
                  {service.description}
                </p>
                <ul className="mt-5 space-y-2">
                  {service.outcomes.map((item) => (
                    <li key={item} className="text-sm text-cyan-100/70">
                      <span className="mr-2 text-fuchsia-400">/</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
