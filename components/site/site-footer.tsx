import Link from "next/link"
import { siteConfig } from "@/lib/content"

const footerLinks = [
  { name: "Work", href: "/#work" },
  { name: "Pricing", href: "/#pricing" },
  { name: "Projects", href: "/projects" },
  { name: "Resume", href: siteConfig.resumePath },
]

export default function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-white/[0.12] bg-[#05010d]">
      <div className="site-container py-10 sm:py-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm">
            <p className="font-display text-lg font-semibold tracking-tight text-white">
              {siteConfig.name}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Freelance websites, web apps, and AI solutions, based in {siteConfig.location}.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:items-end">
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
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
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-400">
              <a href={`mailto:${siteConfig.email}`} className="transition hover:text-cyan-200">
                {siteConfig.email}
              </a>
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-cyan-200"
              >
                GitHub
              </a>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-cyan-200"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-white/[0.12] pt-5 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}
          </p>
        </div>
      </div>
    </footer>
  )
}
