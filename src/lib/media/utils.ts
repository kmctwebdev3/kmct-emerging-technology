import type { Media } from '@/types/payload-types'

export interface FormattedMedia {
  url: string
  alt: string
  caption?: string | null
  mediaType: 'image' | 'video' | 'pdf'
  mimeType?: string | null
  filesize?: number | null
  width?: number | null
  height?: number | null
}

/**
 * Provider-independent utility to extract standardized media properties from a Payload Media document or reference.
 *
 * @param media - Payload Media document or string reference
 * @returns FormattedMedia object or null
 */
export function getMediaProperties(media?: Media | string | null): FormattedMedia | null {
  if (!media || typeof media === 'string') return null

  const url = media.url || ''
  if (!url) return null

  const mediaType = (media.mediaType as 'image' | 'video' | 'pdf') || 'image'

  return {
    url,
    alt: media.alt || 'KI2C Media Asset',
    caption: media.caption,
    mediaType,
    mimeType: media.mimeType,
    filesize: media.filesize,
    width: media.width,
    height: media.height,
  }
}
