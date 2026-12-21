import type { Metadata } from "next"
import PageShell from "@/components/site/page-shell"
import Services from "@/components/site/services"
import Process from "@/components/site/process"
import { siteConfig } from "@/lib/content"

export const metadata: Metadata = {
  title: "Services",
  description: "Websites, web applications, and AI systems by Sarah Eatherly.",
  alternates: { canonical: `${siteConfig.url}/services` },
}

export default function ServicesPage() {
  return (
    <PageShell>
      <Services />
      <Process />
    </PageShell>
  )
}
