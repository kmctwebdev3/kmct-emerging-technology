/**
 * Server-side utility for normalizing string inputs into safe, URL-friendly slugs.
 *
 * Rules:
 * - Lowercase
 * - Trim whitespace
 * - Replace unsupported characters with hyphens
 * - Remove consecutive hyphens
 * - Remove leading & trailing hyphens
 */
export function slugify(input: string): string {
  if (!input || typeof input !== 'string') return ''

  return input
    .toLowerCase()
    .trim()
    .replace(/&/g, ' ')
    .replace(/[^a-z0-9-_]/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

/**
 * Normalizes multi-segment path slugs by preserving slashes between valid slugified segments.
 */
export function normalizePathSlug(input: string): string {
  if (!input || typeof input !== 'string') return ''
  return input
    .split('/')
    .map((seg) => slugify(seg))
    .filter(Boolean)
    .join('/')
}

