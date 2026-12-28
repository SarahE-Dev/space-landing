"use client"

import { motion } from "framer-motion"
import { ArrowUpRight, Briefcase, FileText, Flame, Sparkles } from "lucide-react"
import {
  aboutContent,
  currentlyExploring,
  experience,
  siteConfig,
  skillGroups,
} from "@/lib/content"

export default function AboutSection() {
  return (
    <section id="about" className="section-pad relative z-10">
      <div className="site-container">
        <div className="neon-divider mb-6" />

        {/* Intro + Personal Voice + Exploring Now */}
        <div className="grid gap-10 lg:grid-cols-[0.98fr_1.02fr] lg:items-start">
          <div>
            <p className="hud-eyebrow">
              <Sparkles className="h-3.5 w-3.5 text-fuchsia-400" />
              The Human Behind The Code
            </p>
            <h2 className="mt-2.5 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              {aboutContent.headline}
            </h2>

            <div className="mt-5 space-y-3 text-base leading-relaxed text-slate-200">
              {aboutContent.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <blockquote className="mt-5 rounded-[var(--radius-sm)] border-l-2 border-fuchsia-400 bg-gradient-to-r from-fuchsia-500/[0.1] to-transparent px-4 py-3.5 text-sm italic text-cyan-100">
              &ldquo;{aboutContent.quote}&rdquo;
            </blockquote>

            {/* Currently Exploring / Obsessed With micro-console */}
            <div className="cyber-card mt-6 p-4 sm:p-5">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300">
                <Flame className="h-3.5 w-3.5 text-fuchsia-400" />
                Currently exploring & nerding out on
              </div>
              <div className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
                {currentlyExploring.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-start gap-2.5 rounded-[var(--radius-xs)] border border-white/[0.08] bg-white/[0.025] px-3 py-2.5"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300 shadow-[0_0_8px_#00f0ff]" />
                    <div>
                      <p className="font-mono text-xs font-semibold text-white">
                        {item.label}
                      </p>
                      <p className="text-[11px] text-slate-400">{item.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={siteConfig.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary h-11 px-5 text-sm"
              >
                <FileText className="h-4 w-4" />
                Resume PDF
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary h-11 px-5 text-sm"
              >
                GitHub
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Tech Stack Matrix */}
          <div className="grid gap-4 sm:grid-cols-2">
            {skillGroups.map((group, idx) => (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="cyber-card p-5"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-fuchsia-300">
                  {group.code}
                </span>
                <h3 className="mt-1 font-display text-base font-bold text-white">
                  {group.title}
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span key={item} className="chip text-[11px]">
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Compact Experience Timeline */}
        <div className="mt-14 border-t border-white/[0.08] pt-10">
          <div className="mb-7">
            <p className="hud-eyebrow">
              <Briefcase className="h-3.5 w-3.5 text-fuchsia-400" />
              Experience
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              Where I&apos;ve built & shipped
            </h3>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {experience.map((item, idx) => (
              <motion.div
                key={`${item.company}-${item.title}`}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="cyber-card flex flex-col p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h4 className="font-display text-base font-bold text-white">
                      {item.title}
                    </h4>
                    <p className="text-xs font-medium text-cyan-200/90">
                      {item.company}
                    </p>
                  </div>
                  <span className="rounded-[var(--radius-xs)] border border-white/[0.12] bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-slate-300">
                    {item.year}
                  </span>
                </div>

                <p className="mt-2.5 flex-1 text-xs leading-relaxed text-slate-300">
                  {item.description}
                </p>

                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {item.technologies.map((tech) => (
                    <span key={tech} className="chip text-[10px]">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
