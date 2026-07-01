import type { Metadata } from 'next'
import Link from 'next/link'
import AnimatedSection from '@/components/AnimatedSection'
import ServiceTabs from '@/components/ServiceTabs'

export const metadata: Metadata = {
  title: 'Services',
  description: 'SMIYC cloud and IT consulting services — Azure, AWS, GCP, migration, automation, and expert consulting.',
}

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative overflow-hidden pt-32 pb-16 lg:pt-40 lg:pb-20"
        style={{ background: 'linear-gradient(135deg, #FFFBF7 0%, #FFF0E0 50%, #EEF4FF 100%)' }}
      >
        <div className="blob pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-primary-100 opacity-40 blur-3xl" />
        <div className="blob-2 pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-blue-100 opacity-30 blur-3xl" />

        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary-100 border border-primary-200 px-4 py-1.5 text-xs font-semibold text-primary-700 mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-primary-500" />
            Our Services
          </span>
          <h1 className="font-heading font-extrabold text-navy-900 text-4xl sm:text-5xl lg:text-6xl leading-tight mb-5">
            Cloud &amp; IT Solutions<br />
            <span className="text-gradient">Built to Last</span>
          </h1>
          <p className="text-gray-600 text-lg leading-relaxed max-w-2xl mx-auto">
            Every engagement is framework-driven, security-first, and tailored to your specific needs — from day one to day-to-day operations.
          </p>
        </div>
      </section>

      {/* Interactive cloud platform tabs */}
      <section className="py-16 lg:py-20 bg-warm-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-10">
            <h2 className="font-heading font-bold text-navy-900 text-2xl">Cloud Platform Expertise</h2>
            <p className="text-gray-500 mt-1 text-sm">Select a platform to explore our capabilities.</p>
          </AnimatedSection>
          <ServiceTabs />
        </div>
      </section>

      {/* Consulting services grid */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-10">
            <h2 className="font-heading font-bold text-navy-900 text-2xl">Consulting &amp; Delivery Services</h2>
          </AnimatedSection>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: 'IT Consulting & Staff Augmentation',
                icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z',
                color: 'bg-purple-50 border-purple-100',
                iconBg: 'bg-purple-100 text-purple-600',
                items: [
                  ['Short-term', ['Cloud migrations & cutovers', 'System upgrades', 'DevOps implementation', 'Cloud-native re-architecture']],
                  ['Long-term', ['Infrastructure & cloud ops', 'Application support', 'NOC & service desk', 'Security operations']],
                ] as [string, string[]][],
              },
              {
                title: 'Migration & Cloud Adoption',
                icon: 'M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4',
                color: 'bg-amber-50 border-amber-100',
                iconBg: 'bg-amber-100 text-amber-600',
                items: [
                  ['Discovery', ['Cloud readiness assessments', 'On-prem to cloud lift & shift', 'Database migrations', 'App modernisation']],
                  ['Programmes', ['Multi-phase migrations', 'Data centre exit', 'Hybrid cloud mgmt', 'Cloud centre of excellence']],
                ] as [string, string[]][],
              },
              {
                title: 'Scripting, Automation & DevOps',
                icon: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4',
                color: 'bg-teal-50 border-teal-100',
                iconBg: 'bg-teal-100 text-teal-600',
                items: [
                  ['Build', ['Python & PowerShell scripting', 'IaC (Terraform / Bicep)', 'CI/CD pipeline setup', 'Workflow automation / RPA']],
                  ['Operate', ['DevOps culture & toolchain', 'Platform engineering', 'GitOps implementation', 'Observability maturity']],
                ] as [string, string[]][],
              },
            ].map((svc, i) => (
              <AnimatedSection key={svc.title} delay={i * 100}>
                <div className={`rounded-2xl border ${svc.color} p-6 h-full card-hover`}>
                  <div className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${svc.iconBg} mb-4`}>
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d={svc.icon} />
                    </svg>
                  </div>
                  <h3 className="font-heading font-bold text-navy-900 text-base mb-5">{svc.title}</h3>
                  <div className="space-y-5">
                    {svc.items.map(([heading, bullets]) => (
                      <div key={heading}>
                        <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">{heading}</p>
                        <ul className="space-y-1.5">
                          {bullets.map((b: string) => (
                            <li key={b} className="flex items-start gap-2 text-sm text-gray-600">
                              <svg className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                              </svg>
                              {b}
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
      <section className="py-14 bg-warm-50">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center">
          <h2 className="font-heading font-bold text-navy-900 text-2xl sm:text-3xl mb-4">
            Not sure where to start?
          </h2>
          <p className="text-gray-500 mb-7">
            Our team will walk through your current environment and suggest the best path forward — no obligation.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-primary-500 px-7 py-3.5 font-semibold text-white shadow-warm hover:bg-primary-600 btn-glow transition-all"
          >
            Book a Free Consultation
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  )
}
