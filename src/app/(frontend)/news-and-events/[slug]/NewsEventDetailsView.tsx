import React from 'react'
import PageHero from '@/components/reusable/ReusableHero'
import EventOverviewSection from '@/components/sections/news-events/EventOverviewSection'
import EventHighlights from '@/components/sections/news-events/EventHighlights'
import UpcomingEventsSection from '@/components/sections/news-events/UpcomingEventsSection'

export interface NewsEventDetailsViewProps {
  item: any
  upcomingEvents?: any[]
}

export function NewsEventDetailsView({
  item,
  upcomingEvents = [],
}: NewsEventDetailsViewProps) {
  if (!item) return null

  const itemDoc = item as any
  const coverUrl =
    typeof item.coverImage === 'object' && item.coverImage?.url
      ? item.coverImage.url
      : typeof item.coverImage === 'string'
      ? item.coverImage
      : null

  return (
    <>
      {/* 1. HERO SECTION */}
      <PageHero
        data={{
          title: item.type === 'event' ? 'EVENTS' : item.title,
          description:
            item.type === 'event'
              ? 'Discover KMCT College of Engineering, where academic excellence, industry exposure, and innovative learning empower students to build successful careers and shape the future.'
              : item.excerpt,
          backgroundImage: coverUrl,
          imageAlt: item.title,
        }}
      />

      {/* 2. ABOUT THE EVENT / OVERVIEW SECTION */}
      <EventOverviewSection item={item} />

      {/* 3. CAPTURED / EVENT HIGHLIGHTS SECTION */}
      {itemDoc.eventHighlights && itemDoc.eventHighlights.length > 0 && (
        <EventHighlights gallery={itemDoc.eventHighlights} title={item.title} />
      )}

      {/* 4. OTHER EVENTS / UPCOMING EVENTS SECTION */}
      {upcomingEvents && upcomingEvents.length > 0 && (
        <UpcomingEventsSection events={upcomingEvents} />
      )}
    </>
  )
}
export default NewsEventDetailsView
