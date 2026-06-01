import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Services',
  description: 'Explore SMIYC\'s full range of cloud and IT consulting services — Azure, AWS, GCP, migration, automation, and expert consulting.',
}

const cloudServices = [
  {
    title: 'Microsoft Azure',
    icon: 'M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4',
    color: 'bg-blue-50 border-blue-100',
    badge: 'bg-blue-100 text-blue-700',
    iconColor: 'text-blue-600',
    headline: 'Enterprise Cloud on Microsoft Azure',
    description:
      'We design and manage cloud environments on Azure that are secure, compliant, and aligned with the Microsoft Cloud Adoption Framework (CAF). Our team delivers identity-first solutions leveraging Entra ID, advanced networking, and fully automated infrastructure pipelines.',
    features: [
      'Azure Landing Zone design & deployment',
      'Entra ID & identity management',
      'Azure Infrastructure-as-Code (Bicep / Terraform)',
      'Hybrid connectivity (VPN / ExpressRoute)',
      'Cost governance & FinOps',
      'Security & compliance posture management',
    ],
  },
  {
    title: 'Amazon Web Services',
    icon: 'M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z',
    color: 'bg-orange-50 border-orange-100',
    badge: 'bg-orange-100 text-orange-700',
    iconColor: 'text-orange-600',
    headline: 'Scalable Solutions on AWS',
    description:
      'Our AWS practice follows the Well-Architected Framework across all five pillars — operational excellence, security, reliability, performance efficiency, and cost optimization — to deliver cloud environments your business can depend on.',
    features: [
      'AWS Well-Architected reviews & remediation',
      'EKS, ECS & serverless workloads',
      'Multi-account landing zones with Control Tower',
      'Cost optimisation & Reserved Instance planning',
      'CI/CD with CodePipeline & GitHub Actions',
      'Disaster recovery & backup strategies',
    ],
  },
  {
    title: 'Google Cloud Platform',
    icon: 'M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z',
    color: 'bg-green-50 border-green-100',
    badge: 'bg-green-100 text-green-700',
    iconColor: 'text-green-600',
    headline: 'Modern Infrastructure on GCP',
    description:
      'We leverage Google Cloud\'s modern infrastructure stack — Kubernetes via GKE, Anthos for multi-cloud management, and BigQuery for analytics — to build agile, data-driven environments that evolve with your business.',
    features: [
      'GKE & Anthos multi-cloud management',
      'BigQuery analytics & data pipelines',
      'Cloud Run & serverless compute',
      'Organization policy & IAM governance',
      'VPC design & private connectivity',
      'GCP monitoring, logging & alerting',
    ],
  },
]

const consultingServices = [
  {
    title: 'IT Consulting & Staff Augmentation',
    icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z',
    color: 'bg-purple-50 border-purple-100',
    badge: 'bg-purple-100 text-purple-700',
    iconColor: 'text-purple-600',
    shortTerm: ['Cloud migrations & cutovers', 'System upgrades', 'DevOps implementation', 'Cloud-native re-architecture'],
    longTerm: ['Infrastructure & cloud operations', 'Application support & management', 'NOC & service desk', 'Security operations'],
  },
  {
    title: 'Migration & Cloud Adoption',
    icon: 'M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4',
    color: 'bg-amber-50 border-amber-100',
    badge: 'bg-amber-100 text-amber-700',
    iconColor: 'text-amber-600',
    shortTerm: ['On-premise to cloud lift & shift', 'Database migrations (SQL → Azure SQL / RDS)', 'Application modernisation', 'Cloud readiness assessments'],
    longTerm: ['Multi-phase migration programmes', 'Data centre exit programmes', 'Hybrid cloud management', 'Cloud centre of excellence setup'],
  },
  {
    title: 'Scripting, Automation & DevOps',
    icon: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4',
    color: 'bg-teal-50 border-teal-100',
    badge: 'bg-teal-100 text-teal-700',
    iconColor: 'text-teal-600',
    shortTerm: ['Python & PowerShell scripting', 'Infrastructure-as-Code (Terraform / Bicep)', 'CI/CD pipeline setup', 'Workflow automation (Azure Automation / RPA)'],
    longTerm: ['DevOps culture & toolchain management', 'Platform engineering', 'GitOps implementation', 'Observability & alerting maturity'],
  },
]

export default function ServicesPage() {
  return (
    <>
      {/* Page header */}
      <section
        className="pt-32 pb-16 lg:pt-40 lg:pb-20 text-center"
        style={{ background: 'linear-gradient(135deg, #FFFBF7 0%, #FFF0E0 50%, #EEF4FF 100%)' }}
      >
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary-500">Our Services</span>
          <h1 className="mt-2 font-heading font-extrabold text-navy-900 text-4xl sm:text-5xl leading-tight">
            Cloud &amp; IT Solutions Built to Last
          </h1>
          <p className="mt-5 text-gray-600 text-lg leading-relaxed">
            From cloud adoption to daily operations, every engagement is framework-driven, security-first, and tailored to your specific needs.
          </p>
        </div>
      </section>

      {/* Cloud platforms */}
      <section className="py-20 lg:py-24 bg-warm-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading font-bold text-navy-900 text-2xl mb-10">
            Cloud Platform Expertise
          </h2>
          <div className="space-y-8">
            {cloudServices.map((svc) => (
              <div
                key={svc.title}
                className={`rounded-2xl border ${svc.color} p-8 grid md:grid-cols-2 gap-8 items-start`}
              >
                <div>
                  <div className={`inline-flex items-center gap-2 rounded-xl ${svc.badge} px-3 py-1.5 text-xs font-semibold mb-4`}>
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d={svc.icon} />
                    </svg>
                    {svc.title}
                  </div>
                  <h3 className="font-heading font-bold text-navy-900 text-xl mb-3">{svc.headline}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{svc.description}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">Key Capabilities</p>
                  <ul className="space-y-2">
                    {svc.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-gray-700">
                        <svg className={`mt-0.5 h-4 w-4 shrink-0 ${svc.iconColor}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consulting & delivery services */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading font-bold text-navy-900 text-2xl mb-10">
            Consulting &amp; Delivery Services
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {consultingServices.map((svc) => (
              <div key={svc.title} className={`rounded-2xl border ${svc.color} p-6`}>
                <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${svc.badge} mb-4`}>
                  <svg className={`h-5 w-5 ${svc.iconColor}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={svc.icon} />
                  </svg>
                </div>
                <h3 className="font-heading font-semibold text-navy-900 text-base mb-4">{svc.title}</h3>

                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Short-Term</p>
                    <ul className="space-y-1.5">
                      {svc.shortTerm.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-gray-600">
                          <span className={`mt-1.5 h-1.5 w-1.5 rounded-full shrink-0 ${svc.iconColor.replace('text-', 'bg-')}`} />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Long-Term</p>
                    <ul className="space-y-1.5">
                      {svc.longTerm.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-gray-600">
                          <span className={`mt-1.5 h-1.5 w-1.5 rounded-full shrink-0 ${svc.iconColor.replace('text-', 'bg-')}`} />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 bg-warm-100">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center">
          <h2 className="font-heading font-bold text-navy-900 text-2xl sm:text-3xl mb-4">
            Not Sure Where to Start?
          </h2>
          <p className="text-gray-600 mb-7">
            Our team is happy to walk through your current environment and suggest the best path forward — no obligation.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-primary-500 px-7 py-3 font-semibold text-white shadow-warm hover:bg-primary-600 transition-colors"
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
