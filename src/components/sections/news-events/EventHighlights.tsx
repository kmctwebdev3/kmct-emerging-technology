'use client'

import type { Media } from '@/types/payload-types'
import MediaHighlightsSection, { type HighlightMediaItem } from '@/components/reusable/MediaHighlightsSection'

interface EventHighlightItem {
  id?: string
  image: string | Media
  caption?: string
}

export interface EventHighlightsProps {
  gallery?: EventHighlightItem[] | null
  title: string
  className?: string
}

export default function EventHighlights({
  gallery,
  title,
  className = '',
}: EventHighlightsProps) {
  if (!gallery?.length) return null

  const items: HighlightMediaItem[] = gallery.slice(0, 3).map((item, index) => ({
    id: item.id ?? `event-highlight-${index}`,
    title: item.caption || 'Event Highlight',
    subtitle: title,
    image: item.image,
  }))

  return (
    <MediaHighlightsSection
      title="CAPTURED"
      items={items}
      className={className}
    />
  )
}
export { EventHighlights }
