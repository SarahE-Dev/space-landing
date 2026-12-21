import type { Metadata } from "next"
import PageShell from "@/components/site/page-shell"
import ContactSection from "@/components/site/contact-section"
import { siteConfig } from "@/lib/content"

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a call with Sarah Eatherly to scope a website, web app, or AI system.",
  alternates: { canonical: `${siteConfig.url}/contact` },
}

export default function ContactPage() {
  return (
    <PageShell>
      <ContactSection />
    </PageShell>
  )
}
