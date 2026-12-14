"use client"

import { ContactForm } from "@/app/contact-form"
import SectionHeading from "./section-heading"

export default function ContactSection() {
  return (
    <section id="contact" className="relative z-10 bg-[#05010d] px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(34,211,238,0.08),_transparent_55%)]" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          align="center"
          eyebrow="Contact"
          title="Let's scope your next build"
          description="Share the problem, timeline, and what “done” looks like. I’ll reply with next steps."
        />
        <ContactForm compactHeader />
      </div>
    </section>
  )
}
