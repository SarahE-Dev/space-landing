"use client"

import Image from "next/image"
import { ExternalLink } from "lucide-react"
import { allProjects } from "@/lib/content"

export default function ProjectGrid() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {allProjects.map((project) => (
        <article key={project.id} className="group surface overflow-hidden">
          <div className="relative aspect-[16/10] overflow-hidden border-b border-white/[0.12] bg-slate-950/40">
            <Image
              src={project.image}
              alt={`${project.title} preview`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover object-top"
              quality={90}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05010d]/30 via-transparent to-transparent" />
          </div>
          <div className="p-5 sm:p-6">
            <h2 className="font-display text-xl font-semibold tracking-tight text-white">
              {project.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {project.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span key={tech} className="chip">
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-5 flex gap-4">
              {"liveUrl" in project && project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 hover:text-cyan-200"
                >
                  <ExternalLink className="h-4 w-4" />
                  Live
                </a>
              )}
              {"githubUrl" in project && project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 hover:text-cyan-200"
                >
                  GitHub
                </a>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}
