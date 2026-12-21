import type { Metadata } from "next"
import PageShell from "@/components/site/page-shell"
import Pricing from "@/components/site/pricing"
import { siteConfig } from "@/lib/content"

export const metadata: Metadata = {
  title: "Pricing",
  description: "Website, SEO, and AI assistant packages by Sarah Eatherly.",
  alternates: { canonical: `${siteConfig.url}/pricing` },
}

export default function PricingPage() {
  return (
    <PageShell>
      <Pricing />
    </PageShell>
  )
}
