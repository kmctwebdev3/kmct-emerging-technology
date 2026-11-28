import Link from 'next/link'
import { OptimizedImage } from '@/components/ui/image/OptimizedImage'
import ButtonLink from '@/components/reusable/ButtonLink'

export interface NewsEventCardProps {
  item: any
  className?: string
}

function formatBadgeDate(dateString?: string) {
  if (!dateString) return { day: '24', month: 'OCT' }
  const d = new Date(dateString)
  if (isNaN(d.getTime())) return { day: '24', month: 'OCT' }
  const day = d.toLocaleDateString('en-US', { day: 'numeric' })
  const month = d.toLocaleDateString('en-US', { month: 'short' }).toUpperCase()
  return { day, month }
}

function formatMetaTime(item: any): string {
  if (item.eventTime) return item.eventTime
  if (item.date) {
    const d = new Date(item.date)
    if (!isNaN(d.getTime())) {
      return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
    }
  }
  return '9:00 AM onwards'
}

function formatFullDate(dateString?: string): string {
  if (!dateString) return ''
  const d = new Date(dateString)
  if (isNaN(d.getTime())) return ''
  return d.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })
}

export function NewsEventCard({ item, className = '' }: NewsEventCardProps) {
  if (!item) return null

  const { day, month } = formatBadgeDate(item.date)

  const categoryTitle =
    typeof item.category === 'object' && item.category !== null && item.category.title
      ? item.category.title
      : (item.type === 'event' ? 'Event' : 'News')

  const isEvent = item.type === 'event' || Boolean(item.location) || Boolean(item.eventTime)
  const timeDisplay = formatMetaTime(item)
  const venueDisplay = item.location || 'KMCT Campus'

  const metaText = isEvent
    ? [timeDisplay, venueDisplay].filter(Boolean).join(' · ')
    : [formatFullDate(item.date), item.readingTime ? `${item.readingTime} min read` : null]
      .filter(Boolean)
      .join(' · ')

  return (
    <div
      className={`flex flex-col justify-between bg-white rounded-3xl border border-gray-100/90 shadow-xs overflow-hidden h-full ${className}`}
    >
      {/* Top Image Container */}
      <div className="relative w-full aspect-[16/10]">
        {/* Clipped image wrapper so hover zoom does not bleed */}
        <div className="w-full h-full overflow-hidden bg-gray-100">
          <OptimizedImage
            src={item.coverImage}
            alt={item.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>

        {/* Top-Right Category Pill Badge */}
        {categoryTitle && (
          <div className="absolute top-4 right-4 z-10 pointer-events-none">
            <span className="bg-black/50 backdrop-blur-md border border-white/20 text-white text-xs font-medium px-3.5 py-1 rounded-full shadow-xs">
              {categoryTitle}
            </span>
          </div>
        )}

        {/* Floating Date Badge Overlapping Image and Content */}
        <div className="absolute bottom-0 translate-y-1/2 left-6 z-10 w-[52px] h-[58px] bg-primary text-white rounded-xl flex flex-col items-center justify-center shadow-md pointer-events-none">
          <span className="text-base md:text-lg font-extrabold leading-none">
            {day}
          </span>
          <span className="text-[10px] md:text-[11px] font-bold tracking-wider uppercase leading-none mt-1 text-white/90">
            {month}
          </span>
        </div>
      </div>

      {/* Content Section */}
      <div className="pt-11 pb-7 px-6 flex flex-col justify-between grow">
        <div>
          {/* Title */}
          <h3 className="text-lg md:text-xl font-bold text-dark group-hover:text-primary transition-colors line-clamp-2 leading-snug">
            {item.title}
          </h3>

          {/* Meta line: Time · Venue or Date · Reading time */}
          {metaText && (
            <p className="text-muted text-xs md:text-sm font-normal mt-2.5 line-clamp-1">
              {metaText}
            </p>
          )}
        </div>

        {/* View Details Link */}
        <div className='mt-4 pt-1.5 border-t border-gray-100'>
          <ButtonLink
            href={`/news-and-events/${item.slug}`}
            variant="arrow"
          >
            {item.cta?.label || "View Details"}
          </ButtonLink>
        </div>
      </div>
    </div>
  )
}

