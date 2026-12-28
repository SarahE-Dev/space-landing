import type { ReactNode } from "react"
import SiteNav from "./site-nav"
import SiteFooter from "./site-footer"
import ScrollShell from "./scroll-shell"

export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative h-[100svh] overflow-hidden bg-[#05010d] text-slate-100">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteNav />
      <ScrollShell>
        <main id="main">{children}</main>
        <SiteFooter />
      </ScrollShell>
    </div>
  )
}
