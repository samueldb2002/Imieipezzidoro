import type { Metadata } from 'next'
import { Cormorant_Garamond, Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import PageTransition from '@/components/layout/PageTransition'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-cormorant',
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['300', '400', '500'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'I miei pezzi d\'oro — Interior Design & Architecture',
    template: '%s — I miei pezzi d\'oro',
  },
  description:
    'I miei pezzi d\'oro is an interior design and architecture studio working across residential and hospitality projects in Europe and North America.',
  keywords: ['interior design', 'architecture', 'residential', 'hospitality'],
  openGraph: {
    title: 'I miei pezzi d\'oro — Interior Design & Architecture',
    description:
      'Interior design and architecture studio working across residential and hospitality projects.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="bg-ivory text-charcoal min-h-screen">
        <Header />
        <PageTransition>
          {children}
        </PageTransition>
        <Footer />
      </body>
    </html>
  )
}
