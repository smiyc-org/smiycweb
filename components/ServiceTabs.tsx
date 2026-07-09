'use client'

import { useState } from 'react'

const platforms = [
  {
    id: 'azure',
    label: 'azure',
    led: 'bg-term-blue',
    accent: 'text-term-blue',
    border: 'hover:border-term-blue/50',
    headline: 'Enterprise cloud on Microsoft Azure',
    description:
      'Azure environments aligned with the Cloud Adoption Framework — secure, compliant, and built for the long term.',
    features: [
      'Azure Landing Zone design & deployment',
      'Entra ID & identity governance',
      'Infrastructure-as-Code (Bicep / Terraform)',
      'Hybrid connectivity (VPN / ExpressRoute)',
      'Cost governance & FinOps',
      'Security & compliance posture management',
      'Azure Monitor, Defender & Sentinel',
      'Azure Kubernetes Service (AKS)',
    ],
    stat: { value: '98%', label: 'avg. uptime achieved' },
  },
  {
    id: 'aws',
    label: 'aws',
    led: 'bg-term-amber',
    accent: 'text-term-amber',
    border: 'hover:border-term-amber/50',
    headline: 'Scalable solutions on AWS',
    description:
      'The Well-Architected Framework applied across all five pillars — environments your business can depend on.',
    features: [
      'Well-Architected reviews & remediation',
      'EKS, ECS & serverless workloads',
      'Multi-account landing zones (Control Tower)',
      'Cost optimisation & RI planning',
      'CI/CD with CodePipeline & GitHub Actions',
      'Disaster recovery & backup strategies',
      'IAM governance & SCP policies',
      'Security Hub & GuardDuty',
    ],
    stat: { value: '-34%', label: 'avg. cloud cost reduction' },
  },
  {
    id: 'gcp',
    label: 'gcp',
    led: 'bg-term-green',
    accent: 'text-term-green',
    border: 'hover:border-term-green/50',
    headline: 'Modern infrastructure on GCP',
    description:
      'GKE, Anthos, and BigQuery — agile, data-driven cloud environments that evolve with your business.',
    features: [
      'GKE & Anthos multi-cloud management',
      'BigQuery analytics & data pipelines',
      'Cloud Run & serverless compute',
      'Organization policy & IAM governance',
      'VPC design & private connectivity',
      'Monitoring, logging & alerting',
      'Cloud Armor & security controls',
      'Pub/Sub event-driven architecture',
    ],
    stat: { value: '99%', label: 'avg. service availability' },
  },
]

export default function ServiceTabs() {
  const [active, setActive] = useState(0)
  const p = platforms[active]

  return (
    <div>
      {/* Tab bar styled like terminal tabs */}
      <div className="flex gap-1 border-b border-line font-mono text-sm">
        {platforms.map((pl, i) => (
          <button
            key={pl.id}
            onClick={() => setActive(i)}
            className={`relative flex items-center gap-2 rounded-t border-x border-t px-5 py-2.5 transition-colors ${
              active === i
                ? 'border-line bg-ink-800 text-fg -mb-px'
                : 'border-transparent text-fg-faint hover:text-fg-muted'
            }`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${pl.led} ${active === i ? 'led' : 'opacity-40'}`} />
            {pl.label}.tf
          </button>
        ))}
      </div>

      {/* Panel */}
      <div
        key={p.id}
        className="rounded-b-lg rounded-tr-lg border border-t-0 border-line bg-ink-800 p-8 grid md:grid-cols-2 gap-10 items-start"
        style={{ animation: 'fadeIn 0.3s ease' }}
      >
        <div>
          <p className="font-mono text-xs text-fg-faint mb-3">module &ldquo;{p.id}&rdquo; {'{'}</p>
          <h3 className="font-display font-bold text-2xl mb-3">{p.headline}</h3>
          <p className="text-fg-muted leading-relaxed mb-8">{p.description}</p>

          <div className="inline-flex items-baseline gap-3 rounded border border-line bg-ink-950 px-5 py-3.5 font-mono">
            <span className={`text-2xl font-bold ${p.accent}`}>{p.stat.value}</span>
            <span className="text-xs text-fg-faint">{p.stat.label}</span>
          </div>
          <p className="font-mono text-xs text-fg-faint mt-6">{'}'}</p>
        </div>

        <div>
          <p className="font-mono text-xs text-fg-faint mb-4">// key capabilities</p>
          <ul className="space-y-2.5">
            {p.features.map((f, i) => (
              <li
                key={f}
                className="flex items-start gap-3 font-mono text-[13px] text-fg-muted"
                style={{ animation: `slideUp 0.4s ease ${i * 40}ms both` }}
              >
                <span className={`mt-0.5 ${p.accent}`}>▸</span>
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
