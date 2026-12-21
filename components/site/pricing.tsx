"use client"

import Link from "next/link"
import { Check } from "lucide-react"
import { carePlan, pricingNote, pricingPackages } from "@/lib/content"
import SectionHeading from "./section-heading"

export default function Pricing() {
  return (
    <section id="pricing" className="relative z-10 bg-[#05010d] section-pad px-4 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(168,85,247,0.07),_transparent_55%)]" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Pricing"
          title="Packages that scale with you"
          description="Clear starting points for websites and AI. Custom scopes are quoted after a free call."
        />

        <div className="grid items-stretch gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {pricingPackages.map((pkg) => (
            <div key={pkg.id} className="h-full min-h-0 self-stretch">
              <article
                className={`group relative flex h-full min-h-full flex-col rounded-[var(--radius)] border p-6 transition duration-300 will-change-transform ${
                  pkg.recommended
                    ? "border-cyan-400/45 bg-gradient-to-b from-cyan-500/[0.08] to-fuchsia-500/[0.05] hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(34,211,238,0.12)]"
                    : "border-white/[0.12] bg-white/[0.02] hover:-translate-y-1 hover:border-cyan-400/25 hover:bg-white/[0.035] hover:shadow-[0_16px_40px_rgba(0,0,0,0.35)]"
                }`}
              >
                <div
                  aria-hidden
                  className={`absolute inset-x-0 top-0 h-px ${
                    pkg.recommended
                      ? "bg-gradient-to-r from-cyan-300 via-fuchsia-400 to-cyan-300"
                      : "bg-gradient-to-r from-transparent via-white/25 to-transparent"
                  }`}
                />
                {/* Reserved badge row: identical height on every card; badge never shifts tops */}
                <div className="mb-3 flex h-7 shrink-0 items-center">
                  {pkg.recommended ? (
                    <span className="rounded-[var(--radius-xs)] bg-gradient-to-r from-cyan-400 to-fuchsia-500 px-3 py-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-950">
                      Most popular
                    </span>
                  ) : null}
                </div>

                <h3 className="font-display text-xl font-semibold tracking-tight text-white">
                  {pkg.name}
                </h3>
                <p className="mt-3 text-xs font-medium uppercase tracking-[0.16em] text-slate-400">
                  {pkg.pricePrefix}
                </p>
                <p className="mt-1 font-display text-3xl font-semibold tracking-tight text-white">
                  {pkg.price}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {pkg.description}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex gap-2.5 text-sm text-slate-300">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300"
                        aria-hidden
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {"addOn" in pkg && pkg.addOn && (
                  <div className="mt-5 rounded-[var(--radius-sm)] border border-dashed border-fuchsia-400/30 bg-fuchsia-500/[0.04] p-3 text-sm">
                    <p className="font-medium text-fuchsia-200">
                      Optional: {pkg.addOn.name}{" "}
                      <span className="text-fuchsia-300">{pkg.addOn.price}</span>
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      {pkg.addOn.detail}
                    </p>
                  </div>
                )}

                <div className="mt-auto flex pt-6">
                  <Link
                    href="#contact"
                    className={`w-full ${pkg.recommended ? "btn-primary" : "btn-secondary"}`}
                  >
                    Book a call
                  </Link>
                </div>
              </article>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-5 rounded-[var(--radius)] border border-white/[0.12] bg-white/[0.02] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-lg font-semibold tracking-tight text-white">
              {carePlan.name}
            </p>
            <p className="mt-1 text-xs font-medium uppercase tracking-[0.16em] text-slate-400">
              {carePlan.pricePrefix}
            </p>
            <p className="mt-1 font-display text-2xl font-semibold tracking-tight text-white">
              {carePlan.price}
              <span className="text-base font-normal text-slate-400">
                {carePlan.priceSuffix}
              </span>
            </p>
            <p className="mt-2 max-w-xl text-sm text-slate-300">
              {carePlan.description} {carePlan.features.join(" · ")}.
            </p>
          </div>
          <Link href="#contact" className="btn-secondary shrink-0 px-6">
            Book a call
          </Link>
        </div>

        <p className="mt-8 text-center text-sm leading-relaxed text-slate-400">
          {pricingNote}
        </p>
      </div>
    </section>
  )
}
