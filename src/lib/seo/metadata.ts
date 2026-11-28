import type { Metadata } from 'next'
import type { ResolvedSEO } from './types'

/**
 * Converts a ResolvedSEO DTO into standard Next.js Metadata.
 */
export function buildNextMetadata(resolvedSEO: ResolvedSEO): Metadata {
  // console.log(resolvedSEO, "Resolved SEO data ")
  const metadata: Metadata = {
    title: resolvedSEO.title,
    description: resolvedSEO.description,
    alternates: {
      canonical: resolvedSEO.canonicalUrl,
    },
    openGraph: {
      title: resolvedSEO.openGraph.title,
      description: resolvedSEO.openGraph.description,
      url: resolvedSEO.openGraph.url,
      siteName: resolvedSEO.openGraph.siteName,
      images: resolvedSEO.openGraph.images,
      type: resolvedSEO.openGraph.type,
    },
    twitter: {
      card: resolvedSEO.twitter.card,
      title: resolvedSEO.twitter.title,
      description: resolvedSEO.twitter.description,
      images: resolvedSEO.twitter.images,
    },
    robots: {
      index: resolvedSEO.robots.index,
      follow: resolvedSEO.robots.follow,
      noarchive: resolvedSEO.robots.noarchive,
      nosnippet: resolvedSEO.robots.nosnippet,
      noimageindex: resolvedSEO.robots.noimageindex,
    },
  }

  if (resolvedSEO.verification) {
    metadata.verification = {
      google: resolvedSEO.verification.google,
      other: resolvedSEO.verification.bing ? { 'msvalidate.01': [resolvedSEO.verification.bing] } : undefined,
    }
  }

  return metadata
}
