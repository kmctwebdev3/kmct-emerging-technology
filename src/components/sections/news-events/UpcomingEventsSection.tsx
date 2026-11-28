'use client'

import Link from 'next/link'
import Container from '@/components/layout/Container'
import SectionHeading from '@/components/reusable/SectionHeading'
import ButtonLink from '@/components/reusable/ButtonLink'
import { Carousel, CarouselItem } from '@/components/reusable/Carousel'
import { Animate } from '@/components/animations'

import { NewsEventCard } from './NewsEventCard'

export interface UpcomingEventsSectionProps {
  events: any[]
  className?: string
}

export const UpcomingEventCard = NewsEventCard

export default function UpcomingEventsSection({
  events,
  className = '',
}: UpcomingEventsSectionProps) {
  if (!events || events.length === 0) {
    return null
  }

  return (
    <section className={`py-16 md:py-24 bg-background ${className}`} aria-label="Upcoming Events">
      <Container>
        {/* Heading Row with SectionHeading, Divider, and View All Link */}
        <Animate variant="fadeUp" duration={0.5} className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 md:mb-12">
          <SectionHeading
            level={2}
            eyebrow="EXPLORE MORE"
            title="Other events"
            theme="default"
            showLine={true}
          />
          <div className="h-px bg-gray-200 grow hidden lg:block mx-6 mb-2" />
          <ButtonLink
            href="/news-and-events"
            variant='arrow'
          >
            View all events
          </ButtonLink>
        </Animate>

        {/* DESKTOP VIEW: Grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {events.map((event, index) => (
            <Animate key={event.id} variant="fadeUp" delay={index * 0.1} duration={0.5} className="h-full">
              <UpcomingEventCard item={event} />
            </Animate>
          ))}
        </div>

        {/* MOBILE VIEW: Carousel */}
        <div className="md:hidden w-full">
          <Carousel
            trackClassName="gap-4 py-2"
            buttonsClassName="mt-4"
            infinite={false}
            showButtons={events.length > 1}
          >
            {events.map((event) => (
              <CarouselItem key={event.id} className="w-[85vw] sm:w-[70vw] shrink-0 flex">
                <div className="w-full h-full">
                  <UpcomingEventCard item={event} />
                </div>
              </CarouselItem>
            ))}
          </Carousel>
        </div>
      </Container>
    </section>
  )
}
