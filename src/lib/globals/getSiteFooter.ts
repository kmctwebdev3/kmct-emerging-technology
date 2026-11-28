import { cache } from 'react'
import { unstable_cache } from 'next/cache'
import { getPayload } from '@/lib/payload/getPayload'
import { getSiteSettings } from './getSiteSettings'
import { resolveLink } from '@/lib/links/resolver'
import { TAGS } from '@/lib/cache/tags'
import type {
  SiteFooterData,
  FooterSectionDTO,
  FooterLinkDTO,
  SocialLinkDTO,
  FooterPrimaryCTA,
} from './types'
import type { RawLinkField } from '@/lib/links/types'

function formatCopyright(rawCopyright?: string, brandName = 'KIIC'): string {
  const currentYear = new Date().getFullYear().toString()
  if (typeof rawCopyright === 'string' && rawCopyright.trim().length > 0) {
    return rawCopyright.replace(/\{year\}/g, currentYear)
  }
  return `© ${currentYear} ${brandName}. All rights reserved.`
}

async function fetchSiteFooterDirect(): Promise<SiteFooterData> {
  const settings = await getSiteSettings()
  const brandName = settings.siteName || 'KIIC'

  // Build social links array from Site Settings socialProfiles
  const socialLinks: SocialLinkDTO[] = []
    if (settings.socialProfiles?.whatsapp) {
    const rawWa = settings.socialProfiles.whatsapp.trim()
    const waHref =
      rawWa.startsWith('http://') || rawWa.startsWith('https://')
        ? rawWa
        : `https://wa.me/${rawWa.replace(/[^0-9]/g, '')}`
    socialLinks.push({ platform: 'whatsapp', href: waHref })
  }
  if (settings.socialProfiles?.facebook) {
    socialLinks.push({ platform: 'facebook', href: settings.socialProfiles.facebook })
  }
  if (settings.socialProfiles?.instagram) {
    socialLinks.push({ platform: 'instagram', href: settings.socialProfiles.instagram })
  }
  if (settings.socialProfiles?.linkedin) {
    socialLinks.push({ platform: 'linkedin', href: settings.socialProfiles.linkedin })
  }
  if (settings.socialProfiles?.twitter) {
    socialLinks.push({ platform: 'twitter', href: settings.socialProfiles.twitter })
  }
  if (settings.socialProfiles?.youtube) {
    socialLinks.push({ platform: 'youtube', href: settings.socialProfiles.youtube })
  }


  const payload = await getPayload()

  try {
    const globalDoc: any = await (payload.findGlobal as any)({
      slug: 'site-footer',
      depth: 1,
    })

    if (!globalDoc) {
      return getEmptySiteFooter(brandName, settings.contact, socialLinks)
    }

    const description =
      typeof globalDoc.description === 'string' && globalDoc.description.trim().length > 0
        ? globalDoc.description.trim()
        : undefined

    // Resolve link groups
    const sections: FooterSectionDTO[] = []
    if (Array.isArray(globalDoc.linkGroups)) {
      for (const group of globalDoc.linkGroups) {
        if (!group || typeof group.title !== 'string') continue
        const title = group.title.trim()
        if (!title) continue

        const links: FooterLinkDTO[] = []
        if (Array.isArray(group.links)) {
          for (const item of group.links) {
            const label = typeof item?.label === 'string' ? item.label.trim() : ''
            if (!label) continue
            const resolved = resolveLink(item?.link as RawLinkField | null)
            if (resolved) {
              links.push({
                label,
                href: resolved.href,
                target: resolved.target,
              })
            }
          }
        }

        sections.push({ title, links })
      }
    }

    // Resolve legal links
    const legalLinks: FooterLinkDTO[] = []
    if (Array.isArray(globalDoc.legalLinks)) {
      for (const item of globalDoc.legalLinks) {
        const label = typeof item?.label === 'string' ? item.label.trim() : ''
        if (!label) continue
        const resolved = resolveLink(item?.link as RawLinkField | null)
        if (resolved) {
          legalLinks.push({
            label,
            href: resolved.href,
            target: resolved.target,
          })
        }
      }
    }

    const copyrightText = formatCopyright(globalDoc.copyright, brandName)

    // Resolve Logo
    const logo =
      typeof settings.logo === 'object' && settings.logo && 'url' in settings.logo
        ? (settings.logo.url as string)
        : typeof settings.logo === 'string'
          ? settings.logo
          : null

    // Resolve primary CTA
    let cta: FooterPrimaryCTA | undefined
    if (settings.globalActions?.primaryCTA?.enabled) {
      const resolved = settings.globalActions.primaryCTA.link
        ? resolveLink(settings.globalActions.primaryCTA.link as RawLinkField | null)
        : null
      cta = {
        enabled: true,
        label: settings.globalActions.primaryCTA.label || 'Apply Now',
        href: resolved?.href || '/admission',
        target: resolved?.target || '_self',
      }
    } else {
      cta = {
        enabled: true,
        label: 'Apply Now',
        href: '/admission',
        target: '_self',
      }
    }

    return {
      brandName,
      logo,
      description,
      sections,
      contactInfo: {
        address: settings.contact?.address || undefined,
        email: settings.contact?.email || undefined,
        phone: settings.contact?.phone || undefined,
      },
      socialLinks,
      legalLinks,
      copyrightText,
      cta,
    }
  } catch (_error) {
    return getEmptySiteFooter(brandName, settings.contact, socialLinks)
  }
}

function getEmptySiteFooter(
  brandName: string,
  contact: { address?: string; email?: string; phone?: string },
  socialLinks: SocialLinkDTO[],
  logo?: string | null,
  cta?: FooterPrimaryCTA,
): SiteFooterData {
  return {
    brandName,
    logo: logo || null,
    description: undefined,
    sections: [],
    contactInfo: {
      address: contact.address || undefined,
      email: contact.email || undefined,
      phone: contact.phone || undefined,
    },
    socialLinks,
    legalLinks: [],
    copyrightText: formatCopyright(undefined, brandName),
    cta: cta || {
      enabled: true,
      label: 'Apply Now',
      href: '/admission',
      target: '_self',
    },
  }
}

async function fetchCachedSiteFooter(): Promise<SiteFooterData> {
  const cacheKey = ['global-site-footer']
  try {
    const cachedQuery = unstable_cache(
      async () => fetchSiteFooterDirect(),
      cacheKey,
      {
        tags: [TAGS.siteFooter, TAGS.siteSettings],
      },
    )
    return await cachedQuery()
  } catch (_cacheError) {
    return fetchSiteFooterDirect()
  }
}

/**
 * Server-side data provider for the Global Site Footer.
 * Returns a serializable SiteFooterData DTO ready to pass to the SiteFooter component.
 * Uses React request-level memoization + Next.js unstable_cache for cross-request caching.
 */
export const getSiteFooter = cache(async (): Promise<SiteFooterData> => {
  return fetchCachedSiteFooter()
})

export type {
  SiteFooterData,
  FooterSectionDTO,
  FooterLinkDTO,
  SocialLinkDTO,
  FooterPrimaryCTA,
} from './types'
