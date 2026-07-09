import type { Metadata } from 'next'
import Link from 'next/link'
import AnimatedSection from '@/components/AnimatedSection'
import CountUp from '@/components/CountUp'

export const metadata: Metadata = {
  title: 'About',
  description: 'SMIYC Private Limited — a global IT consulting and cloud solutions provider based in India.',
}

const values = [
  { key: 'client_first',    desc: 'Every solution is designed around your goals and constraints — never a generic template.' },
  { key: 'framework_driven', desc: 'Azure CAF, AWS Well-Architected, Google Anthos — proven frameworks, repeatable outcomes.' },
  { key: 'security_first',  desc: 'Security is embedded in every architecture decision, not bolted on afterwards.' },
  { key: 'transparent',     desc: 'Clear communication, realistic expectations, full visibility at every stage.' },
  { key: 'always_learning', desc: 'The cloud evolves weekly. Our certifications and practices evolve with it.' },
  { key: 'global_reach',    desc: 'Based in India, distributed worldwide — support that follows the sun.' },
]

const stack = ['azure', 'aws', 'gcp', 'terraform', 'python', 'powershell', 'kubernetes', 'github-actions']

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="grid-bg relative border-b border-line pt-28 pb-14 lg:pt-36 lg:pb-18">
        <div className="pointer-events-none absolute top-0 left-1/2 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-accent/5 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="font-mono text-[13px] text-fg-muted mb-4">
              <span className="text-accent">$</span> man smiyc
            </p>
            <h1 className="font-display font-bold text-4xl sm:text-5xl tracking-tight mb-5 leading-tight">
              The team behind
              <br />the terminal<span className="text-accent">.</span>
            </h1>
            <p className="text-fg-muted text-lg leading-relaxed">
              SMIYC Private Limited is a global IT consulting and cloud solutions provider — cloud architects, DevOps engineers, and consultants with hands-on depth across all three hyperscalers.
            </p>
          </div>

          {/* Manpage-style card */}
          <div className="rounded-lg border border-line bg-ink-950 p-6 font-mono text-[13px] leading-relaxed">
            <p className="text-fg-faint mb-4">SMIYC(1) — General Commands Manual</p>
            <p className="text-accent mb-1">NAME</p>
            <p className="text-fg-muted mb-4 pl-4">smiyc — cloud infrastructure, engineered</p>
            <p className="text-accent mb-1">SYNOPSIS</p>
            <p className="text-fg-muted mb-4 pl-4">smiyc [--azure|--aws|--gcp] [--secure] [--scalable]</p>
            <p className="text-accent mb-1">DESCRIPTION</p>
            <p className="text-fg-muted mb-4 pl-4">
              Empowers organizations through innovative cloud computing and IT transformation strategies, aligned with business objectives.
            </p>
            <p className="text-accent mb-1">LOCATION</p>
            <p className="text-fg-muted pl-4">India · global delivery · est. clients 50+</p>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="border-b border-line bg-ink-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-line">
            {[
              { end: 50,  suffix: '+',  label: 'satisfied clients' },
              { end: 100, suffix: '+',  label: 'projects delivered' },
              { end: 3,   suffix: '',   label: 'cloud platforms' },
              { end: 24,  suffix: '/7', label: 'support coverage' },
            ].map((s) => (
              <div key={s.label} className="p-8 text-center">
                <p className="font-mono font-bold text-3xl text-accent">
                  <CountUp end={s.end} suffix={s.suffix} />
                </p>
                <p className="font-mono text-xs text-fg-faint mt-2">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission + story */}
      <section className="grid-bg-fine border-b border-line py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-14">
          <AnimatedSection>
            <p className="font-mono text-[13px] text-fg-faint mb-2">// 01 — mission</p>
            <h2 className="font-display font-bold text-3xl tracking-tight mb-6">
              Why we exist<span className="text-accent">.</span>
            </h2>
            <div className="rounded-lg border border-line bg-ink-800/90 p-7">
              <p className="font-mono text-xs text-fg-faint mb-3">$ cat mission.txt</p>
              <p className="text-fg leading-relaxed">
                To empower organizations through innovative cloud computing and IT transformation strategies — delivering solutions that are secure, scalable, and aligned with business objectives, using industry-standard frameworks and best practices.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={100}>
            <p className="font-mono text-[13px] text-fg-faint mb-2">// 02 — story</p>
            <h2 className="font-display font-bold text-3xl tracking-tight mb-6">
              How we work<span className="text-accent">.</span>
            </h2>
            <div className="space-y-4 text-fg-muted leading-relaxed">
              <p>
                Founded in India, SMIYC works with organizations of every size — from fast-growing startups to established enterprises — helping them adopt cloud confidently.
              </p>
              <p>
                Our engagement model is deliberately flexible: a single specialist for a critical migration sprint, or a long-term embedded team running your infrastructure around the clock.
              </p>
              <p>
                Every engagement starts the same way: understand the business goal first, then apply the right framework, tools, and practices to get there — no over-engineering, no lock-in.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Values as env vars */}
      <section className="border-b border-line bg-ink-950 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-10">
            <p className="font-mono text-[13px] text-fg-faint mb-2">// 03 — values</p>
            <h2 className="font-display font-bold text-3xl tracking-tight">
              printenv | grep VALUES<span className="text-accent">_</span>
            </h2>
          </AnimatedSection>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => (
              <AnimatedSection key={v.key} delay={i * 70}>
                <div className="node-card h-full rounded-lg border border-line bg-ink-900 p-6 transition-colors hover:border-accent/40">
                  <p className="font-mono text-[13px] mb-3">
                    <span className="text-term-green">{v.key.toUpperCase()}</span>
                    <span className="text-fg-faint">=</span>
                    <span className="text-term-amber">true</span>
                  </p>
                  <p className="text-sm text-fg-muted leading-relaxed">{v.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Stack */}
      <section className="border-b border-line py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center font-mono text-xs text-fg-faint mb-6">// platforms &amp; tooling</p>
          <div className="flex flex-wrap justify-center gap-2.5 font-mono text-[13px]">
            {stack.map((t) => (
              <span key={t} className="rounded border border-line bg-ink-800 px-4 py-1.5 text-fg-muted hover:border-accent/50 hover:text-accent transition-colors cursor-default">
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center">
          <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight mb-4">
            Let&apos;s build something together<span className="text-accent">.</span>
          </h2>
          <p className="text-fg-muted mb-8">
            Starting your cloud journey or optimising an existing estate — either way, we&apos;re ready.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="btn-glow rounded bg-accent px-7 py-3.5 font-mono text-sm font-bold text-ink-950 hover:bg-accent/90"
            >
              $ get_in_touch
            </Link>
            <Link
              href="/services"
              className="rounded border border-line px-7 py-3.5 font-mono text-sm font-semibold text-fg hover:border-accent hover:text-accent transition-colors"
            >
              ls services/
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
