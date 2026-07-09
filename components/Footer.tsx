import Link from 'next/link'

const services = [
  'microsoft-azure',
  'amazon-web-services',
  'google-cloud-platform',
  'it-consulting',
  'cloud-migration',
  'devops-automation',
]

const company = [
  { label: 'home',     href: '/' },
  { label: 'services', href: '/services' },
  { label: 'about',    href: '/about' },
  { label: 'contact',  href: '/contact' },
]

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-3 mb-4">
              <span className="flex h-8 w-8 items-center justify-center rounded border border-accent/60 bg-accent/10 font-mono font-bold text-accent text-sm">
                S▸
              </span>
              <span className="font-mono font-bold text-fg tracking-wider text-sm">
                SMIYC<span className="text-fg-faint">.tech</span>
              </span>
            </Link>
            <p className="text-sm text-fg-muted leading-relaxed">
              Cloud infrastructure, engineered. Secure, scalable systems on Azure, AWS &amp; GCP — built with industry-standard frameworks.
            </p>
            <p className="mt-4 flex items-center gap-2 font-mono text-xs text-term-green">
              <span className="led h-1.5 w-1.5 rounded-full bg-term-green" />
              all systems operational
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-fg-faint">
              // services
            </h3>
            <ul className="space-y-2.5 font-mono text-[13px]">
              {services.map((s) => (
                <li key={s}>
                  <Link href="/services" className="text-fg-muted hover:text-accent transition-colors">
                    <span className="text-fg-faint">└─ </span>{s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-fg-faint">
              // company
            </h3>
            <ul className="space-y-2.5 font-mono text-[13px]">
              {company.map(({ label, href }) => (
                <li key={href}>
                  <Link href={href} className="text-fg-muted hover:text-accent transition-colors">
                    <span className="text-fg-faint">└─ </span>{label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-fg-faint">
              // contact
            </h3>
            <ul className="space-y-3 font-mono text-[13px]">
              <li>
                <a href="mailto:admin@smiyc.tech" className="text-fg-muted hover:text-accent transition-colors">
                  <span className="text-accent">@</span> admin@smiyc.tech
                </a>
              </li>
              <li>
                <a href="tel:+917709750744" className="text-fg-muted hover:text-accent transition-colors">
                  <span className="text-accent">#</span> +91 7709-750-744
                </a>
              </li>
              <li className="text-fg-muted">
                <span className="text-accent">⌖</span> India · global delivery
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-line pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-fg-faint">
          <p>© {new Date().getFullYear()} SMIYC Private Limited — all rights reserved</p>
          <p>[ engineered, not decorated ]</p>
        </div>
      </div>
    </footer>
  )
}
