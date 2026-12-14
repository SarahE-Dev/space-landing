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
      className={`mb-10 max-w-2xl ${alignClass}`}
      initial={reducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55 }}
    >
      {eyebrow && (
        <p className="mb-3 font-display text-xs uppercase tracking-[0.28em] text-cyan-300/80">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-slate-300/85 sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  )
}
