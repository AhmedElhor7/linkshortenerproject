import type { Metadata } from 'next'
import { ClerkProvider } from '@clerk/nextjs'
import { Geist, Geist_Mono } from 'next/font/google'
import { SiteFooter } from '@/components/landing/site-footer'
import { SiteHeader } from '@/components/landing/site-header'
import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Shortly — Simple, fast link shortener',
  description:
    'Turn long URLs into clean, shareable short links with custom slugs, all managed from one dashboard.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}>
      <body suppressHydrationWarning className="min-h-full flex flex-col">
        <ClerkProvider
          appearance={{
            variables: {
              colorPrimary: '#6fe0f2',
              colorPrimaryForeground: '#0b1426',
              colorBackground: '#1a1b34',
              colorInput: '#232547',
              colorInputForeground: '#f1f3fb',
              colorForeground: '#f1f3fb',
              colorMutedForeground: '#a4a8c8',
              colorMuted: '#232547',
              colorNeutral: '#f1f3fb',
              colorBorder: '#2d3057',
              colorRing: '#6fe0f2',
              borderRadius: '0.75rem',
            },
          }}
        >
          <SiteHeader />
          {children}
          <SiteFooter />
        </ClerkProvider>
      </body>
    </html>
  )
}