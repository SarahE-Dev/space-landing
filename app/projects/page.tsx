import type { Metadata } from "next"
import Link from "next/link"
import SiteNav from "@/components/site/site-nav"
import SiteFooter from "@/components/site/site-footer"
import ProjectGrid from "@/components/site/project-grid"
import { siteConfig } from "@/lib/content"

export const metadata: Metadata = {
  title: `Projects | ${siteConfig.name}`,
  description:
    "Selected websites, web apps, and AI/ML projects by Sarah Eatherly, including Bloom Housing, BlueZack, Neon Link, and more.",
  alternates: {
    canonical: `${siteConfig.url}/projects`,
  },
}

export default function ProjectsPage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#05010d] text-slate-100">
      <SiteNav />
      <main className="px-4 pb-20 pt-28 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="font-display text-xs uppercase tracking-[0.28em] text-cyan-300/80">
            Projects
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold text-white sm:text-5xl">
            All projects
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-300/90 sm:text-lg">
            Full archive of shipped work. Featured case studies live on the{" "}
            <Link href="/#work" className="text-cyan-300 hover:text-cyan-200">
              homepage
            </Link>
            . Some dashboard screenshots use fictional demonstration data; displayed figures are not claims of measured impact.
          </p>

          <div className="mt-12">
            <ProjectGrid />
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
