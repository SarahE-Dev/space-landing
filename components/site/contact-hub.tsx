"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle,
  Code2,
  FileText,
  Linkedin,
  Loader,
  Mail,
  MessageSquare,
  Radio,
  Send,
  User,
} from "lucide-react"
import { packageOptions, pricingNote, siteConfig } from "@/lib/content"

interface FormState {
  name: string
  email: string
  subject: string
  message: string
}

interface SubmitStatus {
  type: "idle" | "loading" | "success" | "error"
  message: string
}

export default function ContactHub() {
  const [selectedPackage, setSelectedPackage] = useState<string>(packageOptions[1])
  const [formData, setFormData] = useState<FormState>({
    name: "",
    email: "",
    subject: packageOptions[1],
    message: "",
  })
  const [status, setStatus] = useState<SubmitStatus>({ type: "idle", message: "" })

  useEffect(() => {
    const onSelectPackage = (event: Event) => {
      const custom = event as CustomEvent<string>
      if (!custom.detail) return
      setSelectedPackage(custom.detail)
      setFormData((prev) => ({ ...prev, subject: custom.detail }))
    }
    window.addEventListener("select-package", onSelectPackage)
    return () => window.removeEventListener("select-package", onSelectPackage)
  }, [])

  const handlePackageClick = (pkg: string) => {
    setSelectedPackage(pkg)
    setFormData((prev) => ({ ...prev, subject: pkg }))
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({ type: "error", message: "Drop your name, email, and a quick note so I can reply!" })
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email.trim())) {
      setStatus({ type: "error", message: "Please enter a valid email address." })
      return
    }

    setStatus({ type: "loading", message: "Sending..." })

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })
      const result = await response.json()

      if (response.ok) {
        setStatus({
          type: "success",
          message: "Message received! Can't wait to read it. I'll be in touch soon.",
        })
        setFormData({
          name: "",
          email: "",
          subject: selectedPackage,
          message: "",
        })
      } else {
        setStatus({
          type: "error",
          message:
            result.error ||
            `Couldn't send right now. Email me directly at ${siteConfig.email}.`,
        })
      }
    } catch {
      setStatus({
        type: "error",
        message: `Network error. Email me directly at ${siteConfig.email}.`,
      })
    }
  }

  return (
    <section id="contact" className="section-pad relative z-10">
      <div className="site-container">
        <div className="neon-divider mb-6" />

        <div className="mb-6 text-center">
          <p className="hud-eyebrow justify-center">
            <Radio className="h-3.5 w-3.5 text-cyan-300" />
            Contact
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Let&apos;s make something{" "}
            <span className="gradient-text">magic.</span>
          </h2>
          <p className="mx-auto mt-1.5 max-w-lg text-sm text-slate-300">
            Got an AI idea, a website, or a custom app in mind? Tell me what you&apos;re dreaming up. {pricingNote}
          </p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[0.78fr_1.22fr]">
          {/* Direct Channels */}
          <div className="cyber-card p-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300">
              Direct links
            </p>
            <div className="mt-4 space-y-2.5">
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center justify-between rounded-[var(--radius-sm)] border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-400/50 hover:bg-cyan-400/15 hover:text-white"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-cyan-300" />
                  {siteConfig.email}
                </span>
                <ArrowUpRight className="h-4 w-4 text-slate-400" />
              </a>

              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-[var(--radius-sm)] border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-400/50 hover:bg-cyan-400/15 hover:text-white"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Code2 className="h-4 w-4 text-fuchsia-300" />
                  GitHub
                </span>
                <ArrowUpRight className="h-4 w-4 text-slate-400" />
              </a>

              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-[var(--radius-sm)] border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-400/50 hover:bg-cyan-400/15 hover:text-white"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Linkedin className="h-4 w-4 text-violet-300" />
                  LinkedIn
                </span>
                <ArrowUpRight className="h-4 w-4 text-slate-400" />
              </a>

              <a
                href={siteConfig.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-[var(--radius-sm)] border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-200 transition hover:border-cyan-400/50 hover:bg-cyan-400/15 hover:text-white"
              >
                <span className="inline-flex items-center gap-2.5">
                  <FileText className="h-4 w-4 text-cyan-300" />
                  Resume PDF
                </span>
                <ArrowUpRight className="h-4 w-4 text-slate-400" />
              </a>
            </div>
          </div>

          {/* Interactive Contact Form */}
          <div className="cyber-card p-5 sm:p-6">
            <div className="mb-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-300">
                Package or topic
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {packageOptions.map((option) => {
                  const active = selectedPackage === option
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => handlePackageClick(option)}
                      className={`rounded-[var(--radius-xs)] px-3 py-1.5 font-mono text-[11px] transition ${
                        active
                          ? "border border-cyan-400/70 bg-cyan-400/20 text-cyan-100 shadow-[0_0_14px_rgba(0,240,255,0.22)]"
                          : "border border-white/[0.12] bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white"
                      }`}
                    >
                      {option}
                    </button>
                  )
                })}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-xs text-slate-300">
                    Name *
                  </label>
                  <div className="relative">
                    <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-cyan-300" />
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="What should I call you?"
                      className="field pl-10"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs text-slate-300">
                    Email *
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-fuchsia-300" />
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Where can I reply?"
                      className="field pl-10"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="mb-1.5 block text-xs text-slate-300">
                  Topic / Package
                </label>
                <div className="relative">
                  <MessageSquare className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-violet-300" />
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Business Site + SEO, AI assistant, or custom app"
                    className="field pl-10"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-xs text-slate-300">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={3}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me what you want to build, automate, or launch..."
                  className="field resize-none"
                />
              </div>

              <AnimatePresence>
                {status.type !== "idle" && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className={`flex items-center gap-2.5 rounded-[var(--radius-xs)] border px-4 py-3 text-xs sm:text-sm ${
                      status.type === "success"
                        ? "border-emerald-400/40 bg-emerald-500/10 text-emerald-200"
                        : status.type === "error"
                          ? "border-rose-400/40 bg-rose-500/10 text-rose-200"
                          : "border-cyan-400/40 bg-cyan-500/10 text-cyan-100"
                    }`}
                  >
                    {status.type === "loading" && <Loader className="h-4 w-4 shrink-0 animate-spin" />}
                    {status.type === "success" && <CheckCircle className="h-4 w-4 shrink-0" />}
                    {status.type === "error" && <AlertCircle className="h-4 w-4 shrink-0" />}
                    <span>{status.message}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                type="submit"
                disabled={status.type === "loading"}
                className="btn-primary h-12 w-full disabled:cursor-not-allowed disabled:opacity-55 sm:w-auto sm:px-8"
              >
                {status.type === "loading" ? (
                  <>
                    <Loader className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Let&apos;s make it happen
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
