"use client"

import { useEffect, useState } from "react"
import { motion, useScroll, useSpring } from "framer-motion"
import { ArrowUpRight, FileText, Menu, X } from "lucide-react"
import { navItems, siteConfig } from "@/lib/content"

export default function CyberNav() {
  const [activeId, setActiveId] = useState<string>("")
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 150, damping: 28 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })

    const sectionIds = ["top", ...navItems.map((item) => item.href.replace("#", ""))]
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id === "top" ? "" : entry.target.id)
          }
        }
      },
      { rootMargin: "-30% 0px -55% 0px" }
    )

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => {
      window.removeEventListener("scroll", onScroll)
      observer.disconnect()
    }
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-cyan-400/20 bg-[#04010e]/95 backdrop-blur-xl shadow-[0_10px_36px_rgba(0,0,0,0.65)]"
          : "bg-[#04010e]/55 backdrop-blur-md"
      }`}
    >
      {/* Top orbital progress beam */}
      <motion.div
        aria-hidden
        style={{ scaleX }}
        className="h-[2px] origin-left bg-gradient-to-r from-cyan-400 via-violet-400 to-fuchsia-500 shadow-[0_0_12px_#00f0ff]"
      />

      <div className="site-container flex h-16 items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: "smooth" })
          }}
          className="group inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyan-300 shadow-[0_0_12px_#00f0ff]" />
          </span>
          <span className="font-display text-base font-bold tracking-tight text-white transition group-hover:text-cyan-200">
            {siteConfig.name}
          </span>
          <span className="hidden rounded border border-cyan-400/30 bg-cyan-400/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-cyan-200 sm:inline-block">
            AI Engineer
          </span>
        </a>

        {/* Desktop Links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const id = item.href.replace("#", "")
            const isActive = activeId === id
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative rounded-[var(--radius-xs)] px-3.5 py-2 text-xs font-medium tracking-wide transition ${
                  isActive
                    ? "bg-cyan-400/15 text-cyan-200"
                    : "text-slate-200/90 hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                {item.name}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-line"
                    className="absolute inset-x-3 bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-cyan-400 to-fuchsia-500 shadow-[0_0_8px_#00f0ff]"
                  />
                )}
              </a>
            )
          })}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={siteConfig.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            <FileText className="h-3.5 w-3.5 text-cyan-300" />
            Resume
          </a>
          <a href="#contact" className="btn-primary h-10 px-4 text-xs">
            Book a call
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-xs)] border border-white/15 bg-white/[0.05] text-slate-100 md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {menuOpen && (
        <div className="border-t border-white/10 bg-[#050214]/95 px-4 pb-5 pt-3 backdrop-blur-xl md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-[var(--radius-xs)] px-3 py-2.5 text-sm font-medium text-slate-100 transition hover:bg-cyan-400/15 hover:text-cyan-200"
              >
                {item.name}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-white/10 pt-4">
            <a
              href={siteConfig.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="btn-secondary h-11 w-full"
            >
              <FileText className="h-4 w-4 text-cyan-300" />
              Resume PDF
            </a>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="btn-primary h-11 w-full"
            >
              Book a free call
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
