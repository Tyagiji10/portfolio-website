import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { PortfolioProvider } from '@/lib/portfolio-context'
import './globals.css'

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
})

export const metadata: Metadata = {
  title: 'Shaurya Tyagi — Cloud & DevOps Engineer',
  description:
    'Portfolio of Shaurya Tyagi, a Cloud Engineer, DevOps Engineer, and Full Stack Developer building scalable infrastructure, automation pipelines, and high-performance applications.',
  generator: 'v0.app',
  keywords: [
    'Shaurya Tyagi',
    'Cloud Engineer',
    'DevOps Engineer',
    'Full Stack Developer',
    'AWS',
    'Kubernetes',
    'Terraform',
    'CI/CD',
  ],
  authors: [{ name: 'Shaurya Tyagi' }],
  openGraph: {
    title: 'Shaurya Tyagi — Cloud & DevOps Engineer',
    description:
      'Building scalable cloud infrastructure, automation pipelines, and high-performance applications.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0a0e1a',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`dark bg-background ${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="font-sans antialiased">
        <PortfolioProvider>
          {children}
        </PortfolioProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
