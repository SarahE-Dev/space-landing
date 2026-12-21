import type { Metadata } from "next"
import PageShell from "@/components/site/page-shell"
import CaseStudies from "@/components/site/case-studies"
import { siteConfig } from "@/lib/content"

export const metadata: Metadata = {
  title: "Work",
  description: "Selected case studies by Sarah Eatherly.",
  alternates: { canonical: `${siteConfig.url}/work` },
}

export default function WorkPage() {
  return (
    <PageShell>
      <CaseStudies />
    </PageShell>
  )
}
