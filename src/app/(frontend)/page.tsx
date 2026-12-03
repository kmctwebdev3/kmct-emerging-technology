import type { Metadata } from 'next'
import HomePage from '@/pages/HomePage'
import { getSiteSettings } from '@/lib/globals/getSiteSettings'
import { getSiteSEO } from '@/lib/globals/getSiteSEO'
import { resolvePageSEO } from '@/lib/seo/resolver'
import { buildNextMetadata } from '@/lib/seo/metadata'

export async function generateMetadata(): Promise<Metadata> {
  try {
    const [settings, siteSEO] = await Promise.all([getSiteSettings(), getSiteSEO()])
    if (settings.rootPage) {
      const resolvedSEO = resolvePageSEO({
        page: settings.rootPage,
        siteSEO,
        siteSettings: settings,
        isRootPage: true,
      })
      return buildNextMetadata(resolvedSEO)
    }
  } catch (_e) {
    // fallback
  }

  return {
    title: 'KMCT College of Engineering',
    description: 'Engineering the Future Through Knowledge & Innovation',
  }
}

export default function RootFrontendPage() {
  return <HomePage />
}
