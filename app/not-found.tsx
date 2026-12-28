import Link from "next/link"
import CosmicBackdrop from "@/components/site/cosmic-backdrop"
import CyberNav from "@/components/site/cyber-nav"
import CyberFooter from "@/components/site/cyber-footer"

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-[#03010a] text-slate-100">
      <CosmicBackdrop />
      <CyberNav />
      <main className="site-container relative z-10 flex flex-1 flex-col items-start justify-center py-32">
        <p className="hud-eyebrow">404</p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
          This sector drifted offline.
        </h1>
        <p className="mt-4 max-w-md text-base text-slate-300">
          Head back home or jump straight into projects.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/" className="btn-primary">
            Back home
          </Link>
          <Link href="/#work" className="btn-secondary">
            View projects
          </Link>
        </div>
      </main>
      <CyberFooter />
    </div>
  )
}
