'use client'

import MediaHighlightsSection, {
  type HighlightMediaItem,
} from '@/components/reusable/MediaHighlightsSection'

export type ClubActivityItem = HighlightMediaItem

export interface ClubActivitiesSectionProps {
  title?: string
  activities?: ClubActivityItem[]
  className?: string
}

export function ClubActivitiesSection({
  title = 'Club Activities',
  activities,
  className = '',
}: ClubActivitiesSectionProps) {
  if (!activities || activities.length === 0) {
    return null
  }

  return (
    <MediaHighlightsSection
      title={title}
      items={activities}
      className={className}
    />
  )
}
export default ClubActivitiesSection
