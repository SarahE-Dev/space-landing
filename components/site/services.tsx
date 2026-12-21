"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { services } from "@/lib/content"
import { useMediaQuery } from "@/hooks/use-media-query"
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion"
import ServiceDiagram from "./service-diagram"

export default function Services() {
  const reducedMotion = usePrefersReducedMotion()
  const isMobile = useMediaQuery("(max-width: 767px)")
  const pinned = !reducedMotion && !isMobile
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (!pinned) return
    const onScroll = () => {
      const el = document.getElementById("services")
      if (!el) return
      const travel = Math.max(1, el.offsetHeight - window.innerHeight)
      const passed = Math.min(travel, Math.max(0, -el.getBoundingClientRect().top))
      setActive(Math.min(services.length - 1, Math.floor((passed / travel) * services.length)))
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [pinned])

  const service = services[active]

  if (!pinned) {
    return (
      <section id="services" className="relative z-10 bg-[#05010d] px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-6xl space-y-8">
          <h2 className="font-display text-3xl font-semibold tracking-[-0.035em] text-white">
            What I build
          </h2>
          {services.map((item, index) => (
            <article key={item.id} className="surface p-4">
              <ServiceDiagram id={item.id} tall />
              <p className="mt-4 font-display text-xs uppercase tracking-[0.18em] text-cyan-300">
                0{index + 1}
              </p>
              <h3 className="mt-2 font-display text-2xl text-white">{item.title}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {item.outcomes.map((outcome) => (
                  <li key={outcome} className="chip">
                    {outcome}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    )
  }

  return (
    <section id="services" className="relative z-10 h-[280vh]">
      <div className="sticky top-16 flex h-[calc(100svh-4rem)] items-center">
        <div
          className="absolute inset-y-0 left-0 w-[70%]"
          style={{
            background:
              "linear-gradient(90deg, #05010d 0%, #05010d 58%, rgba(5,1,13,0.55) 78%, transparent 100%)",
          }}
        />
        <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl lg:max-w-[48%]">
            <p className="font-display text-[11px] font-medium uppercase tracking-[0.22em] text-cyan-300">
              Services
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-[-0.035em] text-white [@media(max-height:700px)]:mt-2 [@media(max-height:700px)]:text-3xl">
              What I build
            </h2>
            <div className="mt-6 flex gap-2 [@media(max-height:700px)]:mt-3">
              {services.map((item, index) => (
                <span
                  key={item.id}
                  className={`h-1.5 w-10 rounded-full ${index === active ? "bg-cyan-300" : "bg-white/15"}`}
                />
              ))}
            </div>
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 [@media(max-height:700px)]:mt-3"
            >
              <ServiceDiagram id={service.id} tall />
              <p className="mt-4 font-display text-xs uppercase tracking-[0.18em] text-fuchsia-300 [@media(max-height:700px)]:mt-2">
                0{active + 1}
              </p>
              <h3 className="mt-2 font-display text-3xl text-white [@media(max-height:700px)]:text-2xl">{service.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2 [@media(max-height:700px)]:mt-2">
                {service.outcomes.map((outcome) => (
                  <li key={outcome} className="chip">
                    {outcome}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
