import Link from "next/link"
import SiteNav from "@/components/site/site-nav"
import SiteFooter from "@/components/site/site-footer"

export default function NotFound() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#05010d] text-slate-100">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <SiteNav />
      <main id="main" className="relative mx-auto flex min-h-[70vh] max-w-6xl flex-col items-start justify-center px-4 pb-20 pt-28 sm:px-6 lg:px-8">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_40%,rgba(34,211,238,0.12),transparent_50%),radial-gradient(ellipse_at_70%_60%,rgba(255,45,149,0.1),transparent_45%)]"
        />
        <p className="relative font-display text-xs font-medium uppercase tracking-[0.2em] text-cyan-300">
          404
        </p>
        <h1 className="relative mt-4 font-display text-4xl font-semibold tracking-[-0.035em] text-white sm:text-5xl md:text-6xl">
          This page drifted offline
        </h1>
        <p className="relative mt-4 max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">
          The route you requested isn’t here. Head back home or jump into projects.
        </p>
        <div className="relative mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="btn-primary">
            Back home
          </Link>
          <Link href="/projects" className="btn-secondary">
            View projects
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
