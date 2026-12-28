import CosmicBackdrop from "@/components/site/cosmic-backdrop"
import CyberNav from "@/components/site/cyber-nav"
import ScrollRail from "@/components/site/scroll-rail"
import CyberHero from "@/components/site/cyber-hero"
import WorkShowcase from "@/components/site/work-showcase"
import ServicesSection from "@/components/site/services-section"
import PricingSection from "@/components/site/pricing-section"
import AboutSection from "@/components/site/about-section"
import ContactHub from "@/components/site/contact-hub"
import CyberFooter from "@/components/site/cyber-footer"

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#03010a] text-slate-100">
      <CosmicBackdrop />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <CyberNav />
      <ScrollRail />
      <main id="main" className="relative z-10">
        <CyberHero />
        <WorkShowcase />
        <ServicesSection />
        <PricingSection />
        <AboutSection />
        <ContactHub />
      </main>
      <CyberFooter />
    </div>
  )
}
