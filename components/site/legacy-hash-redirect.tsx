"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

const routes: Record<string, string> = {
  "#about": "/about",
  "#services": "/services",
  "#pricing": "/pricing",
  "#contact": "/contact",
  "#projects": "/projects",
}

/** Old one-page hashes now open the matching destination. */
export default function LegacyHashRedirect() {
  const router = useRouter()

  useEffect(() => {
    const next = routes[window.location.hash]
    if (next) router.replace(next)
  }, [router])

  return null
}
