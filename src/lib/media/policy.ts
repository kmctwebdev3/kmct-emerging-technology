export const MEDIA_LIMITS = {
  image: 1 * 1024 * 1024, // 1 MB limit for images
  pdf: 2 * 1024 * 1024, // 2 MB limit for PDFs
  default: 2 * 1024 * 1024, // 2 MB max overall upload limit
} as const

export const ALLOWED_MIME_TYPES = {
  image: [
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/avif',
    'image/gif',
    'image/svg+xml',
  ],
  pdf: ['application/pdf'],
} as const

export const ALL_ALLOWED_MIME_TYPES = [
  ...ALLOWED_MIME_TYPES.image,
  ...ALLOWED_MIME_TYPES.pdf,
] as string[]

export type MediaType = 'image' | 'pdf'

/**
 * Helper utility to determine media category from MIME string
 */
export function getMediaTypeFromMime(mimeType?: string | null): MediaType | 'unknown' {
  if (!mimeType) return 'unknown'
  if ((ALLOWED_MIME_TYPES.image as readonly string[]).includes(mimeType)) return 'image'
  if ((ALLOWED_MIME_TYPES.pdf as readonly string[]).includes(mimeType)) return 'pdf'
  return 'unknown'
}
