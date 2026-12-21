import type { ReactNode } from "react"
import SiteNav from "./site-nav"
import SiteFooter from "./site-footer"

export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#05010d] text-slate-100">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteNav />
      <main id="main" className="pt-16">
        {children}
      </main>
      <SiteFooter />
    </div>
  )
}
