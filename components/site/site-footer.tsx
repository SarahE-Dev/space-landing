import Link from "next/link"
import { Github, Linkedin } from "lucide-react"
import { siteConfig } from "@/lib/content"

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/10 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-lg text-white">{siteConfig.name}</p>
          <p className="mt-1 text-sm text-slate-400">
            Freelance websites, web apps &amp; AI solutions
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
          <Link href="/projects" className="hover:text-cyan-300">
            Projects
          </Link>
          <Link href="/#contact" className="hover:text-cyan-300">
            Contact
          </Link>
          <a href={siteConfig.resumePath} className="hover:text-cyan-300">
            Resume
          </a>
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="hover:text-cyan-300"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={siteConfig.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="hover:text-cyan-300"
          >
            <Linkedin className="h-4 w-4" />
          </a>
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-6xl text-xs text-slate-500">
        © {new Date().getFullYear()} {siteConfig.name}. Built with Next.js, Three.js, and Framer Motion.
      </p>
    </footer>
  )
}
