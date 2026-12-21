import SiteNav from "@/components/site/site-nav"
import SiteExperience from "@/components/site/site-experience"
import AmbientGrid from "@/components/site/ambient-grid"
import Hero from "@/components/site/hero"
import HomeFeatured from "@/components/site/home-featured"
import SiteFooter from "@/components/site/site-footer"
import LegacyHashRedirect from "@/components/site/legacy-hash-redirect"

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#05010d] text-slate-100">
      <AmbientGrid />
      <SiteExperience />
      <LegacyHashRedirect />
      <div className="relative z-10 isolate">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteNav />
        <main id="main">
          <Hero />
          <HomeFeatured />
        </main>
        <SiteFooter />
      </div>
    </div>
  )
}
