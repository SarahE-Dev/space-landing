import SiteNav from "@/components/site/site-nav"
import SiteExperience from "@/components/site/site-experience"
import AmbientGrid from "@/components/site/ambient-grid"
import Hero from "@/components/site/hero"
import HomeFeatured from "@/components/site/home-featured"
import SiteFooter from "@/components/site/site-footer"
import LegacyHashRedirect from "@/components/site/legacy-hash-redirect"
import ScrollShell from "@/components/site/scroll-shell"

export default function HomePage() {
  return (
    <div className="relative h-[100svh] overflow-hidden bg-[#05010d] text-slate-100">
      <AmbientGrid />
      <SiteExperience />
      <LegacyHashRedirect />
      <div className="relative z-10 isolate h-full">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteNav />
        <ScrollShell>
          <main id="main">
            <Hero />
            <HomeFeatured />
          </main>
          <SiteFooter />
        </ScrollShell>
      </div>
    </div>
  )
}
