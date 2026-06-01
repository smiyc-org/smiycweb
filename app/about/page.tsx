import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn about SMIYC Private Limited — a global IT consulting and cloud solutions provider based in India, committed to empowering organizations through technology.',
}

const values = [
  {
    title: 'Client-First',
    description: 'Every solution is designed around your specific goals, constraints, and future growth — not a generic template.',
    icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z',
  },
  {
    title: 'Framework-Driven',
    description: 'We follow industry-proven frameworks — Azure CAF, AWS Well-Architected, Google Anthos — for repeatable, high-quality outcomes.',
    icon: 'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z',
  },
  {
    title: 'Security First',
    description: 'Security is never an afterthought. It is embedded into every architecture decision, policy, and process we implement.',
    icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
  },
  {
    title: 'Transparent Partnership',
    description: 'We communicate clearly, set realistic expectations, and keep you informed at every stage of the engagement.',
    icon: 'M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z',
  },
  {
    title: 'Continuous Improvement',
    description: 'The cloud evolves quickly. We stay current with certifications, new services, and best practices so you don\'t have to.',
    icon: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15',
  },
  {
    title: 'Global Reach',
    description: 'Based in India with a globally distributed team, we deliver flexible support across time zones to meet your operational needs.',
    icon: 'M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  },
]

const platforms = ['Microsoft Azure', 'Amazon Web Services', 'Google Cloud Platform', 'Terraform', 'Python', 'PowerShell', 'Kubernetes', 'GitHub Actions']

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section
        className="pt-32 pb-16 lg:pt-40 lg:pb-20"
        style={{ background: 'linear-gradient(135deg, #FFFBF7 0%, #FFF0E0 50%, #EEF4FF 100%)' }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-primary-500">About SMIYC</span>
            <h1 className="mt-2 font-heading font-extrabold text-navy-900 text-4xl sm:text-5xl leading-tight">
              Empowering Organizations<br />
              <span className="text-gradient">Through the Cloud</span>
            </h1>
            <p className="mt-5 text-gray-600 text-lg leading-relaxed">
              SMIYC Private Limited is a global IT consulting and cloud solutions provider — dedicated to helping organizations unlock the full potential of cloud technology through secure, scalable, and strategically aligned infrastructure.
            </p>
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Satisfied Clients', value: '50+', sub: 'Across industries' },
              { label: 'Projects Delivered', value: '100+', sub: 'End-to-end' },
              { label: 'Cloud Platforms', value: '3', sub: 'Azure · AWS · GCP' },
              { label: 'Support Hours', value: '24/7', sub: 'Always available' },
            ].map((s) => (
              <div key={s.label} className="rounded-2xl bg-white border border-warm-200 shadow-card p-5">
                <p className="font-heading font-extrabold text-primary-500 text-2xl">{s.value}</p>
                <p className="font-semibold text-navy-900 text-sm mt-0.5">{s.label}</p>
                <p className="text-xs text-gray-400 mt-0.5">{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-14 items-center">
          <div
            className="rounded-3xl p-10 text-white"
            style={{ background: 'linear-gradient(135deg, #1E4D8C 0%, #0E2A52 100%)' }}
          >
            <svg className="h-10 w-10 text-primary-400 mb-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <h2 className="font-heading font-bold text-2xl mb-4">Our Mission</h2>
            <p className="text-gray-300 leading-relaxed">
              To empower organizations through innovative cloud computing and IT transformation strategies, delivering solutions that are secure, scalable, and aligned with business objectives — using industry-standard frameworks and best practices.
            </p>
          </div>

          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-primary-500">Who We Are</span>
            <h2 className="mt-2 font-heading font-bold text-navy-900 text-3xl mb-5">
              A Global Team with Deep Cloud Expertise
            </h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Founded and headquartered in India, SMIYC Private Limited brings together cloud architects, DevOps engineers, and IT consultants with hands-on experience across the three major hyperscalers: Microsoft Azure, Amazon Web Services, and Google Cloud Platform.
              </p>
              <p>
                We work with organizations of all sizes — from fast-growing startups to established enterprises — helping them adopt cloud technology confidently and efficiently. Our consulting model is flexible, offering both short-term project specialists and long-term embedded support teams.
              </p>
              <p>
                What sets us apart is our commitment to doing things right: every engagement starts with understanding your business goals and applying the most appropriate frameworks, tools, and practices to deliver lasting outcomes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-24 bg-warm-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary-500">Our Values</span>
            <h2 className="mt-2 font-heading font-bold text-navy-900 text-3xl sm:text-4xl">
              What We Stand For
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl bg-white border border-warm-200 p-6 shadow-sm hover:shadow-card transition-shadow">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 mb-4">
                  <svg className="h-5 w-5 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={v.icon} />
                  </svg>
                </div>
                <h3 className="font-heading font-semibold text-navy-900 text-base mb-2">{v.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="py-14 bg-white border-y border-warm-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-semibold uppercase tracking-widest text-gray-400 mb-7">
            Platforms &amp; Technologies
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {platforms.map((p) => (
              <span
                key={p}
                className="rounded-xl bg-warm-50 border border-warm-200 px-4 py-2 text-sm font-semibold text-navy-800"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-warm-50">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center">
          <h2 className="font-heading font-bold text-navy-900 text-2xl sm:text-3xl mb-4">
            Let&apos;s Build Something Together
          </h2>
          <p className="text-gray-600 mb-7">
            Whether you&apos;re just starting your cloud journey or optimising an existing environment, our team is ready to help.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-primary-500 px-7 py-3 font-semibold text-white shadow-warm hover:bg-primary-600 transition-colors"
            >
              Get in Touch
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-navy-700 px-7 py-3 font-semibold text-navy-800 hover:bg-navy-700 hover:text-white transition-all"
            >
              Our Services
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
