'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/',         label: 'home' },
  { href: '/services', label: 'services' },
  { href: '/about',    label: 'about' },
  { href: '/contact',  label: 'contact' },
]

export default function Navbar() {
  const [open, setOpen]         = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const pathname                = usePathname()

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement
      setProgress(scrollHeight <= clientHeight ? 0 : (scrollTop / (scrollHeight - clientHeight)) * 100)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <div id="scroll-progress" style={{ width: `${progress}%` }} />

      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
          scrolled
            ? 'border-line bg-ink-900/90 backdrop-blur-md'
            : 'border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <span className="flex h-8 w-8 items-center justify-center rounded border border-accent/60 bg-accent/10 font-mono font-bold text-accent text-sm group-hover:bg-accent/20 transition-colors">
                S▸
              </span>
              <span className="font-mono font-bold text-fg tracking-wider text-sm">
                SMIYC<span className="text-fg-faint">.tech</span>
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-1 font-mono text-[13px]">
              {links.map(({ href, label }, i) => (
                <Link
                  key={href}
                  href={href}
                  className={`px-4 py-2 rounded transition-colors ${
                    pathname === href
                      ? 'text-accent bg-accent/10'
                      : 'text-fg-muted hover:text-fg hover:bg-ink-700'
                  }`}
                >
                  <span className="text-fg-faint mr-1">0{i + 1}</span>
                  {label}
                </Link>
              ))}
            </nav>

            {/* Desktop CTA */}
            <Link
              href="/contact"
              className="hidden md:inline-flex items-center gap-2 rounded border border-accent bg-accent/10 px-4 py-2 font-mono text-[13px] font-semibold text-accent hover:bg-accent hover:text-ink-950 btn-glow transition-colors"
            >
              $ get_started
            </Link>

            {/* Mobile toggle */}
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden rounded p-2 text-fg-muted hover:bg-ink-700 transition-colors"
              aria-label="Toggle menu"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                {open
                  ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ${open ? 'max-h-80' : 'max-h-0'}`}>
          <div className="border-t border-line bg-ink-900/95 backdrop-blur-md px-4 py-3 space-y-1 font-mono text-sm">
            {links.map(({ href, label }, i) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={`block rounded px-4 py-2.5 transition-colors ${
                  pathname === href ? 'bg-accent/10 text-accent' : 'text-fg-muted hover:bg-ink-700'
                }`}
              >
                <span className="text-fg-faint mr-2">0{i + 1}</span>
                {label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 block rounded border border-accent bg-accent/10 px-4 py-2.5 text-center font-semibold text-accent"
            >
              $ get_started
            </Link>
          </div>
        </div>
      </header>
    </>
  )
}
