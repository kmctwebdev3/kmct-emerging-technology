'use client'

import React from 'react'
import DetailOverviewSection, { type DetailMetaItem } from '@/components/reusable/DetailOverviewSection'

export interface EventOverviewSectionProps {
  item: any
  className?: string
}

export default function EventOverviewSection({
  item,
  className = '',
}: EventOverviewSectionProps) {
  if (!item) return null

  const itemDoc = item as any

  // Format Date for meta display
  const formattedDate = item.date
    ? new Date(item.date).toLocaleDateString('en-US', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : ''

  // Time display: prefer explicit eventTime, fallback to formatted date
  const timeDisplay =
    itemDoc.eventTime ||
    (item.date
      ? new Date(item.date).toLocaleTimeString('en-US', {
          hour: 'numeric',
          minute: '2-digit',
        })
      : '10:00 AM')

  const venueDisplay = item.location || 'College Auditorium'

  const isEvent = item.type === 'event' || !item.type
  const eyebrowText = isEvent ? 'EVENT OVERVIEW' : 'NEWS OVERVIEW'
  const titleText = isEvent ? 'About The Event' : 'About This News'
  const categoryTitle =
    typeof item.category === 'object' && item.category !== null && item.category.title
      ? item.category.title
      : isEvent
      ? 'Event'
      : 'News'

  const metaItems: DetailMetaItem[] = isEvent
    ? [
        { label: 'DATE', value: formattedDate || 'Upcoming' },
        { label: 'TIME', value: timeDisplay },
        { label: 'VENUE', value: venueDisplay },
      ]
    : [
        { label: 'DATE', value: formattedDate || 'Upcoming' },
        { label: 'CATEGORY', value: categoryTitle },
        {
          label: 'READ TIME',
          value: itemDoc.readingTime ? `${itemDoc.readingTime} min` : '3 min',
        },
      ]

  return (
    <DetailOverviewSection
      eyebrow={eyebrowText}
      title={titleText}
      subtitle={itemDoc.subtitle || (isEvent ? 'A space to learn, grow and explore' : undefined)}
      description={itemDoc.description || item.excerpt}
      richTextContent={item.type === 'news' && item.content ? item.content : null}
      metaItems={metaItems}
      image={item.coverImage}
      imageAlt={item.title}
      className={className}
    />
  )
}
export { EventOverviewSection }
