import React, { Suspense } from 'react'
import type { NewsAndEventsPageData } from './types'
import PageHero from '@/components/reusable/ReusableHero'
import Container from '@/components/layout/Container'
import SectionHeading from '@/components/reusable/SectionHeading'
import { CategoryFilter } from '@/components/reusable/CategoryFilter'
import { NewsEventGrid } from '@/components/sections/news-events/NewsEventGrid'
import { DEFAULT_NEWS_EVENTS_ITEMS, DEFAULT_NEWS_EVENTS_CATEGORIES } from './defaults'

export interface NewsAndEventsTemplateProps {
  data: NewsAndEventsPageData
  children?: React.ReactNode
}

export function NewsAndEventsTemplate({ data, children }: NewsAndEventsTemplateProps) {
  const showHero = data?.visibility?.hero !== false
  const showGrid = data?.visibility?.grid !== false

  const gridEyebrow = data?.grid?.eyebrow?.trim() || 'THE LATEST / 03 STORIES'
  const gridTitle = data?.grid?.title?.trim() || 'Essence Culture'

  return (
    <main data-template="news-and-events" className="bg-white">
      {/* 1. Hero Section */}
      {showHero && data?.hero && <PageHero data={data.hero} />}

      {/* 2. Main News and Events Section: Live children or fallback preview grid in Live Preview */}
      {showGrid && (
        children || (
          <section
            id="news-events-section"
            className="bg-white relative z-10 pt-16 md:pt-24 pb-20 md:pb-28 scroll-mt-16 md:scroll-mt-24"
            aria-label="News and Events"
          >
            <Container>
              {/* Heading Section matching user side */}
              <div className="mb-8 md:mb-10">
                <SectionHeading
                  eyebrow={gridEyebrow}
                  title={gridTitle}
                  showLine={false}
                  alignment="left"
                />
              </div>

              {/* Category Filter Bar matching user side */}
              <div className="mb-12 md:mb-14">
                <Suspense fallback={null}>
                  <CategoryFilter
                    categories={DEFAULT_NEWS_EVENTS_CATEGORIES}
                    baseUrl="/news-and-events"
                    allLabel="All Events"
                    searchPlaceholder="Find an Event"
                    showSearch={true}
                  />
                </Suspense>
              </div>

              {/* Render preview cards in Admin Live Preview */}
              <NewsEventGrid items={DEFAULT_NEWS_EVENTS_ITEMS} />
            </Container>
          </section>
        )
      )}
    </main>
  )
}
