import type { Metadata } from "next"
import PageShell from "@/components/site/page-shell"
import About from "@/components/site/about"
import { siteConfig } from "@/lib/content"

export const metadata: Metadata = {
  title: "About",
  description: `About ${siteConfig.name}, freelance AI and software engineer.`,
  alternates: { canonical: `${siteConfig.url}/about` },
}

export default function AboutPage() {
  return (
    <PageShell>
      <About />
    </PageShell>
  )
}
