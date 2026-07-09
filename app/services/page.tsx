import type { Metadata } from 'next'
import Link from 'next/link'
import AnimatedSection from '@/components/AnimatedSection'
import ServiceTabs from '@/components/ServiceTabs'

export const metadata: Metadata = {
  title: 'Services',
  description: 'SMIYC cloud and IT consulting services — Azure, AWS, GCP, migration, automation, and expert consulting.',
}

const consulting = [
  {
    title: 'IT Consulting & Staff Augmentation',
    file: 'consulting.yaml',
    led: 'bg-term-cyan',
    accent: 'text-term-cyan',
    groups: [
      ['short_term', ['cloud migrations & cutovers', 'system upgrades', 'devops implementation', 'cloud-native re-architecture']],
      ['long_term', ['infrastructure & cloud ops', 'application support', 'noc & service desk', 'security operations']],
    ] as [string, string[]][],
  },
  {
    title: 'Migration & Cloud Adoption',
    file: 'migration.yaml',
    led: 'bg-term-amber',
    accent: 'text-term-amber',
    groups: [
      ['discovery', ['cloud readiness assessments', 'on-prem lift & shift', 'database migrations', 'app modernisation']],
      ['programmes', ['multi-phase migrations', 'data centre exit', 'hybrid cloud management', 'cloud centre of excellence']],
    ] as [string, string[]][],
  },
  {
    title: 'Scripting, Automation & DevOps',
    file: 'automation.yaml',
    led: 'bg-term-green',
    accent: 'text-term-green',
    groups: [
      ['build', ['python & powershell scripting', 'iac (terraform / bicep)', 'ci-cd pipeline setup', 'workflow automation / rpa']],
      ['operate', ['devops culture & toolchain', 'platform engineering', 'gitops implementation', 'observability maturity']],
    ] as [string, string[]][],
  },
]

export default function ServicesPage() {
  return (
    <>
      {/* Header */}
      <section className="grid-bg relative border-b border-line pt-28 pb-14 lg:pt-36 lg:pb-18">
        <div className="pointer-events-none absolute top-0 left-1/2 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-accent/5 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-[13px] text-fg-muted mb-4">
            <span className="text-accent">$</span> ls ~/services
          </p>
          <h1 className="font-display font-bold text-4xl sm:text-5xl tracking-tight mb-5">
            Everything we ship<span className="text-accent">.</span>
          </h1>
          <p className="text-fg-muted text-lg leading-relaxed max-w-2xl">
            Framework-driven, security-first, and tailored to your environment — from first assessment to daily operations.
          </p>
        </div>
      </section>

      {/* Cloud platform tabs */}
      <section className="border-b border-line py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-8">
            <p className="font-mono text-[13px] text-fg-faint mb-2">// 01 — cloud_platforms</p>
            <h2 className="font-display font-bold text-2xl tracking-tight">Platform expertise</h2>
          </AnimatedSection>
          <ServiceTabs />
        </div>
      </section>

      {/* Consulting services */}
      <section className="grid-bg-fine border-b border-line py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-8">
            <p className="font-mono text-[13px] text-fg-faint mb-2">// 02 — consulting_delivery</p>
            <h2 className="font-display font-bold text-2xl tracking-tight">Consulting &amp; delivery</h2>
          </AnimatedSection>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {consulting.map((svc, i) => (
              <AnimatedSection key={svc.title} delay={i * 90}>
                <div className="node-card crosshair relative h-full rounded-lg border border-line bg-ink-800/90 p-6 transition-colors hover:border-accent/40">
                  <div className="mb-5 flex items-center justify-between font-mono text-xs">
                    <span className="text-fg-faint">{svc.file}</span>
                    <span className={`led h-2 w-2 rounded-full ${svc.led}`} />
                  </div>
                  <h3 className="font-display font-bold text-lg mb-5">{svc.title}</h3>
                  <div className="space-y-5 font-mono text-[13px]">
                    {svc.groups.map(([key, items]) => (
                      <div key={key}>
                        <p className={`mb-2 ${svc.accent}`}>{key}:</p>
                        <ul className="space-y-1.5">
                          {items.map((item) => (
                            <li key={item} className="text-fg-muted">
                              <span className="text-fg-faint">  - </span>{item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center">
          <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight mb-4">
            Unsure which service fits<span className="text-accent">?</span>
          </h2>
          <p className="text-fg-muted mb-8">
            We&apos;ll review your current environment and recommend the shortest path — no obligation.
          </p>
          <Link
            href="/contact"
            className="btn-glow inline-flex items-center gap-2 rounded bg-accent px-7 py-3.5 font-mono text-sm font-bold text-ink-950 hover:bg-accent/90"
          >
            $ book_free_consult →
          </Link>
        </div>
      </section>
    </>
  )
}
