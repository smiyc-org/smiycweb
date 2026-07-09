import Link from 'next/link'
import Terminal from '@/components/Terminal'
import CountUp from '@/components/CountUp'
import AnimatedSection from '@/components/AnimatedSection'

const nodes = [
  {
    id: 'node/azure',
    title: 'Microsoft Azure',
    desc: 'Landing zones, Entra ID identity, and CAF-aligned governance for enterprise workloads.',
    tags: ['CAF', 'Entra ID', 'AKS'],
    led: 'bg-term-blue',
    text: 'text-term-blue',
  },
  {
    id: 'node/aws',
    title: 'Amazon Web Services',
    desc: 'Well-Architected environments tuned for resilience, performance, and cost efficiency.',
    tags: ['Well-Architected', 'EKS', 'FinOps'],
    led: 'bg-term-amber',
    text: 'text-term-amber',
  },
  {
    id: 'node/gcp',
    title: 'Google Cloud Platform',
    desc: 'GKE, Anthos multi-cloud, and BigQuery-native data platforms for modern teams.',
    tags: ['Anthos', 'GKE', 'BigQuery'],
    led: 'bg-term-green',
    text: 'text-term-green',
  },
  {
    id: 'node/consulting',
    title: 'IT Consulting',
    desc: 'Embedded specialists for migrations, DevOps, and long-term operations support.',
    tags: ['Migrations', 'DevOps', 'Ops'],
    led: 'bg-term-cyan',
    text: 'text-term-cyan',
  },
]

const pipeline = [
  {
    step: '01',
    cmd: 'assess',
    title: 'Discover & Assess',
    desc: 'We map your current estate — workloads, dependencies, costs, risks — and produce a clear readiness report.',
  },
  {
    step: '02',
    cmd: 'plan',
    title: 'Architect & Plan',
    desc: 'Framework-driven design: Azure CAF, AWS Well-Architected, or Anthos — matched to your goals and budget.',
  },
  {
    step: '03',
    cmd: 'deploy',
    title: 'Build & Migrate',
    desc: 'Infrastructure-as-Code delivery with staged cutovers, tested rollbacks, and zero-surprise go-lives.',
  },
  {
    step: '04',
    cmd: 'operate',
    title: 'Run & Optimise',
    desc: '24/7 operations, cost governance, and continuous improvement — we stay until it runs itself.',
  },
]

const logs = [
  {
    time: '2025-11-04 09:12:44',
    level: 'MIGRATION',
    quote: 'SMIYC migrated our on-prem SQL workloads to Azure in under six weeks with zero downtime. Their structured approach made all the difference.',
    name: 'Rajiv Mehta',
    role: 'CTO — FinServe India',
  },
  {
    time: '2026-01-19 14:03:02',
    level: 'FINOPS',
    quote: 'The AWS optimisation engagement cut our cloud bill by 34% in the first quarter. Their FinOps expertise is genuinely world-class.',
    name: 'Sarah Williams',
    role: 'Head of Engineering — RetailTech UK',
  },
  {
    time: '2026-04-27 11:40:19',
    level: 'PLATFORM',
    quote: 'We needed a GCP expert for a complex Anthos rollout. SMIYC delivered ahead of schedule and stayed on to support the ops team.',
    name: 'Anand Krishnan',
    role: 'VP Infrastructure — EdTech Global',
  },
]

const ticker = [
  'terraform', 'kubernetes', 'python', 'powershell', 'github-actions',
  'azure-devops', 'anthos', 'entra-id', 'aws-cdk', 'bigquery', 'docker', 'bicep',
]

export default function HomePage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="grid-bg relative overflow-hidden border-b border-line pt-28 pb-16 lg:pt-36 lg:pb-24">
        {/* accent glow */}
        <div className="pointer-events-none absolute top-0 left-1/2 h-[480px] w-[800px] -translate-x-1/2 rounded-full bg-accent/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-center">

            {/* Left: copy */}
            <div>
              <p className="font-mono text-[13px] text-fg-muted mb-6">
                <span className="text-accent">$</span> whoami
                <span className="block mt-1 text-fg-faint">
                  &gt; global IT consulting · cloud solutions · est. India
                </span>
              </p>

              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.1] tracking-tight mb-6">
                Cloud infrastructure,
                <br />
                <span className="text-accent">engineered</span> —
                <br />
                not improvised.
              </h1>

              <p className="text-fg-muted text-lg leading-relaxed mb-9 max-w-md">
                SMIYC designs, builds, and runs secure cloud systems on Azure, AWS &amp; GCP — with the discipline of industry-standard frameworks behind every decision.
              </p>

              <div className="flex flex-wrap gap-4 mb-10">
                <Link
                  href="/contact"
                  className="btn-glow inline-flex items-center gap-2 rounded bg-accent px-6 py-3 font-mono text-sm font-bold text-ink-950 hover:bg-accent/90"
                >
                  $ start_project
                  <span aria-hidden>→</span>
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded border border-line px-6 py-3 font-mono text-sm font-semibold text-fg hover:border-accent hover:text-accent transition-colors"
                >
                  view services
                </Link>
              </div>

              {/* Inline metrics */}
              <div className="flex gap-8 font-mono text-sm">
                <div>
                  <p className="text-2xl font-bold text-fg"><CountUp end={50} suffix="+" /></p>
                  <p className="text-xs text-fg-faint mt-0.5">clients</p>
                </div>
                <div className="border-l border-line pl-8">
                  <p className="text-2xl font-bold text-fg"><CountUp end={100} suffix="+" /></p>
                  <p className="text-xs text-fg-faint mt-0.5">projects</p>
                </div>
                <div className="border-l border-line pl-8">
                  <p className="text-2xl font-bold text-fg">24/7</p>
                  <p className="text-xs text-fg-faint mt-0.5">support</p>
                </div>
                <div className="border-l border-line pl-8">
                  <p className="text-2xl font-bold text-term-green">99.9%</p>
                  <p className="text-xs text-fg-faint mt-0.5">uptime</p>
                </div>
              </div>
            </div>

            {/* Right: live terminal */}
            <div className="flex justify-center lg:justify-end">
              <Terminal />
            </div>
          </div>
        </div>
      </section>

      {/* ── TICKER ───────────────────────────────────────────────── */}
      <div className="overflow-hidden border-b border-line bg-ink-950 py-3">
        <div className="marquee-track flex w-max gap-0 font-mono text-[13px] text-fg-faint">
          {[...ticker, ...ticker].map((t, i) => (
            <span key={i} className="whitespace-nowrap px-4">
              <span className="text-accent/60">[</span>{t}<span className="text-accent/60">]</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── SERVICES / ARCHITECTURE NODES ────────────────────────── */}
      <section className="grid-bg-fine relative border-b border-line py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-12">
            <p className="font-mono text-[13px] text-fg-faint mb-2">// 01 — services</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight">
              The stack we run<span className="text-accent">.</span>
            </h2>
          </AnimatedSection>

          {/* Node diagram */}
          <div className="relative">
            {/* connector rail (desktop) */}
            <svg className="pointer-events-none absolute left-0 right-0 top-1/2 hidden h-px w-full lg:block" aria-hidden>
              <line x1="0" y1="0.5" x2="100%" y2="0.5" stroke="#2A3447" strokeWidth="1" className="flow-line" />
            </svg>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {nodes.map((n, i) => (
                <AnimatedSection key={n.id} delay={i * 90}>
                  <div className="node-card crosshair relative h-full rounded-lg border border-line bg-ink-800/90 p-6 backdrop-blur transition-colors hover:border-accent/50">
                    <div className="mb-5 flex items-center justify-between font-mono text-xs">
                      <span className="text-fg-faint">{n.id}</span>
                      <span className={`led h-2 w-2 rounded-full ${n.led}`} />
                    </div>
                    <h3 className="font-display font-bold text-lg mb-2">{n.title}</h3>
                    <p className="text-sm text-fg-muted leading-relaxed mb-5">{n.desc}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {n.tags.map((t) => (
                        <span key={t} className={`rounded border border-line bg-ink-950 px-2 py-0.5 font-mono text-[11px] ${n.text}`}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>

          <div className="mt-10">
            <Link
              href="/services"
              className="font-mono text-sm text-accent hover:underline underline-offset-4"
            >
              cat services --all →
            </Link>
          </div>
        </div>
      </section>

      {/* ── PIPELINE / HOW WE WORK ───────────────────────────────── */}
      <section className="border-b border-line bg-ink-950 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-12">
            <p className="font-mono text-[13px] text-fg-faint mb-2">// 02 — process</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight">
              A deploy pipeline for your business<span className="text-accent">.</span>
            </h2>
          </AnimatedSection>

          <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
            {pipeline.map((p, i) => (
              <div key={p.step} className="group relative bg-ink-900 p-7 transition-colors hover:bg-ink-800">
                <p className="font-mono text-xs text-fg-faint mb-6 flex items-center justify-between">
                  <span>step {p.step}/04</span>
                  <span className="text-accent opacity-0 group-hover:opacity-100 transition-opacity">▸ running</span>
                </p>
                <p className="font-mono text-sm text-accent mb-2">$ smiyc {p.cmd}</p>
                <h3 className="font-display font-bold text-lg mb-3">{p.title}</h3>
                <p className="text-sm text-fg-muted leading-relaxed">{p.desc}</p>
                {i < pipeline.length - 1 && (
                  <span className="pointer-events-none absolute -right-2 top-1/2 z-10 hidden -translate-y-1/2 font-mono text-fg-faint lg:block">→</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CLIENT LOG ───────────────────────────────────────────── */}
      <section className="grid-bg-fine border-b border-line py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="mb-12">
            <p className="font-mono text-[13px] text-fg-faint mb-2">// 03 — client_log</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight">
              tail -f feedback.log<span className="text-accent">_</span>
            </h2>
          </AnimatedSection>

          <div className="space-y-4">
            {logs.map((l, i) => (
              <AnimatedSection key={l.name} delay={i * 90}>
                <div className="node-card rounded-lg border border-line bg-ink-800/90 p-6 transition-colors hover:border-accent/40">
                  <p className="mb-3 font-mono text-xs">
                    <span className="text-fg-faint">{l.time}</span>{' '}
                    <span className="text-term-green">[OK]</span>{' '}
                    <span className="text-term-amber">[{l.level}]</span>
                  </p>
                  <p className="text-fg leading-relaxed mb-4 max-w-3xl">&ldquo;{l.quote}&rdquo;</p>
                  <p className="font-mono text-[13px] text-fg-muted">
                    <span className="text-accent">──</span> {l.name} · {l.role}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden py-20 lg:py-28">
        <div className="pointer-events-none absolute bottom-0 left-1/2 h-[300px] w-[700px] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />
        <div className="relative mx-auto max-w-3xl px-4 sm:px-6 text-center">
          <AnimatedSection>
            <p className="font-mono text-[13px] text-fg-faint mb-4">// 04 — init</p>
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-tight mb-6 leading-tight">
              Your infrastructure has
              <br />
              a next version<span className="text-accent">.</span>
            </h2>
            <p className="text-fg-muted text-lg mb-10 max-w-xl mx-auto">
              Tell us where you are — we&apos;ll show you the shortest, safest path to where you want to be.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="btn-glow rounded bg-accent px-8 py-3.5 font-mono text-sm font-bold text-ink-950 hover:bg-accent/90"
              >
                $ smiyc init --your-company
              </Link>
              <Link
                href="/about"
                className="rounded border border-line px-8 py-3.5 font-mono text-sm font-semibold text-fg hover:border-accent hover:text-accent transition-colors"
              >
                man smiyc
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}
