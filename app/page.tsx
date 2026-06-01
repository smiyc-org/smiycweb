import Link from 'next/link'

const stats = [
  { value: '50+',  label: 'Satisfied Clients',    icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z' },
  { value: '100+', label: 'Projects Completed',   icon: 'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z' },
  { value: '3',    label: 'Cloud Platforms',      icon: 'M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z' },
  { value: '24/7', label: 'Support Coverage',     icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
]

const services = [
  {
    title: 'Microsoft Azure',
    tagline: 'Enterprise-grade cloud infrastructure',
    description:
      'Leverage Azure CAF, Entra ID, and advanced infrastructure management for secure, compliant workloads.',
    color:  'bg-blue-50',
    badge:  'bg-blue-100 text-blue-700',
    accent: 'text-blue-600',
    icon: 'M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4',
  },
  {
    title: 'Amazon Web Services',
    tagline: 'Scalable, cost-optimised solutions',
    description:
      'Well-Architected Framework implementations tailored for resilience, cost efficiency, and rapid scaling.',
    color:  'bg-orange-50',
    badge:  'bg-orange-100 text-orange-700',
    accent: 'text-orange-600',
    icon: 'M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z',
  },
  {
    title: 'Google Cloud Platform',
    tagline: 'Modern multi-cloud integration',
    description:
      'Anthos-powered multi-cloud strategies, GCP-native services, and modern containerised workloads.',
    color:  'bg-green-50',
    badge:  'bg-green-100 text-green-700',
    accent: 'text-green-600',
    icon: 'M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z',
  },
  {
    title: 'IT Consulting',
    tagline: 'Expert guidance on-demand',
    description:
      'Experienced consultants for migrations, DevOps, and ongoing operational support — short or long-term.',
    color:  'bg-purple-50',
    badge:  'bg-purple-100 text-purple-700',
    accent: 'text-purple-600',
    icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z',
  },
]

const reasons = [
  {
    title: 'Framework-Driven Delivery',
    description:
      'Every project follows industry-standard frameworks — Azure CAF, AWS Well-Architected, and Google Anthos — ensuring predictable, high-quality outcomes.',
    icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
  },
  {
    title: 'Secure & Scalable by Design',
    description:
      'Security and scalability are built in from day one — not bolted on. Our solutions grow with your business without compromise.',
    icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z',
  },
  {
    title: 'Flexible Engagement Models',
    description:
      'Whether you need a specialist for a critical migration or long-term infrastructure management, we adapt to your timeline and budget.',
    icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z',
  },
]

const platforms = [
  { name: 'Microsoft Azure',  short: 'Azure' },
  { name: 'Amazon Web Services', short: 'AWS' },
  { name: 'Google Cloud',     short: 'GCP' },
  { name: 'Python',           short: 'Python' },
  { name: 'PowerShell',       short: 'PS' },
  { name: 'Terraform',        short: 'TF' },
]

export default function HomePage() {
  return (
    <>
      {/* ─── HERO ─────────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-28"
        style={{ background: 'linear-gradient(135deg, #FFFBF7 0%, #FFF0E0 45%, #EEF4FF 100%)' }}
      >
        {/* Decorative blobs */}
        <div className="pointer-events-none absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-primary-100 opacity-40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-blue-100 opacity-30 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Left: copy */}
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-primary-100 px-4 py-1.5 text-xs font-semibold text-primary-600 mb-6">
                <span className="h-1.5 w-1.5 rounded-full bg-primary-500 animate-pulse" />
                Global IT Consulting & Cloud Solutions
              </span>

              <h1 className="font-heading font-extrabold text-navy-900 text-4xl sm:text-5xl lg:text-6xl leading-tight mb-6">
                Cloud Solutions<br />
                for{' '}
                <span className="text-gradient">Modern</span>
                <br />Businesses
              </h1>

              <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-lg">
                SMIYC empowers organizations with secure, scalable cloud infrastructure on Azure, AWS &amp; GCP — delivered by expert consultants aligned to your goals.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-xl bg-primary-500 px-6 py-3 font-semibold text-white shadow-warm hover:bg-primary-600 transition-all hover:scale-105"
                >
                  Explore Services
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-navy-700 px-6 py-3 font-semibold text-navy-800 hover:bg-navy-700 hover:text-white transition-all"
                >
                  Talk to an Expert
                </Link>
              </div>

              {/* Trust badges */}
              <div className="mt-10 flex items-center gap-3 flex-wrap">
                <span className="text-xs text-gray-500 font-medium">Trusted on:</span>
                {['Azure', 'AWS', 'GCP'].map((p) => (
                  <span key={p} className="rounded-full bg-white border border-warm-200 px-3 py-1 text-xs font-semibold text-navy-700 shadow-sm">
                    {p}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: floating stat cards */}
            <div className="relative flex items-center justify-center lg:justify-end">
              <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl bg-white p-5 shadow-card border border-warm-200 flex flex-col gap-1 hover:shadow-warm transition-shadow"
                  >
                    <svg className="h-5 w-5 text-primary-500 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d={stat.icon} />
                    </svg>
                    <p className="font-heading font-extrabold text-navy-900 text-2xl">{stat.value}</p>
                    <p className="text-xs text-gray-500 leading-snug">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SERVICES OVERVIEW ────────────────────────────────────── */}
      <section className="py-20 lg:py-24 bg-warm-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary-500">What We Do</span>
            <h2 className="mt-2 font-heading font-bold text-navy-900 text-3xl sm:text-4xl">
              End-to-End Cloud & IT Services
            </h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              From cloud adoption to day-to-day operations, we deliver solutions that scale with your ambitions.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((svc) => (
              <div
                key={svc.title}
                className={`rounded-2xl ${svc.color} p-6 border border-white hover:shadow-card transition-all hover:-translate-y-1 group`}
              >
                <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${svc.badge} mb-4`}>
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={svc.icon} />
                  </svg>
                </div>
                <h3 className="font-heading font-semibold text-navy-900 text-base mb-1">{svc.title}</h3>
                <p className={`text-xs font-medium mb-3 ${svc.accent}`}>{svc.tagline}</p>
                <p className="text-sm text-gray-600 leading-relaxed">{svc.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-xl bg-navy-800 px-6 py-3 font-semibold text-white hover:bg-navy-900 transition-colors"
            >
              View All Services
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── WHY SMIYC ────────────────────────────────────────────── */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-primary-500">Why Choose Us</span>
              <h2 className="mt-2 font-heading font-bold text-navy-900 text-3xl sm:text-4xl leading-snug">
                The SMIYC Difference
              </h2>
              <p className="mt-4 text-gray-600 leading-relaxed">
                We combine deep technical expertise with a genuine partnership approach — your success is our benchmark.
              </p>

              <div className="mt-8 space-y-6">
                {reasons.map((r) => (
                  <div key={r.title} className="flex gap-4">
                    <div className="shrink-0 flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50">
                      <svg className="h-5 w-5 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                        <path strokeLinecap="round" strokeLinejoin="round" d={r.icon} />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-navy-900 text-base">{r.title}</h3>
                      <p className="mt-1 text-sm text-gray-600 leading-relaxed">{r.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: visual accent */}
            <div className="rounded-3xl overflow-hidden bg-gradient-to-br from-navy-900 to-navy-700 p-8 text-white">
              <p className="font-heading font-bold text-2xl mb-6">Our Numbers</p>
              <div className="grid grid-cols-2 gap-5">
                {stats.map((s) => (
                  <div key={s.label} className="rounded-2xl bg-white/10 p-5">
                    <p className="font-heading font-extrabold text-3xl text-primary-400">{s.value}</p>
                    <p className="mt-1 text-sm text-gray-300">{s.label}</p>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-sm text-gray-400 italic">
                "Delivering cloud transformation that organizations can trust."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── TECH STACK ───────────────────────────────────────────── */}
      <section className="py-14 bg-warm-100 border-y border-warm-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-semibold uppercase tracking-widest text-gray-400 mb-7">
            Technologies We Work With
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {platforms.map((p) => (
              <span
                key={p.name}
                className="rounded-xl bg-white border border-warm-200 px-5 py-2.5 text-sm font-semibold text-navy-800 shadow-sm hover:shadow-card hover:border-primary-200 transition-all cursor-default"
              >
                {p.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA BANNER ───────────────────────────────────────────── */}
      <section className="py-20 lg:py-24 bg-warm-50">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div
            className="rounded-3xl p-10 lg:p-14 text-center"
            style={{ background: 'linear-gradient(135deg, #F4622A 0%, #C44E20 100%)' }}
          >
            <h2 className="font-heading font-extrabold text-white text-3xl sm:text-4xl mb-4">
              Ready to Transform Your IT Infrastructure?
            </h2>
            <p className="text-white/85 text-lg mb-8 max-w-xl mx-auto">
              Let&apos;s build something secure, scalable, and aligned with your business goals — together.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="rounded-xl bg-white px-7 py-3 font-semibold text-primary-600 hover:bg-warm-100 transition-colors shadow-lg"
              >
                Start a Conversation
              </Link>
              <Link
                href="/services"
                className="rounded-xl border-2 border-white/60 px-7 py-3 font-semibold text-white hover:bg-white/10 transition-colors"
              >
                Browse Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
