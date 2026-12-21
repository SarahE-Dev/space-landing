import SiteNav from "@/components/site/site-nav"
import SiteExperience from "@/components/site/site-experience"
import AmbientGrid from "@/components/site/ambient-grid"
import Hero from "@/components/site/hero"
import Services from "@/components/site/services"
import CaseStudies from "@/components/site/case-studies"
import Pricing from "@/components/site/pricing"
import Process from "@/components/site/process"
import About from "@/components/site/about"
import ContactSection from "@/components/site/contact-section"
import SiteFooter from "@/components/site/site-footer"
import SectionRule from "@/components/site/section-rule"

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#05010d] text-slate-100">
      <AmbientGrid />
      <SiteExperience />
      <div className="relative z-10 isolate">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteNav />
        <main id="main">
          <Hero />
          <SectionRule />
          <Services />
          <SectionRule />
          <CaseStudies />
          <SectionRule />
          <Pricing />
          <SectionRule />
          <Process />
          <SectionRule />
          <About />
          <SectionRule />
          <ContactSection />
        </main>
        <SiteFooter />
      </div>
    </div>
  )
}
