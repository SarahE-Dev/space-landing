"use client"

import { motion } from "framer-motion"
import { ArrowUpRight, Check, ShieldCheck, Zap } from "lucide-react"
import { carePlan, pricingNote, pricingPackages } from "@/lib/content"

export default function PricingSection() {
  const selectPackage = (label: string) => {
    window.dispatchEvent(new CustomEvent("select-package", { detail: label }))
    const contact = document.getElementById("contact")
    if (contact) {
      contact.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  return (
    <section id="pricing" className="section-pad relative z-10">
      <div className="site-container">
        <div className="neon-divider mb-6" />

        <div className="mb-5 flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <p className="hud-eyebrow">
              <Zap className="h-3.5 w-3.5 text-fuchsia-400" />
              Pricing
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Clear packages,{" "}
              <span className="gradient-text">zero guesswork.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-slate-300">
            Pick a starting point and we&apos;ll shape it together on a free call.
          </p>
        </div>

        {/* 4 Core Packages */}
        <div className="grid items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {pricingPackages.map((pkg, idx) => {
            const label = `${pkg.name} (${pkg.price}+)`
            return (
              <motion.article
                key={pkg.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className={`cyber-card flex flex-col p-5 ${
                  pkg.recommended
                    ? "border-cyan-400/60 bg-gradient-to-b from-cyan-500/[0.14] via-[#0c0720]/95 to-fuchsia-500/[0.1] shadow-[0_22px_54px_rgba(0,240,255,0.16)]"
                    : ""
                }`}
              >
                <div className="mb-2 flex h-6 items-center">
                  {pkg.recommended ? (
                    <span className="inline-flex items-center rounded-[var(--radius-xs)] bg-gradient-to-r from-cyan-400 to-fuchsia-500 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-slate-950">
                      Most popular
                    </span>
                  ) : (
                    <span className="font-mono text-[11px] text-slate-400">
                      0{idx + 1}
                    </span>
                  )}
                </div>

                <h3 className="font-display text-lg font-bold text-white">
                  {pkg.name}
                </h3>

                <p className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
                  {pkg.pricePrefix}
                </p>
                <p className="mt-0.5 font-display text-3xl font-bold tracking-tight text-white">
                  {pkg.price}
                </p>

                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  {pkg.description}
                </p>

                <ul className="mt-4 space-y-2">
                  {pkg.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-xs text-slate-200"
                    >
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-300"
                        aria-hidden
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {"addOn" in pkg && pkg.addOn && (
                  <div className="mt-3.5 rounded-[var(--radius-sm)] border border-dashed border-fuchsia-400/45 bg-fuchsia-500/[0.07] p-2.5 text-xs">
                    <p className="font-semibold text-fuchsia-200">
                      Optional: {pkg.addOn.name}{" "}
                      <span className="font-mono text-fuchsia-300">
                        {pkg.addOn.price}
                      </span>
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-300">{pkg.addOn.detail}</p>
                  </div>
                )}

                <div className="mt-auto pt-4">
                  <button
                    type="button"
                    onClick={() => selectPackage(label)}
                    className={`h-10 w-full text-xs ${pkg.recommended ? "btn-primary" : "btn-secondary"}`}
                  >
                    Book a call
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.article>
            )
          })}
        </div>

        {/* Care Plan row */}
        <div className="cyber-card mt-4 flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div className="flex items-start gap-4">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-cyan-400/35 bg-cyan-400/15 text-cyan-200">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div>
              <div className="flex flex-wrap items-baseline gap-3">
                <h3 className="font-display text-xl font-bold text-white">
                  {carePlan.name}
                </h3>
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-cyan-300">
                  {carePlan.pricePrefix}{" "}
                  <strong className="font-display text-xl text-white">
                    {carePlan.price}
                  </strong>
                  <span className="text-slate-400">{carePlan.priceSuffix}</span>
                </span>
              </div>
              <p className="mt-1 text-sm text-slate-300">
                {carePlan.description}{" "}
                <span className="text-slate-100">
                  {carePlan.features.join(" · ")}.
                </span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => selectPackage("Care Plan ($75/mo)")}
            className="btn-secondary shrink-0 px-6"
          >
            Add Care Plan
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-5 text-center font-mono text-xs text-slate-300/90 sm:text-sm">
          {pricingNote}
        </p>
      </div>
    </section>
  )
}
