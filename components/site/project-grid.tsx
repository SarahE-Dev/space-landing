"use client"

import Image from "next/image"
import { ExternalLink, Github } from "lucide-react"
import { allProjects } from "@/lib/content"

export default function ProjectGrid() {
  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {allProjects.map((project) => (
        <article
          key={project.id}
          className="group border border-white/10 bg-white/[0.02] transition hover:border-cyan-400/30"
        >
          <div className="relative aspect-[16/10] overflow-hidden border-b border-white/10">
            <Image
              src={project.image}
              alt={`${project.title} preview`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
            />
          </div>
          <div className="p-5">
            <h2 className="font-display text-xl text-white">{project.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300/90">
              {project.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="border border-white/10 px-2 py-0.5 text-[11px] text-slate-400"
                >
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
                  className="inline-flex items-center gap-1.5 text-sm text-cyan-300 hover:text-cyan-200"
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
                  className="inline-flex items-center gap-1.5 text-sm text-fuchsia-300 hover:text-fuchsia-200"
                >
                  <Github className="h-4 w-4" />
                  Code
                </a>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}
