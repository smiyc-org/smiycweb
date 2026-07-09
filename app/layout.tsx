import type { Metadata } from 'next'
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const grotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-grotesk',
  display: 'swap',
})

const jbmono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-jbmono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'SMIYC — Cloud Infrastructure, Engineered',
    template: '%s | SMIYC',
  },
  description:
    'SMIYC Private Limited — global IT consulting and cloud solutions. Azure, AWS, and GCP infrastructure engineered with industry-standard frameworks.',
  keywords: ['cloud consulting', 'Azure', 'AWS', 'GCP', 'IT consulting', 'DevOps', 'cloud migration'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${grotesk.variable} ${jbmono.variable}`}>
      <body className="font-body antialiased bg-ink-900 text-fg">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
