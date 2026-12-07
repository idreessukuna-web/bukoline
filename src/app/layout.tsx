import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Bukoline — Connect Without Distance',
    template: '%s | Bukoline',
  },
  description: 'Free internet-based voice and video calls. Connect with anyone, anywhere.',
  keywords: ['voice call', 'video call', 'free calls', 'bukoline'],
  authors: [{ name: 'Bukoline' }],
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Bukoline',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#09090D',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-surface-1 text-text-primary antialiased min-h-screen">
        {children}
      </body>
    </html>
  )
}
