import type { MetadataRoute } from 'next'
import { getPublishedContent } from '@/lib/payload/content'
import { getSiteSettings } from '@/lib/globals/getSiteSettings'
import { getSiteSEO } from '@/lib/globals/getSiteSEO'
import { resolvePageUrl } from '@/lib/routes/namespaces'

/**
 * Public Sitemap Generator
 * Strictly includes published routes only. Draft content and preview endpoints are excluded.
 * Invalidated dynamically via `TAGS.sitemap` when published pages change or are deleted.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [settings, siteSEO, pagesResult, newsAndEventsResult, postsResult, clubsResult] = await Promise.all([
    getSiteSettings(),
    getSiteSEO(),
    getPublishedContent({
      collection: 'pages',
      limit: 1000,
      depth: 0,
    }),
    getPublishedContent({
      collection: 'news-and-events',
      limit: 1000,
      depth: 0,
    }),
    getPublishedContent({
      collection: 'posts',
      limit: 1000,
      depth: 0,
    }),
    getPublishedContent({
      collection: 'clubs-and-associations',
      limit: 1000,
      depth: 0,
    }),
  ])

  if (!siteSEO.allowIndexing || !siteSEO.sitemapEnabled) {
    return []
  }

  let baseUrl = siteSEO.canonicalOrigin || process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'
  baseUrl = baseUrl.replace(/\/+$/, '')

  const rootPageId = settings.rootPage?.id
  const rootPageSlug = settings.rootPage?.slug

  const sitemapEntries: MetadataRoute.Sitemap = []
  const addedUrls = new Set<string>()

  // Root page entry at '/'
  const rootLastMod = settings.rootPage?.updatedAt ? new Date(settings.rootPage.updatedAt) : new Date()
  sitemapEntries.push({
    url: `${baseUrl}/`,
    lastModified: rootLastMod,
  })
  addedUrls.add(`${baseUrl}/`)

  // 1. Pages collection documents
  if (pagesResult.docs && Array.isArray(pagesResult.docs)) {
    for (const page of pagesResult.docs as any[]) {
      if (!page || !page.slug) continue

      // Skip root page document as its slug is already served at '/'
      if ((rootPageId && page.id === rootPageId) || (rootPageSlug && page.slug === rootPageSlug) || page.slug === 'home') {
        continue
      }

      // Respect per-page noindex search visibility directive
      if (page.seo?.searchVisibility?.indexing === 'noindex') {
        continue
      }

      const canonicalPath = resolvePageUrl({ urlNamespace: page.urlNamespace, slug: page.slug })
      const pageUrl = `${baseUrl}${canonicalPath}`

      if (!addedUrls.has(pageUrl)) {
        addedUrls.add(pageUrl)
        sitemapEntries.push({
          url: pageUrl,
          lastModified: page.updatedAt ? new Date(page.updatedAt) : new Date(),
        })
      }
    }
  }

  // 2. Ensure /news-and-events main listing page is present
  const newsListingUrl = `${baseUrl}/news-and-events`
  if (!addedUrls.has(newsListingUrl)) {
    addedUrls.add(newsListingUrl)
    sitemapEntries.push({
      url: newsListingUrl,
      lastModified: new Date(),
    })
  }

  // Ensure /academics/faculty main directory page is present
  const facultyListingUrl = `${baseUrl}/academics/faculty`
  if (!addedUrls.has(facultyListingUrl)) {
    addedUrls.add(facultyListingUrl)
    sitemapEntries.push({
      url: facultyListingUrl,
      lastModified: new Date(),
    })
  }

  // Ensure /downloads main listing page is present
  const downloadsListingUrl = `${baseUrl}/downloads`
  if (!addedUrls.has(downloadsListingUrl)) {
    addedUrls.add(downloadsListingUrl)
    sitemapEntries.push({
      url: downloadsListingUrl,
      lastModified: new Date(),
    })
  }

  // Ensure /gallery main listing page is present
  const galleryListingUrl = `${baseUrl}/gallery`
  if (!addedUrls.has(galleryListingUrl)) {
    addedUrls.add(galleryListingUrl)
    sitemapEntries.push({
      url: galleryListingUrl,
      lastModified: new Date(),
    })
  }

  // 3. Published News and Events articles
  if (newsAndEventsResult.docs && Array.isArray(newsAndEventsResult.docs)) {
    for (const item of newsAndEventsResult.docs as any[]) {
      if (!item || !item.slug) continue

      const itemUrl = `${baseUrl}/news-and-events/${item.slug}`

      if (!addedUrls.has(itemUrl)) {
        addedUrls.add(itemUrl)
        sitemapEntries.push({
          url: itemUrl,
          lastModified: item.updatedAt
            ? new Date(item.updatedAt)
            : item.date
              ? new Date(item.date)
              : new Date(),
        })
      }
    }
  }

  // 4. Ensure /blog main listing page is present
  const blogListingUrl = `${baseUrl}/blog`
  if (!addedUrls.has(blogListingUrl)) {
    addedUrls.add(blogListingUrl)
    sitemapEntries.push({
      url: blogListingUrl,
      lastModified: new Date(),
    })
  }

  // 5. Published Blog Posts
  if (postsResult.docs && Array.isArray(postsResult.docs)) {
    for (const post of postsResult.docs as any[]) {
      if (!post || !post.slug) continue

      const postUrl = `${baseUrl}/blog/${post.slug}`

      if (!addedUrls.has(postUrl)) {
        addedUrls.add(postUrl)
        sitemapEntries.push({
          url: postUrl,
          lastModified: post.publishedAt
            ? new Date(post.publishedAt)
            : post.updatedAt
              ? new Date(post.updatedAt)
              : new Date(),
        })
      }
    }
  }

  // 6. Ensure /clubs-and-associations main listing page is present
  const clubsListingUrl = `${baseUrl}/clubs-and-associations`
  if (!addedUrls.has(clubsListingUrl)) {
    addedUrls.add(clubsListingUrl)
    sitemapEntries.push({
      url: clubsListingUrl,
      lastModified: new Date(),
    })
  }

  // 7. Published Clubs & Associations
  if (clubsResult.docs && Array.isArray(clubsResult.docs)) {
    for (const club of clubsResult.docs as any[]) {
      if (!club || !club.slug) continue

      const clubUrl = `${baseUrl}/clubs-and-associations/${club.slug}`

      if (!addedUrls.has(clubUrl)) {
        addedUrls.add(clubUrl)
        sitemapEntries.push({
          url: clubUrl,
          lastModified: club.updatedAt ? new Date(club.updatedAt) : new Date(),
        })
      }
    }
  }

  return sitemapEntries
}

