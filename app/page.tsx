import Link from 'next/link'
import CountUp from '@/components/CountUp'
import AnimatedSection from '@/components/AnimatedSection'
import RotatingWord from '@/components/RotatingWord'

const services = [
  {
    title: 'Microsoft Azure',
    tagline: 'Enterprise-grade cloud',
    desc: 'Azure CAF, Entra ID, and advanced infrastructure management for secure, compliant workloads.',
    color: 'bg-blue-50 hover:bg-blue-100 border-blue-100',
    badge: 'bg-blue-600',
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
    icon: 'M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4',
  },
  {
    title: 'Amazon Web Services',
    tagline: 'Scalable & cost-optimised',
    desc: 'Well-Architected Framework across all five pillars for resilience and efficiency.',
    color: 'bg-orange-50 hover:bg-orange-100 border-orange-100',
    badge: 'bg-orange-500',
    iconBg: 'bg-orange-100',
    iconColor: 'text-orange-600',
    icon: 'M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z',
  },
  {
    title: 'Google Cloud Platform',
    tagline: 'Multi-cloud & modern infra',
    desc: 'Anthos-powered multi-cloud strategies, GKE, and BigQuery-native data pipelines.',
    color: 'bg-green-50 hover:bg-green-100 border-green-100',
    badge: 'bg-green-600',
    iconBg: 'bg-green-100',
    iconColor: 'text-green-600',
    icon: 'M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z',
  },
  {
    title: 'IT Consulting',
    tagline: 'Expert guidance on-demand',
    desc: 'Experienced consultants for migrations, DevOps implementation, and operational support.',
    color: 'bg-purple-50 hover:bg-purple-100 border-purple-100',
    badge: 'bg-purple-600',
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600',
    icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z',
  },
]

const reasons = [
  {
    title: 'Framework-Driven Delivery',
    desc: 'Azure CAF, AWS Well-Architected, and Google Anthos baked into every engagement — no guesswork, just proven outcomes.',
    icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
    color: 'text-blue-500 bg-blue-50',
  },
  {
    title: 'Security by Design',
    desc: 'Enterprise-grade security controls, identity governance, and compliance posture management built from day one.',
    icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z',
    color: 'text-primary-500 bg-primary-50',
  },
  {
    title: 'Flexible Engagements',
    desc: 'Need a sprint specialist or a long-term embedded team? We adapt to your timeline, stack, and budget.',
    icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z',
    color: 'text-green-500 bg-green-50',
  },
  {
    title: '24/7 Support Coverage',
    desc: 'Round-the-clock monitoring and support so your infrastructure runs reliably across every time zone.',
    icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
    color: 'text-purple-500 bg-purple-50',
  },
]

const testimonials = [
  {
    quote: 'SMIYC migrated our on-prem SQL workloads to Azure in under six weeks with zero downtime. Their structured approach and clear communication made all the difference.',
    name: 'Rajiv Mehta',
    role: 'CTO, FinServe India',
    initials: 'RM',
    color: 'bg-blue-500',
  },
  {
    quote: 'The AWS optimisation engagement cut our cloud bill by 34% in the first quarter. Their FinOps expertise is genuinely world-class.',
    name: 'Sarah Williams',
    role: 'Head of Engineering, RetailTech UK',
    initials: 'SW',
    color: 'bg-primary-500',
  },
  {
    quote: 'We needed a GCP expert for a complex Anthos rollout. SMIYC delivered ahead of schedule and stayed on to support the ops team. Highly recommended.',
    name: 'Anand Krishnan',
    role: 'VP Infrastructure, EdTech Global',
    initials: 'AK',
    color: 'bg-green-600',
  },
]

const marqueeItems = [
  'Microsoft Azure', 'Amazon Web Services', 'Google Cloud', 'Terraform',
  'Python', 'PowerShell', 'Kubernetes', 'GitHub Actions', 'Azure DevOps',
  'Anthos', 'Entra ID', 'AWS CDK', 'BigQuery', 'Docker',
]

const cloudBars = [
  { name: 'Microsoft Azure', pct: 98, color: 'bg-blue-500' },
  { name: 'Amazon Web Services', pct: 95, color: 'bg-orange-500' },
  { name: 'Google Cloud Platform', pct: 99, color: 'bg-green-500' },
]

export default function HomePage() {
  return (
    <>
      {/* ── HERO ──────────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden min-h-[92vh] flex items-center pt-20"
        style={{ background: 'linear-gradient(135deg, #FFFBF7 0%, #FFF0E0 45%, #EEF4FF 100%)' }}
      >
        {/* Animated background blobs */}
        <div className="blob pointer-events-none absolute -top-32 -right-32 h-[560px] w-[560px] rounded-full bg-primary-100 opacity-50 blur-3xl" />
        <div className="blob-2 pointer-events-none absolute top-40 -left-40 h-[400px] w-[400px] rounded-full bg-blue-100 opacity-40 blur-3xl" />
        <div className="blob-3 pointer-events-none absolute bottom-0 right-1/3 h-[300px] w-[300px] rounded-full bg-purple-100 opacity-30 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24 w-full">
          <div className="grid lg:grid-cols-2 gap-14 items-center">

            {/* Left: copy */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-primary-100 border border-primary-200 px-4 py-1.5 mb-7">
                <span className="h-1.5 w-1.5 rounded-full bg-primary-500 animate-pulse" />
                <span className="text-xs font-semibold text-primary-700">Global IT Consulting & Cloud Solutions</span>
              </div>

              <h1 className="font-heading font-extrabold text-navy-900 text-5xl sm:text-6xl lg:text-7xl leading-[1.08] tracking-tight mb-6">
                Cloud<br />
                Solutions<br />
                for&nbsp;<RotatingWord /><br />
                Businesses
              </h1>

              <p className="text-gray-600 text-lg leading-relaxed mb-9 max-w-md">
                SMIYC delivers secure, scalable cloud infrastructure on Azure, AWS &amp; GCP — guided by expert consultants aligned to your business goals.
              </p>

              <div className="flex flex-wrap gap-4 mb-10">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-xl bg-primary-500 px-7 py-3.5 font-semibold text-white shadow-warm hover:bg-primary-600 btn-glow transition-all active:scale-95"
                >
                  Explore Services
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-navy-700 px-7 py-3.5 font-semibold text-navy-800 hover:bg-navy-900 hover:text-white hover:border-navy-900 transition-all"
                >
                  Talk to an Expert
                </Link>
              </div>

              <div className="flex items-center gap-3 flex-wrap">
                <div className="flex -space-x-2">
                  {['RM','SW','AK'].map((i, idx) => (
                    <div key={i} className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-white text-xs font-bold text-white ${['bg-blue-500','bg-primary-500','bg-green-600'][idx]}`}>{i}</div>
                  ))}
                </div>
                <p className="text-sm text-gray-500">
                  Trusted by <span className="font-semibold text-navy-800">50+ organizations</span> worldwide
                </p>
              </div>
            </div>

            {/* Right: dashboard card */}
            <div className="flex justify-center lg:justify-end">
              <div className="float-1 w-full max-w-sm rounded-2xl bg-white shadow-2xl border border-warm-200 overflow-hidden">
                {/* Card header */}
                <div className="bg-navy-900 px-5 py-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-2.5 w-2.5 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-white font-semibold text-sm">Cloud Infrastructure</span>
                  </div>
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                </div>

                {/* Uptime bars */}
                <div className="p-5 space-y-4">
                  {cloudBars.map(({ name, pct, color }) => (
                    <div key={name}>
                      <div className="flex justify-between text-xs mb-1.5">
                        <span className="font-semibold text-navy-800">{name}</span>
                        <span className="text-gray-500 font-medium">{pct}% uptime</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className={`h-2 ${color} rounded-full bar-fill`}
                          style={{ width: `${pct}%`, animationDelay: '0.3s' }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Stats row */}
                <div className="border-t border-warm-100 grid grid-cols-2 divide-x divide-warm-100">
                  <div className="bg-green-50 p-4">
                    <p className="font-heading font-extrabold text-green-700 text-2xl">50+</p>
                    <p className="text-xs text-green-600 font-medium mt-0.5">Clients Served</p>
                  </div>
                  <div className="bg-orange-50 p-4">
                    <p className="font-heading font-extrabold text-orange-700 text-2xl">100+</p>
                    <p className="text-xs text-orange-600 font-medium mt-0.5">Projects Done</p>
                  </div>
                </div>

                {/* Footer */}
                <div className="px-5 py-3 bg-warm-50 flex items-center justify-between text-xs text-gray-500">
                  <span>admin@smiyc.tech</span>
                  <span className="flex items-center gap-1 text-green-600 font-medium">
                    <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
                    All systems operational
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce">
          <span className="text-xs text-gray-400 font-medium">Scroll</span>
          <svg className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* ── MARQUEE ───────────────────────────────────────────────── */}
      <div className="bg-navy-900 py-4 overflow-hidden border-y border-navy-800">
        <div className="flex w-max marquee-track gap-8">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="flex items-center gap-2 text-sm font-semibold text-gray-300 whitespace-nowrap">
              <span className="h-1.5 w-1.5 rounded-full bg-primary-400" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ── STATS ─────────────────────────────────────────────────── */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { end: 50,  suffix: '+', label: 'Satisfied Clients',  sub: 'Across industries', color: 'text-blue-600',   bg: 'bg-blue-50',    icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z' },
              { end: 100, suffix: '+', label: 'Projects Completed', sub: 'On time & on budget', color: 'text-primary-500', bg: 'bg-primary-50', icon: 'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z' },
              { end: 3,   suffix: '',  label: 'Cloud Platforms',   sub: 'Azure · AWS · GCP',  color: 'text-green-600',  bg: 'bg-green-50',   icon: 'M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z' },
              { end: 24,  suffix: '/7', label: 'Support Coverage', sub: 'Always-on monitoring', color: 'text-purple-600', bg: 'bg-purple-50',  icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
            ].map((s, i) => (
              <AnimatedSection key={s.label} delay={i * 80}>
                <div className="rounded-2xl bg-white border border-warm-200 shadow-sm card-hover p-6 text-center">
                  <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${s.bg} mb-4`}>
                    <svg className={`h-6 w-6 ${s.color}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d={s.icon} />
                    </svg>
                  </div>
                  <p className={`font-heading font-extrabold text-3xl ${s.color} mb-1`}>
                    <CountUp end={s.end} suffix={s.suffix} />
                  </p>
                  <p className="font-semibold text-navy-900 text-sm">{s.label}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{s.sub}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ──────────────────────────────────────────────── */}
      <section className="py-20 lg:py-24 bg-warm-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary-500">What We Do</span>
            <h2 className="mt-2 font-heading font-extrabold text-navy-900 text-3xl sm:text-4xl">
              End-to-End Cloud &amp; IT Services
            </h2>
            <p className="mt-4 text-gray-500 max-w-2xl mx-auto">
              From initial cloud adoption to daily operations — every engagement is framework-driven and security-first.
            </p>
          </AnimatedSection>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((svc, i) => (
              <AnimatedSection key={svc.title} delay={i * 80}>
                <div className={`gradient-border rounded-2xl border ${svc.color} p-6 h-full card-hover cursor-default group`}>
                  <div className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${svc.iconBg} mb-4 group-hover:scale-110 transition-transform`}>
                    <svg className={`h-5 w-5 ${svc.iconColor}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d={svc.icon} />
                    </svg>
                  </div>
                  <span className={`inline-block h-1 w-8 rounded-full ${svc.badge} mb-3`} />
                  <h3 className="font-heading font-bold text-navy-900 text-base mb-1">{svc.title}</h3>
                  <p className="text-xs font-semibold text-gray-400 mb-3 uppercase tracking-wide">{svc.tagline}</p>
                  <p className="text-sm text-gray-600 leading-relaxed">{svc.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-xl bg-navy-800 px-7 py-3 font-semibold text-white hover:bg-navy-900 transition-colors card-hover"
            >
              View All Services
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ── WHY SMIYC ─────────────────────────────────────────────── */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary-500">Why Choose Us</span>
            <h2 className="mt-2 font-heading font-extrabold text-navy-900 text-3xl sm:text-4xl">
              Built Different, Delivered Better
            </h2>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {reasons.map((r, i) => (
              <AnimatedSection key={r.title} delay={i * 100}>
                <div className="rounded-2xl border border-warm-200 bg-warm-50 p-6 h-full card-hover group">
                  <div className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${r.color} mb-4 group-hover:scale-110 transition-transform`}>
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d={r.icon} />
                    </svg>
                  </div>
                  <h3 className="font-heading font-bold text-navy-900 text-base mb-2">{r.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{r.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ──────────────────────────────────────────── */}
      <section className="py-20 lg:py-24 bg-warm-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary-500">Client Stories</span>
            <h2 className="mt-2 font-heading font-extrabold text-navy-900 text-3xl sm:text-4xl">
              Trusted by Teams Worldwide
            </h2>
          </AnimatedSection>

          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <AnimatedSection key={t.name} delay={i * 100} direction="up">
                <div className="rounded-2xl bg-white border border-warm-200 shadow-sm p-7 h-full card-hover flex flex-col">
                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <svg key={j} className="h-4 w-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-gray-700 leading-relaxed italic flex-1 mb-6">&ldquo;{t.quote}&rdquo;</p>
                  <div className="flex items-center gap-3">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-full ${t.color} text-xs font-bold text-white shrink-0`}>
                      {t.initials}
                    </div>
                    <div>
                      <p className="font-semibold text-navy-900 text-sm">{t.name}</p>
                      <p className="text-xs text-gray-500">{t.role}</p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ────────────────────────────────────────────── */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div
              className="relative overflow-hidden rounded-3xl p-10 lg:p-16 text-center"
              style={{ background: 'linear-gradient(135deg, #1E4D8C 0%, #0E2A52 60%, #1B1B2E 100%)' }}
            >
              {/* Decorative blobs inside card */}
              <div className="pointer-events-none absolute -top-16 -right-16 h-64 w-64 rounded-full bg-primary-500 opacity-10 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-blue-400 opacity-10 blur-3xl" />

              <span className="relative inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold text-white/80 mb-6">
                <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" />
                Available for new engagements
              </span>

              <h2 className="relative font-heading font-extrabold text-white text-3xl sm:text-4xl lg:text-5xl mb-5 leading-tight">
                Ready to Transform<br />Your Infrastructure?
              </h2>
              <p className="relative text-white/70 text-lg mb-9 max-w-xl mx-auto leading-relaxed">
                Let&apos;s build something secure, scalable, and perfectly aligned with your goals — together.
              </p>
              <div className="relative flex flex-wrap justify-center gap-4">
                <Link
                  href="/contact"
                  className="rounded-xl bg-primary-500 px-8 py-3.5 font-semibold text-white hover:bg-primary-400 btn-glow transition-all active:scale-95"
                >
                  Start a Conversation
                </Link>
                <Link
                  href="/services"
                  className="rounded-xl border-2 border-white/30 px-8 py-3.5 font-semibold text-white hover:bg-white/10 transition-all"
                >
                  Browse Services
                </Link>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
