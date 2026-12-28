"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Expand,
  ExternalLink,
  Images,
  Sparkles,
  X,
} from "lucide-react"
import { projects, type PortfolioProject, type ProjectCategory } from "@/lib/content"

const FILTERS: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI & ML" },
  { id: "apps", label: "Apps & Portals" },
  { id: "web", label: "Websites" },
]

export default function WorkShowcase() {
  const featured = projects.filter((p) => p.featured)
  const archive = projects.filter((p) => !p.featured)

  const [filter, setFilter] = useState<"all" | ProjectCategory>("all")
  const [modalProject, setModalProject] = useState<PortfolioProject | null>(null)
  const [screenIndex, setScreenIndex] = useState(0)

  const filteredArchive =
    filter === "all" ? archive : archive.filter((p) => p.category === filter)

  const openModal = (project: PortfolioProject) => {
    setModalProject(project)
    setScreenIndex(0)
  }

  useEffect(() => {
    if (!modalProject) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setModalProject(null)
      } else if (e.key === "ArrowRight" && modalProject.screens.length > 1) {
        setScreenIndex((i) => (i + 1) % modalProject.screens.length)
      } else if (e.key === "ArrowLeft" && modalProject.screens.length > 1) {
        setScreenIndex(
          (i) => (i - 1 + modalProject.screens.length) % modalProject.screens.length
        )
      }
    }
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [modalProject])

  return (
    <section id="work" className="section-pad relative z-10">
      <div className="site-container">
        {/* Section header */}
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="hud-eyebrow">
              <Sparkles className="h-3.5 w-3.5 text-fuchsia-400" />
              Selected Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Things I&apos;ve{" "}
              <span className="gradient-text">brought to life.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-slate-300">
            Real AI systems, apps, and websites built from scratch. Click any card to peek inside.
          </p>
        </div>

        {/* Flagship 4 Projects */}
        <div className="grid gap-5 lg:grid-cols-2">
          {featured.map((project) => {
            const firstScreen = project.screens[0]

            return (
              <article
                key={project.id}
                className="cyber-card group flex flex-col"
              >
                {/* Clean unobstructed screenshot button */}
                <button
                  type="button"
                  onClick={() => openModal(project)}
                  aria-label={`Inspect ${project.title} screenshots`}
                  className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.09] bg-[#060312] text-left"
                >
                  <Image
                    src={firstScreen.src}
                    alt={`${project.title} preview`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-top transition duration-500 group-hover:scale-[1.04]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060312]/70 via-transparent to-transparent" />
                  <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-[var(--radius-xs)] border border-cyan-400/35 bg-[#050212]/85 px-2.5 py-1 font-mono text-[11px] text-cyan-100 backdrop-blur-md transition group-hover:border-cyan-300 group-hover:bg-cyan-400/20">
                    <Expand className="h-3.5 w-3.5" />
                    {project.screens.length > 1
                      ? `${project.screens.length} screens`
                      : "Inspect"}
                  </div>
                </button>

                {/* Compact punchy card body */}
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-fuchsia-300">
                      {project.domain}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400">
                      {project.client}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-bold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    {project.headline}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-2">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="chip">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => openModal(project)}
                      className="inline-flex items-center gap-1 font-mono text-xs text-cyan-300 transition hover:text-cyan-100"
                    >
                      Details
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        {/* Full Project Vault */}
        <div id="projects" className="mt-14 scroll-mt-24">
          <div className="mb-7 flex flex-col justify-between gap-4 border-t border-white/[0.08] pt-10 lg:flex-row lg:items-end">
            <div>
              <p className="hud-eyebrow">
                <Images className="h-3.5 w-3.5 text-cyan-300" />
                Project Archive
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                More shipped work
              </h3>
            </div>

            {/* Single-row filter pills */}
            <div
              className="flex shrink-0 flex-wrap gap-2 lg:flex-nowrap"
              role="tablist"
              aria-label="Filter projects by category"
            >
              {FILTERS.map((item) => {
                const active = filter === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(item.id)}
                    className={`whitespace-nowrap rounded-[var(--radius-xs)] px-3.5 py-2 font-mono text-xs transition ${
                      active
                        ? "border border-cyan-400/70 bg-cyan-400/20 text-cyan-100 shadow-[0_0_18px_rgba(0,240,255,0.22)]"
                        : "border border-white/[0.12] bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredArchive.map((project) => (
              <article key={project.id} className="cyber-card group flex flex-col">
                <button
                  type="button"
                  onClick={() => openModal(project)}
                  aria-label={`View ${project.title} screenshots`}
                  className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] bg-[#060312] text-left"
                >
                  <Image
                    src={project.screens[0].src}
                    alt={`${project.title} screenshot`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-top transition duration-500 group-hover:scale-[1.05]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060312]/70 via-transparent to-transparent" />
                  <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-[var(--radius-xs)] border border-white/15 bg-[#050212]/80 px-2 py-0.5 font-mono text-[10px] text-slate-200 backdrop-blur-md group-hover:border-cyan-400/55 group-hover:text-cyan-200">
                    <Expand className="h-3 w-3" />
                    {project.screens.length > 1 ? `${project.screens.length} screens` : "View"}
                  </span>
                </button>

                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-300/90">
                    {project.domain}
                  </p>
                  <h4 className="mt-1 font-display text-lg font-bold text-white">
                    {project.title}
                  </h4>
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-slate-300">
                    {project.summary}
                  </p>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span key={tech} className="chip text-[10px]">
                        {tech}
                      </span>
                    ))}
                  </div>

                  {(project.liveUrl || project.githubUrl) && (
                    <div className="mt-3.5 flex items-center gap-4 border-t border-white/[0.08] pt-3 text-xs">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-cyan-300 transition hover:text-cyan-100"
                        >
                          Live
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-slate-300 transition hover:text-white"
                        >
                          <Code2 className="h-3.5 w-3.5" />
                          Code
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Lightbox + Details Modal */}
      {modalProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#020008]/90 p-4 backdrop-blur-xl sm:p-6"
          onClick={() => setModalProject(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-[var(--radius)] border border-cyan-400/35 bg-[#080416] shadow-[0_24px_80px_rgba(0,0,0,0.8),0_0_45px_rgba(0,240,255,0.18)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-6">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-300">
                  {modalProject.domain} · {modalProject.client}
                </p>
                <h3 id="lightbox-title" className="mt-1 font-display text-xl font-bold text-white">
                  {modalProject.title}
                </h3>
                <p className="mt-1 text-xs text-slate-300">
                  {modalProject.screens[screenIndex]?.caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalProject(null)}
                aria-label="Close preview"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-xs)] border border-white/15 bg-white/[0.05] text-slate-200 transition hover:border-cyan-400/60 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Image + optional highlights */}
            <div className="flex-1 overflow-auto bg-[#04010c] p-4 sm:p-6">
              <div className="relative mx-auto aspect-[16/10] w-full max-w-4xl overflow-hidden rounded-[var(--radius-sm)] border border-white/10 bg-[#060312]">
                <Image
                  src={modalProject.screens[screenIndex].src}
                  alt={`${modalProject.title} screen ${screenIndex + 1}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 900px"
                  className="object-contain"
                />
              </div>

              {(modalProject.summary || modalProject.details || modalProject.highlights) && (
                <div className="mx-auto mt-5 max-w-4xl rounded-[var(--radius-sm)] border border-white/10 bg-white/[0.025] p-4 text-sm text-slate-300">
                  <p className="text-slate-100">{modalProject.summary}</p>
                  {modalProject.details && (
                    <p className="mt-2 text-xs leading-relaxed text-slate-300">
                      {modalProject.details}
                    </p>
                  )}
                  {modalProject.highlights && modalProject.highlights.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {modalProject.highlights.map((h) => (
                        <span
                          key={h}
                          className="rounded border border-cyan-400/25 bg-cyan-400/10 px-2.5 py-1 font-mono text-[11px] text-cyan-100"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Footer controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-3.5 text-xs sm:px-6">
              <span className="text-slate-400">
                {modalProject.screens[screenIndex]?.provenance ??
                  "Application interface capture"}
              </span>

              <div className="flex items-center gap-3">
                {modalProject.screens.length > 1 && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setScreenIndex(
                          (i) =>
                            (i - 1 + modalProject.screens.length) %
                            modalProject.screens.length
                        )
                      }
                      aria-label="Previous screen"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-xs)] border border-white/15 bg-white/[0.04] text-slate-200 hover:border-cyan-400/60"
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                    <span className="font-mono text-slate-200">
                      {screenIndex + 1} / {modalProject.screens.length}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setScreenIndex((i) => (i + 1) % modalProject.screens.length)
                      }
                      aria-label="Next screen"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-xs)] border border-white/15 bg-white/[0.04] text-slate-200 hover:border-cyan-400/60"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                )}

                {modalProject.liveUrl && (
                  <a
                    href={modalProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-cyan-300 hover:text-cyan-100"
                  >
                    Live site
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                <a
                  href={modalProject.screens[screenIndex].src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-300 hover:text-white"
                >
                  Full image
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
