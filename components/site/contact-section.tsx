"use client"

import { ContactForm } from "@/app/contact-form"
import SectionHeading from "./section-heading"
import SignalPanel from "./signal-panel"

export default function ContactSection() {
  return (
    <section id="contact" className="relative z-10 bg-[#05010d] section-pad px-4 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(34,211,238,0.08),_transparent_55%)]" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          align="center"
          eyebrow="Contact"
          title="Let's scope your next build"
          description="Share the problem, timeline, and what “done” looks like. I’ll reply with next steps."
        />
        <div className="grid items-start gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="hidden lg:block">
            <SignalPanel label="From brief to next step" />
            <ol className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="surface px-4 py-3">1. Share the problem and timeline</li>
              <li className="surface px-4 py-3">2. Free call to scope the work</li>
              <li className="surface px-4 py-3">3. I reply with next steps</li>
            </ol>
          </div>
          <ContactForm compactHeader />
        </div>
      </div>
    </section>
  )
}
