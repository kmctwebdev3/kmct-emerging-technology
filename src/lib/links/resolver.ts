import type { RawLinkField, ResolvedLink, LinkType } from './types'
import { resolvePageUrl } from '@/lib/routes/namespaces'

/**
 * Normalizes and resolves a raw CMS link field into a clean front-end ResolvedLink object.
 */
export function resolveLink(link?: RawLinkField | null): ResolvedLink | null {
  if (!link || !link.type) return null

  const type: LinkType = link.type
  const target = link.newTab ? '_blank' : '_self'
  let href = '#'

  switch (type) {
    case 'internal': {
      if (link.page && typeof link.page === 'object' && link.page !== null) {
        const pageObj = link.page as { slug?: string; urlNamespace?: string | null }
        href = resolvePageUrl({ urlNamespace: pageObj.urlNamespace, slug: pageObj.slug })
      } else if (typeof link.page === 'string' && link.page.trim().length > 0) {
        href = resolvePageUrl({ slug: link.page })
      }
      break
    }
    case 'media': {
      if (link.media && typeof link.media === 'object' && link.media !== null) {
        const mediaObj = link.media as { url?: string; filename?: string }
        if (mediaObj.url) {
          href = mediaObj.url
        } else if (mediaObj.filename) {
          href = `/media/${mediaObj.filename}`
        }
      } else if (typeof link.media === 'string' && link.media.trim().length > 0) {
        href = link.media.startsWith('/') ? link.media : `/media/${link.media}`
      }
      // For PDF/media downloads, default to opening in a new tab (_blank)
      const mediaTarget = link.newTab === false ? '_self' : '_blank'
      return {
        href,
        target: mediaTarget,
        type,
      }
    }
    case 'external': {
      if (typeof link.url === 'string' && link.url.trim().length > 0) {
        href = link.url.trim()
      }
      break
    }
    case 'phone': {
      if (typeof link.phone === 'string' && link.phone.trim().length > 0) {
        const cleaned = link.phone.trim()
        href = cleaned.startsWith('tel:') ? cleaned : `tel:${cleaned}`
      }
      break
    }
    case 'email': {
      if (typeof link.email === 'string' && link.email.trim().length > 0) {
        const cleaned = link.email.trim()
        href = cleaned.startsWith('mailto:') ? cleaned : `mailto:${cleaned}`
      }
      break
    }
    case 'whatsapp': {
      if (typeof link.whatsapp === 'string' && link.whatsapp.trim().length > 0) {
        const cleaned = link.whatsapp.trim()
        if (cleaned.startsWith('http://') || cleaned.startsWith('https://')) {
          href = cleaned
        } else {
          // Remove non-numeric/plus characters for wa.me link
          const phoneDigits = cleaned.replace(/[^0-9]/g, '')
          href = `https://wa.me/${phoneDigits}`
        }
      }
      break
    }
    default:
      href = '#'
  }

  return {
    href,
    target,
    type,
  }
}
