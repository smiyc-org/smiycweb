'use client'

import { useState } from 'react'

const services = [
  'Microsoft Azure',
  'Amazon Web Services (AWS)',
  'Google Cloud Platform',
  'IT Consulting / Staff Augmentation',
  'Cloud Migration',
  'DevOps & Automation',
  'Other',
]

type FormState = {
  name: string
  email: string
  company: string
  service: string
  message: string
}

const empty: FormState = { name: '', email: '', company: '', service: '', message: '' }

export default function ContactPage() {
  const [form, setForm]       = useState<FormState>(empty)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading]     = useState(false)

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    await new Promise((r) => setTimeout(r, 900))
    setLoading(false)
    setSubmitted(true)
  }

  const contactDetails = [
    {
      label: 'Email',
      value: 'admin@smiyc.tech',
      href: 'mailto:admin@smiyc.tech',
      icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
    },
    {
      label: 'Phone',
      value: '+91 7709-750-744',
      href: 'tel:+917709750744',
      icon: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z',
    },
    {
      label: 'Location',
      value: 'India (Global delivery)',
      href: null,
      icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z',
    },
  ]

  return (
    <>
      {/* Header */}
      <section
        className="pt-32 pb-16 lg:pt-40 lg:pb-20 text-center"
        style={{ background: 'linear-gradient(135deg, #FFFBF7 0%, #FFF0E0 50%, #EEF4FF 100%)' }}
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary-500">Get in Touch</span>
          <h1 className="mt-2 font-heading font-extrabold text-navy-900 text-4xl sm:text-5xl leading-tight">
            Let&apos;s Start the Conversation
          </h1>
          <p className="mt-4 text-gray-600 text-lg leading-relaxed">
            Tell us about your challenge and we&apos;ll get back to you with how we can help — typically within one business day.
          </p>
        </div>
      </section>

      {/* Main grid */}
      <section className="py-16 lg:py-20 bg-warm-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-10">

            {/* Contact info sidebar */}
            <aside className="lg:col-span-2 space-y-6">
              <div className="rounded-2xl bg-white border border-warm-200 shadow-card p-7">
                <h2 className="font-heading font-bold text-navy-900 text-xl mb-5">Contact Details</h2>
                <div className="space-y-5">
                  {contactDetails.map(({ label, value, href, icon }) => (
                    <div key={label} className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-50">
                        <svg className="h-5 w-5 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                          <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">{label}</p>
                        {href ? (
                          <a href={href} className="text-sm font-medium text-navy-800 hover:text-primary-500 transition-colors">
                            {value}
                          </a>
                        ) : (
                          <p className="text-sm font-medium text-navy-800">{value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className="rounded-2xl p-7 text-white"
                style={{ background: 'linear-gradient(135deg, #1E4D8C 0%, #0E2A52 100%)' }}
              >
                <h3 className="font-heading font-bold text-lg mb-2">Prefer a quick call?</h3>
                <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                  Reach our team directly at the number above — we&apos;re happy to discuss your requirements over a 15-minute intro call.
                </p>
                <a
                  href="tel:+917709750744"
                  className="inline-flex items-center gap-2 rounded-lg bg-primary-500 px-4 py-2 text-sm font-semibold hover:bg-primary-600 transition-colors"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  Call Us Now
                </a>
              </div>
            </aside>

            {/* Form */}
            <div className="lg:col-span-3">
              <div className="rounded-2xl bg-white border border-warm-200 shadow-card p-8">
                {submitted ? (
                  <div className="py-16 text-center">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 mb-5">
                      <svg className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="font-heading font-bold text-navy-900 text-xl mb-2">Message Received!</h3>
                    <p className="text-gray-600 mb-6">
                      Thanks for reaching out, {form.name.split(' ')[0]}. We&apos;ll be in touch within one business day.
                    </p>
                    <button
                      onClick={() => { setSubmitted(false); setForm(empty) }}
                      className="rounded-lg bg-primary-50 px-5 py-2 text-sm font-semibold text-primary-600 hover:bg-primary-100 transition-colors"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <h2 className="font-heading font-bold text-navy-900 text-xl mb-1">Send a Message</h2>
                    <p className="text-sm text-gray-500 mb-5">All fields marked * are required.</p>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5" htmlFor="name">
                          Full Name *
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Jane Smith"
                          className="w-full rounded-xl border border-warm-300 bg-warm-50 px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100 transition"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5" htmlFor="email">
                          Work Email *
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={form.email}
                          onChange={handleChange}
                          placeholder="jane@company.com"
                          className="w-full rounded-xl border border-warm-300 bg-warm-50 px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100 transition"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5" htmlFor="company">
                        Company / Organisation
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        value={form.company}
                        onChange={handleChange}
                        placeholder="Acme Corp"
                        className="w-full rounded-xl border border-warm-300 bg-warm-50 px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100 transition"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5" htmlFor="service">
                        Service of Interest *
                      </label>
                      <select
                        id="service"
                        name="service"
                        required
                        value={form.service}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-warm-300 bg-warm-50 px-4 py-2.5 text-sm text-gray-900 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100 transition appearance-none"
                      >
                        <option value="">Select a service…</option>
                        {services.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5" htmlFor="message">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Tell us about your current environment, challenge, or what you'd like to achieve…"
                        className="w-full rounded-xl border border-warm-300 bg-warm-50 px-4 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100 transition resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full flex items-center justify-center gap-2 rounded-xl bg-primary-500 px-6 py-3 font-semibold text-white shadow-warm hover:bg-primary-600 transition-all disabled:opacity-60"
                    >
                      {loading ? (
                        <>
                          <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                          </svg>
                          Sending…
                        </>
                      ) : (
                        <>
                          Send Message
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                          </svg>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
