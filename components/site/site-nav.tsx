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
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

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
      el?.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-[rgba(5,1,13,0.88)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="shrink-0 font-display text-lg tracking-wide text-white sm:text-xl"
          onClick={() => setOpen(false)}
        >
          <span className="bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-violet-300 bg-clip-text text-transparent">
            {siteConfig.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Primary">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={resolveHref(item.href)}
              onClick={() => handleNav(item.href)}
              className="rounded-sm px-2.5 py-2 text-[13px] text-slate-300 transition hover:text-cyan-200 focus-visible:text-cyan-200"
            >
              {item.name}
            </Link>
          ))}
          <Link href={isHome ? "#contact" : "/#contact"} className="btn-primary ml-2 h-10 px-4">
            Book a call
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-white transition hover:border-cyan-400/40 hover:bg-white/5 xl:hidden"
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
            className="fixed inset-0 top-16 z-40 bg-[rgba(5,1,13,0.97)] backdrop-blur-xl xl:hidden"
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
                    className="rounded-sm px-3 py-3.5 text-lg text-slate-200 transition hover:bg-white/5 hover:text-cyan-200"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
              <div className="border-t border-white/10 pt-5">
                <Link
                  href={isHome ? "#contact" : "/#contact"}
                  onClick={() => setOpen(false)}
                  className="btn-primary w-full"
                >
                  Book a call
                </Link>
                <div className="mt-5 flex gap-5 px-1">
                  <a
                    href={siteConfig.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="text-slate-400 transition hover:text-cyan-300"
                  >
                    <Github className="h-5 w-5" />
                  </a>
                  <a
                    href={siteConfig.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="text-slate-400 transition hover:text-cyan-300"
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
