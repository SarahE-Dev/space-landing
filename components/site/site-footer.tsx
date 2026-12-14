import Link from "next/link"
import { Github, Linkedin, Mail } from "lucide-react"
import { siteConfig } from "@/lib/content"

const footerLinks = [
  { name: "Services", href: "/#services" },
  { name: "Work", href: "/#work" },
  { name: "Pricing", href: "/#pricing" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/#contact" },
  { name: "Resume", href: siteConfig.resumePath },
]

export default function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#05010d]">
      <div className="site-container py-12 sm:py-14">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_auto]">
          <div>
            <p className="font-display text-xl text-white">{siteConfig.name}</p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-400">
              Freelance websites, web apps &amp; AI solutions — based in {siteConfig.location}.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-3 text-sm">
            {footerLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-slate-400 transition hover:text-cyan-200"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <a
              href={`mailto:${siteConfig.email}`}
              aria-label="Email"
              className="text-slate-400 transition hover:text-cyan-200"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-slate-400 transition hover:text-cyan-200"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-slate-400 transition hover:text-cyan-200"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}
          </p>
          <p className="text-slate-500">Built with Next.js, Three.js, and Framer Motion.</p>
        </div>
      </div>
    </footer>
  )
}
