"use client"

import { motion } from "framer-motion"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow?: string
  title: string
  description?: string
  align?: "left" | "center"
}) {
  const reducedMotion = usePrefersReducedMotion()
  const alignClass = align === "center" ? "mx-auto text-center" : "text-left"

  return (
    <motion.div
      className={`mb-12 max-w-2xl md:mb-14 ${alignClass}`}
      initial={reducedMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
    >
      {eyebrow && (
        <p className="mb-3 font-display text-[11px] font-medium uppercase tracking-[0.22em] text-cyan-300">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-3xl font-semibold tracking-[-0.035em] text-white sm:text-4xl md:text-[2.75rem] md:leading-[1.12]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  )
}
