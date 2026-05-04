import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'TechCompare - AI-Powered Tech Comparison Platform',
    template: '%s | TechCompare',
  },
  description:
    'Compare smartphones, laptops, and AI tools side-by-side with AI-powered insights. Find the best tech for your needs.',
  keywords: [
    'tech comparison',
    'smartphone comparison',
    'laptop comparison',
    'AI tools comparison',
    'best phone',
    'best laptop',
  ],
  authors: [{ name: 'TechCompare' }],
  creator: 'TechCompare',
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'TechCompare',
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@techcompare',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
    },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col antialiased" style={{ background: '#0a0f1e', color: '#f1f5f9' }}>
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
