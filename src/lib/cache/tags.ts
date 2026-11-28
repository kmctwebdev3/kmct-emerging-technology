/**
 * Centralized Cache Tag Utilities for Next.js Native Caching & Revalidation.
 * Ensures consistent tag formatting across data fetching layer and Payload collection hooks.
 */

export const TAGS = {
  sitemap: 'sitemap',
  navigation: 'navigation',
  siteSettings: 'site-settings',
  siteHeader: 'site-header',
  siteFooter: 'site-footer',
  seo: 'seo',
} as const

/**
 * Returns a collection-wide cache tag.
 * Example: `collection:pages`, `collection:events`
 */
export function getCollectionCacheTag(collectionSlug: string): string {
  return `collection:${collectionSlug}`
}

/**
 * Returns a document-specific cache tag.
 * Example: `doc:pages:about`, `doc:events:65f1a...`
 */
export function getDocCacheTag(collectionSlug: string, slugOrId: string): string {
  return `doc:${collectionSlug}:${slugOrId}`
}

/**
 * Returns a global document cache tag.
 * Example: `global:header`, `global:footer`
 */
export function getGlobalCacheTag(globalSlug: string): string {
  return `global:${globalSlug}`
}
