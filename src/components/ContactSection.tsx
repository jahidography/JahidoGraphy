import React, { useState } from 'react'
import { CheckCircle2, Mail, Send, AlertCircle } from 'lucide-react'
import { siteConfig } from '../data/siteConfig'

type FormState = {
  name: string
  email: string
  projectType: string
  budget: string
  message: string
  website: string // honeypot spam field
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  projectType: 'Visual Storytelling / Video Edit',
  budget: '',
  message: '',
  website: '',
}

export const ContactSection: React.FC = () => {
  const [form, setForm] = useState<FormState>(INITIAL_FORM)
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [feedback, setFeedback] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus('error')
      setFeedback('Please fill in your name, email address, and message.')
      return
    }

    setStatus('submitting')
    setFeedback('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      const data = (await res.json().catch(() => ({}))) as { message?: string; error?: string }

      if (!res.ok) {
        throw new Error(data.error || 'Unable to send message right now.')
      }

      setStatus('success')
      setFeedback(data.message || 'Thank you! Your message has been received.')
      setForm(INITIAL_FORM)
    } catch (err) {
      setStatus('error')
      setFeedback(
        err instanceof Error
          ? `${err.message} You can also reach out directly at ${siteConfig.contactEmail}.`
          : `Unable to reach the contact server. Please email ${siteConfig.contactEmail} directly.`
      )
    }
  }

  return (
    <section id="contact" className="bg-[#0B1728] py-24 text-[#F5F7FA] sm:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 lg:grid-cols-12 lg:px-10">
        {/* Left column: Invitation & Configurable Channels */}
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#8ECDF5] uppercase">
            Contact &amp; Collaboration
          </p>
          <h2 className="mt-4 font-display text-4xl font-bold leading-tight sm:text-5xl">
            Have a Story Worth Telling?
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#F5F7FA]/80">
            Whether you have a project in mind, an interesting idea, or simply want to connect,
            I’d love to hear from you.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#contact-form"
              className="rounded-full bg-[#58B8F5] px-6 py-3 text-sm font-semibold text-[#0B1728] transition hover:bg-[#8ECDF5]"
            >
              Let’s Talk
            </a>
            <a
              href="#work"
              className="rounded-full border border-[#8ECDF5]/35 px-6 py-3 text-sm font-medium text-[#F5F7FA] transition hover:border-[#8ECDF5] hover:bg-[#174A8B]/40"
            >
              Explore My Work
            </a>
          </div>

          {/* Direct Email & Social Platforms */}
          <div className="mt-12 space-y-5 border-t border-[#8ECDF5]/15 pt-8">
            <div>
              <span className="text-xs font-medium tracking-wider text-[#8ECDF5]/75 uppercase">
                Direct Email
              </span>
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="mt-1.5 flex items-center gap-2 text-base font-medium text-[#F5F7FA] transition hover:text-[#8ECDF5]"
              >
                <Mail className="h-4 w-4 text-[#58B8F5]" />
                {siteConfig.contactEmail}
              </a>
            </div>

            <div>
              <span className="text-xs font-medium tracking-wider text-[#8ECDF5]/75 uppercase">
                Platforms
              </span>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {siteConfig.socialLinks.map((social) =>
                  social.href ? (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-[#8ECDF5]/25 px-4 py-1.5 text-xs font-medium text-[#F5F7FA] transition hover:border-[#58B8F5] hover:text-[#8ECDF5]"
                    >
                      {social.label}
                    </a>
                  ) : (
                    <span
                      key={social.name}
                      title="Configure real URL in src/data/siteConfig.ts"
                      className="rounded-full border border-dashed border-[#8ECDF5]/20 px-4 py-1.5 text-xs text-[#F5F7FA]/45"
                    >
                      {social.label} (URL pending)
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Validated Contact Form */}
        <div className="lg:col-span-7">
          <form
            id="contact-form"
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-[#8ECDF5]/20 bg-[#174A8B]/20 p-6 sm:p-8"
          >
            {/* Honeypot field for spam bots */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-[#8ECDF5]">
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Enter your name"
                  className="mt-2 w-full rounded-xl border border-[#8ECDF5]/25 bg-[#0B1728]/80 px-4 py-3 text-sm text-[#F5F7FA] placeholder-[#F5F7FA]/35 focus:border-[#58B8F5] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-medium text-[#8ECDF5]">
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-xl border border-[#8ECDF5]/25 bg-[#0B1728]/80 px-4 py-3 text-sm text-[#F5F7FA] placeholder-[#F5F7FA]/35 focus:border-[#58B8F5] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-type" className="block text-xs font-medium text-[#8ECDF5]">
                  Project Type
                </label>
                <select
                  id="contact-type"
                  name="projectType"
                  value={form.projectType}
                  onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                  className="mt-2 w-full rounded-xl border border-[#8ECDF5]/25 bg-[#0B1728]/80 px-4 py-3 text-sm text-[#F5F7FA] focus:border-[#58B8F5] focus:outline-none"
                >
                  <option>Visual Storytelling / Video Edit</option>
                  <option>Documentary / Narrative Film</option>
                  <option>YouTube / Creator Collaboration</option>
                  <option>Brand &amp; Commercial</option>
                  <option>General Conversation / Idea</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-budget" className="block text-xs font-medium text-[#8ECDF5]">
                  Estimated Budget (Optional)
                </label>
                <input
                  id="contact-budget"
                  name="budget"
                  type="text"
                  value={form.budget}
                  onChange={(e) => setForm({ ...form, budget: e.target.value })}
                  placeholder="e.g. Flexible / Discussing"
                  className="mt-2 w-full rounded-xl border border-[#8ECDF5]/25 bg-[#0B1728]/80 px-4 py-3 text-sm text-[#F5F7FA] placeholder-[#F5F7FA]/35 focus:border-[#58B8F5] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="contact-message" className="block text-xs font-medium text-[#8ECDF5]">
                Message *
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about the story, idea, or collaboration you have in mind..."
                className="mt-2 w-full rounded-xl border border-[#8ECDF5]/25 bg-[#0B1728]/80 px-4 py-3 text-sm text-[#F5F7FA] placeholder-[#F5F7FA]/35 focus:border-[#58B8F5] focus:outline-none"
              />
            </div>

            {feedback && (
              <div
                role="status"
                className={`mt-5 flex items-start gap-2.5 rounded-xl border p-4 text-sm ${
                  status === 'success'
                    ? 'border-[#58B8F5]/50 bg-[#174A8B]/40 text-[#8ECDF5]'
                    : 'border-amber-400/40 bg-amber-950/30 text-amber-200'
                }`}
              >
                {status === 'success' ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#58B8F5]" />
                ) : (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                )}
                <span>{feedback}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#58B8F5] px-7 py-3.5 text-sm font-semibold text-[#0B1728] transition hover:bg-[#8ECDF5] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
              <Send className="h-4 w-4" />
              <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
