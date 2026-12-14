"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { AnimatePresence, motion } from "framer-motion"
import { Github, Linkedin, Menu, X } from "lucide-react"
import { navItems, siteConfig } from "@/lib/content"

export default function SiteNav() {
  const pathname = usePathname()
  const isHome = pathname === "/"
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const resolveHref = (href: string) => {
    if (href.startsWith("#")) return isHome ? href : `/${href}`
    return href
  }

  const handleNav = (href: string) => {
    setOpen(false)
    if (href.startsWith("#") && isHome) {
      const el = document.querySelector(href)
      el?.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[rgba(5,1,13,0.82)] backdrop-blur-xl border-b border-white/10" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="font-display text-lg tracking-wide text-white sm:text-xl"
          onClick={() => setOpen(false)}
        >
          <span className="bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-violet-300 bg-clip-text text-transparent">
            {siteConfig.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={resolveHref(item.href)}
              onClick={() => handleNav(item.href)}
              className="text-sm text-slate-300 transition hover:text-cyan-300"
            >
              {item.name}
            </Link>
          ))}
          <Link
            href={isHome ? "#contact" : "/#contact"}
            className="rounded-md bg-gradient-to-r from-cyan-400 to-fuchsia-500 px-4 py-2 text-sm font-semibold text-slate-950 shadow-[0_0_24px_rgba(34,211,238,0.25)] transition hover:opacity-90"
          >
            Book a call
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 text-white md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="border-b border-white/10 bg-[rgba(5,1,13,0.96)] px-4 py-4 md:hidden"
          >
            <div className="flex flex-col gap-3">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={resolveHref(item.href)}
                  onClick={() => handleNav(item.href)}
                  className="rounded-md px-2 py-2 text-base text-slate-200 hover:bg-white/5 hover:text-cyan-300"
                >
                  {item.name}
                </Link>
              ))}
              <Link
                href={isHome ? "#contact" : "/#contact"}
                onClick={() => setOpen(false)}
                className="mt-1 rounded-md bg-gradient-to-r from-cyan-400 to-fuchsia-500 px-4 py-3 text-center text-sm font-semibold text-slate-950"
              >
                Book a call
              </Link>
              <div className="mt-2 flex gap-3 px-2">
                <a href={siteConfig.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                  <Github className="h-5 w-5 text-slate-300" />
                </a>
                <a href={siteConfig.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <Linkedin className="h-5 w-5 text-slate-300" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
