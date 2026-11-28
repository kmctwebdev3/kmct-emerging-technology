/**
 * Centralized list of system-reserved routes that Pages cannot claim as custom slugs.
 */
export const RESERVED_SLUGS = [
  'admin',
  'api',
  '_next',
  'favicon.ico',
  'robots.txt',
  'sitemap.xml',
  'preview',
  'assets',
  'static',
  'media',
]

/**
 * Checks whether a normalized slug is in the reserved system routes list.
 */
export function isReservedSlug(slug: string): boolean {
  if (!slug || typeof slug !== 'string') return false
  const normalized = slug.toLowerCase().trim()
  return RESERVED_SLUGS.includes(normalized)
}
