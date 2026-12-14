"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Send, Mail, User, MessageSquare, CheckCircle, AlertCircle, Loader } from "lucide-react"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/lib/content"

interface FormData {
  name: string
  email: string
  subject: string
  message: string
}

interface FormStatus {
  type: "idle" | "loading" | "success" | "error"
  message: string
}

export function ContactForm({ compactHeader = false }: { compactHeader?: boolean }) {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const [status, setStatus] = useState<FormStatus>({
    type: "idle",
    message: "",
  })

  const [focusedField, setFocusedField] = useState<string | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name || !formData.email || !formData.message) {
      setStatus({
        type: "error",
        message: "Please fill in all required fields.",
      })
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      setStatus({
        type: "error",
        message: "Please enter a valid email address.",
      })
      return
    }

    setStatus({ type: "loading", message: "Sending message..." })

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      const result = await response.json()

      if (response.ok) {
        setStatus({
          type: "success",
          message: "Message sent successfully! I'll get back to you soon.",
        })
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        })
      } else {
        setStatus({
          type: "error",
          message: result.error || "Failed to send message. Please try again.",
        })
      }
    } catch {
      setStatus({
        type: "error",
        message: "Network error. Please check your connection and try again.",
      })
    }
  }

  const fieldClass =
    "w-full border border-white/15 bg-white/5 px-4 py-3.5 text-white placeholder:text-slate-500 outline-none transition focus:border-cyan-400/60"

  return (
    <div className="mx-auto max-w-2xl">
      {!compactHeader && (
        <div className="mb-10 text-center">
          <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
            Book a call / get in touch
          </h2>
          <p className="mt-3 text-base text-slate-300/85 sm:text-lg">
            Tell me about the website, web app, or AI tool you want to ship.
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label htmlFor="name" className="mb-2 block text-sm text-slate-300">
              Name *
            </label>
            <div className="relative">
              <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-cyan-300" />
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                onFocus={() => setFocusedField("name")}
                onBlur={() => setFocusedField(null)}
                required
                className={`${fieldClass} pl-10 ${focusedField === "name" ? "border-cyan-400/70" : ""}`}
                placeholder="Your name"
              />
            </div>
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block text-sm text-slate-300">
              Email *
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-fuchsia-300" />
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                onFocus={() => setFocusedField("email")}
                onBlur={() => setFocusedField(null)}
                required
                className={`${fieldClass} pl-10 ${focusedField === "email" ? "border-cyan-400/70" : ""}`}
                placeholder="you@company.com"
              />
            </div>
          </div>
        </div>

        <div>
          <label htmlFor="subject" className="mb-2 block text-sm text-slate-300">
            Subject
          </label>
          <div className="relative">
            <MessageSquare className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-violet-300" />
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              onFocus={() => setFocusedField("subject")}
              onBlur={() => setFocusedField(null)}
              className={`${fieldClass} pl-10 ${focusedField === "subject" ? "border-cyan-400/70" : ""}`}
              placeholder="Website, AI assistant, automation…"
            />
          </div>
        </div>

        <div>
          <label htmlFor="message" className="mb-2 block text-sm text-slate-300">
            Message *
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            onFocus={() => setFocusedField("message")}
            onBlur={() => setFocusedField(null)}
            required
            rows={6}
            className={`${fieldClass} resize-none ${focusedField === "message" ? "border-cyan-400/70" : ""}`}
            placeholder="What are you trying to build, and what does success look like?"
          />
        </div>

        <AnimatePresence>
          {status.type !== "idle" && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className={`flex items-center gap-3 border px-4 py-3 text-sm ${
                status.type === "success"
                  ? "border-emerald-400/40 bg-emerald-500/10 text-emerald-200"
                  : status.type === "error"
                    ? "border-rose-400/40 bg-rose-500/10 text-rose-200"
                    : "border-cyan-400/40 bg-cyan-500/10 text-cyan-100"
              }`}
            >
              {status.type === "loading" && <Loader className="h-4 w-4 animate-spin" />}
              {status.type === "success" && <CheckCircle className="h-4 w-4" />}
              {status.type === "error" && <AlertCircle className="h-4 w-4" />}
              <span>{status.message}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="pt-1">
          <Button
            type="submit"
            disabled={status.type === "loading"}
            className="h-12 w-full rounded-md bg-gradient-to-r from-cyan-400 to-fuchsia-500 text-sm font-semibold text-slate-950 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:px-8"
          >
            {status.type === "loading" ? (
              <span className="inline-flex items-center gap-2">
                <Loader className="h-4 w-4 animate-spin" />
                Sending…
              </span>
            ) : (
              <span className="inline-flex items-center gap-2">
                <Send className="h-4 w-4" />
                Send message
              </span>
            )}
          </Button>
        </div>
      </form>

      <div className="mt-10 border-t border-white/10 pt-6 text-sm text-slate-400">
        <p className="mb-3">Or reach out directly:</p>
        <div className="flex flex-col gap-3 sm:flex-row sm:gap-8">
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex items-center gap-2 text-slate-300 transition hover:text-cyan-300"
          >
            <Mail className="h-4 w-4" />
            {siteConfig.email}
          </a>
          <a
            href={siteConfig.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-slate-300 transition hover:text-fuchsia-300"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </div>
  )
}
