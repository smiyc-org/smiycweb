'use client'

import { useState } from 'react'

const platforms = [
  {
    id: 'azure',
    label: 'Microsoft Azure',
    shortLabel: 'Azure',
    color: 'bg-blue-500',
    activeTab: 'bg-blue-600 text-white',
    inactiveTab: 'text-blue-700 bg-blue-50 hover:bg-blue-100',
    accent: 'text-blue-600',
    border: 'border-blue-100 bg-blue-50',
    iconColor: 'text-blue-600',
    iconBg: 'bg-blue-100',
    headline: 'Enterprise Cloud on Microsoft Azure',
    description: 'We design and manage Azure environments aligned with the Cloud Adoption Framework — secure, compliant, and built for the long term.',
    features: [
      'Azure Landing Zone design & deployment',
      'Entra ID & identity governance',
      'Infrastructure-as-Code (Bicep / Terraform)',
      'Hybrid connectivity (VPN / ExpressRoute)',
      'Cost governance & FinOps',
      'Security & compliance posture management',
      'Azure Monitor, Defender & Sentinel integration',
      'Azure Kubernetes Service (AKS)',
    ],
    stat: { value: '98%', label: 'Avg. uptime achieved' },
  },
  {
    id: 'aws',
    label: 'Amazon Web Services',
    shortLabel: 'AWS',
    color: 'bg-orange-500',
    activeTab: 'bg-orange-500 text-white',
    inactiveTab: 'text-orange-700 bg-orange-50 hover:bg-orange-100',
    accent: 'text-orange-600',
    border: 'border-orange-100 bg-orange-50',
    iconColor: 'text-orange-600',
    iconBg: 'bg-orange-100',
    headline: 'Scalable Solutions on AWS',
    description: 'Our AWS practice applies the Well-Architected Framework across all five pillars to deliver environments your business can depend on.',
    features: [
      'Well-Architected reviews & remediation',
      'EKS, ECS & serverless workloads',
      'Multi-account landing zones with Control Tower',
      'Cost optimisation & Reserved Instance planning',
      'CI/CD with CodePipeline & GitHub Actions',
      'Disaster recovery & backup strategies',
      'IAM governance & SCP policy management',
      'AWS Security Hub & GuardDuty',
    ],
    stat: { value: '34%', label: 'Avg. cloud cost reduction' },
  },
  {
    id: 'gcp',
    label: 'Google Cloud Platform',
    shortLabel: 'GCP',
    color: 'bg-green-600',
    activeTab: 'bg-green-600 text-white',
    inactiveTab: 'text-green-700 bg-green-50 hover:bg-green-100',
    accent: 'text-green-600',
    border: 'border-green-100 bg-green-50',
    iconColor: 'text-green-600',
    iconBg: 'bg-green-100',
    headline: 'Modern Infrastructure on GCP',
    description: 'We leverage GKE, Anthos, and BigQuery to build agile, data-driven cloud environments that evolve with your business needs.',
    features: [
      'GKE & Anthos multi-cloud management',
      'BigQuery analytics & data pipelines',
      'Cloud Run & serverless compute',
      'Organization policy & IAM governance',
      'VPC design & private connectivity',
      'GCP monitoring, logging & alerting',
      'Cloud Armor & security controls',
      'Pub/Sub event-driven architecture',
    ],
    stat: { value: '99%', label: 'Avg. service availability' },
  },
]

export default function ServiceTabs() {
  const [active, setActive] = useState(0)
  const p = platforms[active]

  return (
    <div>
      {/* Tab bar */}
      <div className="flex flex-wrap gap-2 mb-8">
        {platforms.map((pl, i) => (
          <button
            key={pl.id}
            onClick={() => setActive(i)}
            className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition-all ${
              active === i ? pl.activeTab + ' shadow-md' : pl.inactiveTab
            }`}
          >
            {pl.shortLabel}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div
        key={p.id}
        className={`rounded-2xl border ${p.border} p-8 grid md:grid-cols-2 gap-10 items-start`}
        style={{ animation: 'fadeIn 0.3s ease' }}
      >
        <div>
          <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${p.iconBg} mb-5`}>
            <div className={`h-3 w-3 rounded-full ${p.color}`} />
          </div>
          <h3 className="font-heading font-bold text-navy-900 text-2xl mb-3">{p.headline}</h3>
          <p className="text-gray-600 leading-relaxed mb-6">{p.description}</p>

          {/* Highlight stat */}
          <div className={`inline-flex items-center gap-3 rounded-2xl ${p.iconBg} border ${p.border} px-5 py-3`}>
            <span className={`font-heading font-extrabold text-2xl ${p.accent}`}>{p.stat.value}</span>
            <span className="text-sm text-gray-600">{p.stat.label}</span>
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-4">Key Capabilities</p>
          <ul className="grid grid-cols-1 gap-2.5">
            {p.features.map((f, i) => (
              <li
                key={f}
                className="flex items-start gap-3 text-sm text-gray-700"
                style={{ animation: `slideUp 0.4s ease ${i * 40}ms both` }}
              >
                <svg className={`mt-0.5 h-4 w-4 shrink-0 ${p.iconColor}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
