import type { Metadata } from 'next'
import React from 'react'
import { Noto_Sans, Plus_Jakarta_Sans } from 'next/font/google'
import './styles.css'
import SiteHeader from '@/components/layout/SiteHeader'
import { getSiteSettings } from '@/lib/globals/getSiteSettings'
import { getSiteHeader } from '@/lib/globals/getSiteHeader'
import SiteFooter from '@/components/layout/SiteFooter'
import SocialBar from '@/components/layout/SocialBar'
import { getSiteFooter } from '@/lib/globals/getSiteFooter'

const notoSans = Noto_Sans({
  variable: '--font-noto-sans',
  subsets: ['latin'],
  display: 'swap',
})

const plusJakarta = Plus_Jakarta_Sans({
  variable: '--font-plus-jakarta',
  subsets: ['latin'],
  display: 'swap',
})

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()

  let faviconUrl: string | undefined = undefined
  if (settings.favicon) {
    if (
      typeof settings.favicon === 'object' &&
      settings.favicon !== null &&
      'url' in settings.favicon &&
      settings.favicon.url
    ) {
      faviconUrl = settings.favicon.url
    } else if (typeof settings.favicon === 'string') {
      faviconUrl = settings.favicon
    }
  }

  return {
    title: settings.siteName || 'KIIC - KMCT Innovation & Incubation Centre',
    description:
      'KMCT Innovation & Incubation Centre (KIIC) - Fostering Healthcare, Technology and Deep-Tech Startups',
    icons: faviconUrl
      ? {
        icon: faviconUrl,
        shortcut: faviconUrl,
        apple: faviconUrl,
      }
      : undefined,
  }
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props
  const headerData = await getSiteHeader()
  const footerData = await getSiteFooter()
  const settings = await getSiteSettings()

  return (
    <html lang="en">
      <body className={`${notoSans.variable} ${plusJakarta.variable}`}>
        <div className="flex min-h-screen flex-col bg-background text-foreground selection:bg-indigo-500 text-pl font-plus-jakarta selection:text-white relative">
          <SiteHeader data={headerData} />
          <SocialBar settings={settings} />
          <main className="flex-1">{children}</main>
          <SiteFooter data={footerData} />
        </div>
      </body>
    </html>
  )
}
