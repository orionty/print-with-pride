import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import '@/styles/globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Print With Pride - Professional T-Shirt Design Company',
  description: 'Custom t-shirt designs and printing services. High-quality materials, professional designs, and fast turnaround times. Your vision, our execution.',
  keywords: 'custom t-shirts, t-shirt printing, custom apparel, graphic design, bulk orders, promotional products',
  authors: [{ name: 'Print With Pride' }],
  creator: 'Print With Pride',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://printwithpride.com',
    siteName: 'Print With Pride',
    title: 'Print With Pride - Professional T-Shirt Design Company',
    description: 'Custom t-shirt designs and printing services with high-quality materials and professional designs.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Print With Pride - Custom T-Shirt Designs',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Print With Pride - Professional T-Shirt Design Company',
    description: 'Custom t-shirt designs and printing services with high-quality materials.',
    images: ['/og-image.jpg'],
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" data-theme="printpride">
      <body className={inter.className}>
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  )
}
