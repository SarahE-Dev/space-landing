"use client"

import { useEffect, useState } from "react"

const SECTORS = [
  { id: "top", label: "Home" },
  { id: "work", label: "Work" },
  { id: "services", label: "Services" },
  { id: "pricing", label: "Pricing" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
]

export default function ScrollRail() {
  const [active, setActive] = useState("top")

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
          }
        }
      },
      { rootMargin: "-32% 0px -52% 0px" }
    )

    SECTORS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <aside
      aria-label="Section navigation rail"
      className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
    >
      {SECTORS.map((sector) => {
        const isActive = active === sector.id
        return (
          <a
            key={sector.id}
            href={`#${sector.id}`}
            onClick={
              sector.id === "top"
                ? (e) => {
                    e.preventDefault()
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }
                : undefined
            }
            aria-label={`Jump to ${sector.label}`}
            className="group flex items-center gap-2.5 py-0.5"
          >
            <span
              className={`font-mono text-[10px] uppercase tracking-[0.18em] transition-all duration-200 ${
                isActive
                  ? "translate-x-0 text-cyan-200 opacity-100"
                  : "translate-x-1 text-slate-400 opacity-0 group-hover:translate-x-0 group-hover:text-slate-200 group-hover:opacity-100"
              }`}
            >
              {sector.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                isActive
                  ? "h-2.5 w-2.5 bg-gradient-to-r from-cyan-300 to-fuchsia-400 shadow-[0_0_12px_#00f0ff]"
                  : "h-1.5 w-1.5 bg-white/25 group-hover:scale-125 group-hover:bg-cyan-300/75"
              }`}
            />
          </a>
        )
      })}
    </aside>
  )
}
