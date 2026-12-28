import { ArrowUp, Sparkles } from "lucide-react"
import { navItems, siteConfig } from "@/lib/content"

export default function CyberFooter() {
  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-[#03010a]/90 py-9 backdrop-blur-md">
      <div className="site-container flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <p className="inline-flex items-center gap-2 font-display text-base font-bold text-white">
            <Sparkles className="h-4 w-4 text-fuchsia-400" />
            {siteConfig.name}
          </p>
          <p className="mt-1 font-mono text-[11px] text-slate-400">
            Handcrafted with curiosity, AI & Three.js · © {new Date().getFullYear()}
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-5 text-xs text-slate-300">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition hover:text-cyan-300"
            >
              {item.name}
            </a>
          ))}
        </nav>

        <a
          href="#top"
          className="btn-ghost text-xs"
          aria-label="Back to top"
        >
          Back to top
          <ArrowUp className="h-3.5 w-3.5 text-cyan-300" />
        </a>
      </div>
    </footer>
  )
}
