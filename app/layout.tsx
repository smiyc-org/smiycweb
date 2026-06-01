import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'SMIYC – Cloud & IT Consulting Solutions',
    template: '%s | SMIYC',
  },
  description:
    'SMIYC Private Limited — Global IT consulting and cloud solutions. Specialising in Microsoft Azure, AWS, and Google Cloud Platform for secure, scalable infrastructure.',
  keywords: ['cloud consulting', 'Azure', 'AWS', 'GCP', 'IT consulting', 'DevOps', 'cloud migration'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="font-body antialiased bg-warm-50 text-gray-900">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
