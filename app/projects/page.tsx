import type { Metadata } from "next"
import PageShell from "@/components/site/page-shell"
import ProjectGrid from "@/components/site/project-grid"
import { siteConfig } from "@/lib/content"

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected websites, web apps, and AI/ML projects by Sarah Eatherly, including Bloom Housing, BlueZack, Neon Link, and more.",
  alternates: {
    canonical: `${siteConfig.url}/projects`,
  },
}

export default function ProjectsPage() {
  return (
    <PageShell>
      <div className="px-4 pb-20 pt-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="font-display text-xs font-medium uppercase tracking-[0.2em] text-cyan-300">
            Projects
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-[-0.035em] text-white sm:text-5xl">
            All projects
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
            Full archive of shipped work. Featured case studies live on the Work page.
            Some dashboard screenshots use fictional demonstration data; displayed figures are not claims of measured impact.
          </p>

          <div className="mt-12">
            <ProjectGrid />
          </div>
        </div>
      </div>
    </PageShell>
  )
}
