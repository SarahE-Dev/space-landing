"use client"

import { motion } from "framer-motion"
import { Bot, Check, Cpu, Globe, Layers3 } from "lucide-react"
import { processSteps, services } from "@/lib/content"

const SERVICE_ICONS: Record<string, typeof Globe> = {
  websites: Globe,
  "web-apps": Layers3,
  ai: Bot,
}

function ServiceAnimatedGraphic({ id }: { id: string }) {
  if (id === "ai") {
    return (
      <div
        aria-hidden
        className="flex h-12 items-end gap-1 rounded-[var(--radius-xs)] border border-cyan-400/20 bg-[#050212]/70 px-3 py-2"
      >
        {[0.55, 0.95, 0.4, 1, 0.65, 0.85, 0.45, 0.9, 0.5, 0.75].map((h, i) => (
          <span
            key={i}
            className="animate-eq w-1 flex-1 rounded-full bg-gradient-to-t from-fuchsia-500 via-violet-400 to-cyan-300"
            style={{
              height: `${Math.round(h * 100)}%`,
              animationDelay: `${i * 0.11}s`,
            }}
          />
        ))}
      </div>
    )
  }

  if (id === "web-apps") {
    return (
      <div
        aria-hidden
        className="relative flex h-12 items-center justify-between overflow-hidden rounded-[var(--radius-xs)] border border-violet-400/20 bg-[#050212]/70 px-4"
      >
        <div className="neon-divider absolute inset-x-4 top-1/2 -translate-y-1/2" />
        {[0, 1, 2, 3].map((node) => (
          <span
            key={node}
            className="relative z-10 flex h-3 w-3 items-center justify-center rounded-full border border-cyan-300 bg-[#050212] shadow-[0_0_10px_#00f0ff]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-fuchsia-400" />
          </span>
        ))}
      </div>
    )
  }

  return (
    <div
      aria-hidden
      className="relative flex h-12 items-center gap-2 overflow-hidden rounded-[var(--radius-xs)] border border-fuchsia-400/20 bg-[#050212]/70 px-3"
    >
      <div className="flex gap-1">
        <span className="h-2 w-2 rounded-full bg-fuchsia-400/80" />
        <span className="h-2 w-2 rounded-full bg-violet-400/80" />
        <span className="h-2 w-2 rounded-full bg-cyan-300/80" />
      </div>
      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
        <div className="h-full w-2/3 animate-pulse rounded-full bg-gradient-to-r from-cyan-400 to-fuchsia-500" />
      </div>
    </div>
  )
}

export default function ServicesSection() {
  return (
    <section id="services" className="section-pad relative z-10">
      <div className="site-container">
        <div className="neon-divider mb-6" />

        <div className="mb-6 flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <p className="hud-eyebrow">
              <Cpu className="h-3.5 w-3.5 text-cyan-300" />
              What I Love Building
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Sites, apps, and AI that{" "}
              <span className="gradient-text">feel like magic.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-slate-300">
            Clear scope, rapid iteration, and thoughtful craft built to last.
          </p>
        </div>

        {/* 3 Animated Service Cards */}
        <div className="grid gap-5 md:grid-cols-3">
          {services.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.id] ?? Cpu
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="cyber-card flex flex-col p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] border border-cyan-400/35 bg-gradient-to-br from-cyan-400/20 to-fuchsia-500/20 text-cyan-200 shadow-[0_0_20px_rgba(0,240,255,0.16)]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs font-semibold text-fuchsia-300">
                    {service.code}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-white">
                  {service.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-300">
                  {service.description}
                </p>

                <div className="mt-4">
                  <ServiceAnimatedGraphic id={service.id} />
                </div>

                <ul className="mt-4 space-y-1.5 border-t border-white/[0.08] pt-3.5">
                  {service.outcomes.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs text-slate-200"
                    >
                      <Check className="h-3.5 w-3.5 shrink-0 text-cyan-300" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            )
          })}
        </div>

        {/* 4-Step Animated Delivery Pipeline */}
        <div className="cyber-card mt-5 p-4 sm:p-5">
          <div className="mb-3.5 flex items-center justify-between">
            <p className="hud-eyebrow">How we ship</p>
            <span className="font-mono text-[11px] text-cyan-300/80">
              01 → 04
            </span>
          </div>

          <div className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <div
                key={step.step}
                className="rounded-[var(--radius-sm)] border border-white/[0.08] bg-white/[0.025] p-4 transition hover:border-cyan-400/35"
              >
                <span className="font-mono text-xs font-semibold text-fuchsia-300">
                  {step.step}
                </span>
                <h4 className="mt-1.5 font-display text-base font-bold text-white">
                  {step.title}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
