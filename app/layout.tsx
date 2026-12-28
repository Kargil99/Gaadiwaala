import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
  weight: ['500', '600', '700', '800'],
})

const title = 'Gaadiwaala — Car Wash & Bike Repair at Your Doorstep'
const description =
  'Premium mobile car wash and emergency bike repair at your doorstep. Trained technicians, transparent pricing and service 7 days a week. Book or call Gaadiwaala now.'

export const metadata: Metadata = {
  title,
  description,
  applicationName: 'Gaadiwaala',
  keywords: [
    'mobile car wash',
    'doorstep car wash',
    'emergency bike repair',
    'on-demand vehicle service',
    'car wash at home',
    'bike puncture repair',
    'Gaadiwaala',
    'Mira Road car wash',
  ],
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
  },
  openGraph: {
    title,
    description,
    siteName: 'Gaadiwaala',
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#0F172A',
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
      lang="en-IN"
      className={`${inter.variable} ${plusJakartaSans.variable} bg-background`}
    >
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:inline-flex focus:h-11 focus:items-center focus:rounded-full focus:bg-navy focus:px-5 focus:text-sm focus:font-bold focus:text-ink-inverse focus:outline-none focus:ring-4 focus:ring-teal/40"
        >
          Skip to content
        </a>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
