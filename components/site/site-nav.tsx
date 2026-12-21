"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { AnimatePresence, motion } from "framer-motion"
import { Menu, X } from "lucide-react"
import { navItems, siteConfig } from "@/lib/content"

export default function SiteNav() {
  const pathname = usePathname()
  const isHome = pathname === "/"
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState("")

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16)
      if (!isHome) {
        setActive(pathname === "/projects" ? "/projects" : "")
        return
      }
      const ids = ["services", "work", "pricing", "about"]
      let current = ""
      for (const id of ids) {
        const el = document.getElementById(id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= 160 && rect.bottom > 160) current = `#${id}`
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [isHome, pathname])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  const resolveHref = (href: string) => {
    if (href.startsWith("#")) return isHome ? href : `/${href}`
    return href
  }

  const handleNav = (href: string) => {
    setOpen(false)
    if (href.startsWith("#") && isHome) {
      const el = document.querySelector(href)
      el?.scrollIntoView({ behavior: "smooth", block: "start" })
      setActive(href)
    }
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/[0.12] bg-[rgba(5,1,13,0.92)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="shrink-0 font-display text-lg font-semibold tracking-tight text-white sm:text-xl"
          onClick={() => setOpen(false)}
        >
          <span className="bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-violet-300 bg-clip-text text-transparent">
            {siteConfig.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={resolveHref(item.href)}
              onClick={() => handleNav(item.href)}
              aria-current={active === item.href ? "page" : undefined}
              className={`rounded-[var(--radius-sm)] px-3 py-2 text-[13px] font-medium tracking-tight transition hover:bg-white/[0.04] hover:text-cyan-200 focus-visible:text-cyan-200 ${
                active === item.href ? "bg-white/[0.05] text-white" : "text-slate-300"
              }`}
            >
              {item.name}
            </Link>
          ))}
          <Link href={isHome ? "#contact" : "/#contact"} className="btn-primary ml-2 h-10 px-5">
            Book a call
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] border border-white/[0.14] text-white transition hover:border-cyan-400/40 hover:bg-white/5 lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-16 z-40 bg-[rgba(5,1,13,0.98)] backdrop-blur-md lg:hidden"
          >
            <nav
              className="mx-auto flex h-[calc(100svh-4rem)] max-w-6xl flex-col px-4 py-6 sm:px-6"
              aria-label="Mobile"
            >
              <div className="flex flex-1 flex-col gap-1 overflow-y-auto">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={resolveHref(item.href)}
                    onClick={() => handleNav(item.href)}
                    className="rounded-[var(--radius-sm)] px-3 py-3.5 text-lg font-medium tracking-tight text-slate-200 transition hover:bg-white/5 hover:text-cyan-200"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
              <div className="border-t border-white/[0.12] pt-5">
                <Link
                  href={isHome ? "#contact" : "/#contact"}
                  onClick={() => setOpen(false)}
                  className="btn-primary w-full"
                >
                  Book a call
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
