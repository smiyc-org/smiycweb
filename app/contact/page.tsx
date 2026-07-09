'use client'

import { useState } from 'react'

const services = [
  'microsoft-azure',
  'amazon-web-services',
  'google-cloud-platform',
  'it-consulting',
  'cloud-migration',
  'devops-automation',
  'other',
]

type FormState = {
  name: string
  email: string
  company: string
  service: string
  message: string
}

const empty: FormState = { name: '', email: '', company: '', service: '', message: '' }

const inputCls =
  'w-full rounded border border-line bg-ink-950 px-4 py-2.5 font-mono text-[13px] text-fg placeholder-fg-faint focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent/40 transition'

export default function ContactPage() {
  const [form, setForm]           = useState<FormState>(empty)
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

  return (
    <>
      {/* Header */}
      <section className="grid-bg relative border-b border-line pt-28 pb-14 lg:pt-36 lg:pb-18">
        <div className="pointer-events-none absolute top-0 left-1/2 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-accent/5 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-[13px] text-fg-muted mb-4">
            <span className="text-accent">$</span> smiyc connect --interactive
          </p>
          <h1 className="font-display font-bold text-4xl sm:text-5xl tracking-tight mb-5">
            Open a connection<span className="text-accent">.</span>
          </h1>
          <p className="text-fg-muted text-lg leading-relaxed max-w-2xl">
            Tell us about your challenge — we reply within one business day.
          </p>
        </div>
      </section>

      {/* Main */}
      <section className="grid-bg-fine py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-8">

            {/* Sidebar */}
            <aside className="lg:col-span-2 space-y-5">
              <div className="rounded-lg border border-line bg-ink-800/90 p-6 font-mono text-[13px]">
                <p className="text-fg-faint mb-5">// endpoints</p>
                <div className="space-y-4">
                  <div>
                    <p className="text-fg-faint text-xs mb-1">email</p>
                    <a href="mailto:admin@smiyc.tech" className="text-fg hover:text-accent transition-colors">
                      <span className="text-accent">@</span> admin@smiyc.tech
                    </a>
                  </div>
                  <div>
                    <p className="text-fg-faint text-xs mb-1">phone</p>
                    <a href="tel:+917709750744" className="text-fg hover:text-accent transition-colors">
                      <span className="text-accent">#</span> +91 7709-750-744
                    </a>
                  </div>
                  <div>
                    <p className="text-fg-faint text-xs mb-1">location</p>
                    <p className="text-fg"><span className="text-accent">⌖</span> India · global delivery</p>
                  </div>
                  <div>
                    <p className="text-fg-faint text-xs mb-1">response_time</p>
                    <p className="text-term-green">&lt; 1 business day</p>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-line bg-ink-950 p-6">
                <p className="font-mono text-xs text-fg-faint mb-3">// prefer a call?</p>
                <p className="text-sm text-fg-muted leading-relaxed mb-5">
                  A 15-minute intro call is often the fastest way to scope a project. No slides, no sales pitch — just engineering questions.
                </p>
                <a
                  href="tel:+917709750744"
                  className="inline-flex items-center gap-2 rounded border border-accent bg-accent/10 px-4 py-2 font-mono text-[13px] font-semibold text-accent hover:bg-accent hover:text-ink-950 transition-colors"
                >
                  $ dial_now
                </a>
              </div>

              <div className="rounded-lg border border-line bg-ink-800/90 p-5 font-mono text-xs">
                <p className="flex items-center gap-2 text-term-green">
                  <span className="led h-1.5 w-1.5 rounded-full bg-term-green" />
                  team online — accepting new engagements
                </p>
              </div>
            </aside>

            {/* Form styled as terminal */}
            <div className="lg:col-span-3">
              <div className="overflow-hidden rounded-lg border border-line bg-ink-800/90">
                {/* Title bar */}
                <div className="flex items-center justify-between border-b border-line bg-ink-800 px-4 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-term-red/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-term-amber/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-term-green/80" />
                  </div>
                  <span className="font-mono text-xs text-fg-faint">new_message.form</span>
                  <span className="w-14" />
                </div>

                <div className="p-7">
                  {submitted ? (
                    <div className="py-14 text-center font-mono">
                      <p className="text-term-green text-lg mb-3">✓ message queued for delivery</p>
                      <p className="text-fg-muted text-sm mb-8">
                        thanks {form.name.split(' ')[0].toLowerCase() || 'friend'} — expect a reply within one business day
                      </p>
                      <button
                        onClick={() => { setSubmitted(false); setForm(empty) }}
                        className="rounded border border-line px-5 py-2 text-[13px] text-fg-muted hover:border-accent hover:text-accent transition-colors"
                      >
                        $ compose --new
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="mb-1.5 block font-mono text-xs text-fg-faint" htmlFor="name">
                            --name <span className="text-accent">*</span>
                          </label>
                          <input
                            id="name" name="name" type="text" required
                            value={form.name} onChange={handleChange}
                            placeholder="jane smith"
                            className={inputCls}
                          />
                        </div>
                        <div>
                          <label className="mb-1.5 block font-mono text-xs text-fg-faint" htmlFor="email">
                            --email <span className="text-accent">*</span>
                          </label>
                          <input
                            id="email" name="email" type="email" required
                            value={form.email} onChange={handleChange}
                            placeholder="jane@company.com"
                            className={inputCls}
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="mb-1.5 block font-mono text-xs text-fg-faint" htmlFor="company">
                            --company
                          </label>
                          <input
                            id="company" name="company" type="text"
                            value={form.company} onChange={handleChange}
                            placeholder="acme corp"
                            className={inputCls}
                          />
                        </div>
                        <div>
                          <label className="mb-1.5 block font-mono text-xs text-fg-faint" htmlFor="service">
                            --service <span className="text-accent">*</span>
                          </label>
                          <select
                            id="service" name="service" required
                            value={form.service} onChange={handleChange}
                            className={inputCls + ' appearance-none'}
                          >
                            <option value="">select…</option>
                            {services.map((s) => (
                              <option key={s} value={s}>{s}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="mb-1.5 block font-mono text-xs text-fg-faint" htmlFor="message">
                          --message <span className="text-accent">*</span>
                        </label>
                        <textarea
                          id="message" name="message" required rows={6}
                          value={form.message} onChange={handleChange}
                          placeholder="describe your current environment, challenge, or goal…"
                          className={inputCls + ' resize-none'}
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={loading}
                        className="btn-glow flex w-full items-center justify-center gap-2 rounded bg-accent px-6 py-3 font-mono text-sm font-bold text-ink-950 hover:bg-accent/90 disabled:opacity-60"
                      >
                        {loading ? (
                          <>
                            <span className="cursor-blink">▮</span> transmitting…
                          </>
                        ) : (
                          <>$ send_message ⏎</>
                        )}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
