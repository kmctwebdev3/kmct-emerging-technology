import React, { Suspense } from 'react'
import type { DownloadsPageData } from './types'
import PageHero from '@/components/reusable/ReusableHero'
import Container from '@/components/layout/Container'
import { CategoryFilter } from '@/components/reusable/CategoryFilter'
import { DownloadsList } from '@/components/sections/downloads/DownloadsList'
import { DEFAULT_DOWNLOADS_ITEMS, DEFAULT_DOWNLOADS_CATEGORIES } from './defaults'

export interface DownloadsTemplateProps {
  data: DownloadsPageData
  children?: React.ReactNode
}

export function DownloadsTemplate({ data, children }: DownloadsTemplateProps) {
  const showHero = data?.visibility?.hero === true
  const headerEyebrow = data?.header?.eyebrow?.trim() || 'OFFICIAL RESOURCES & CIRCULARS'
  const headerTitle = data?.header?.title?.trim() || 'Download Documents'

  return (
    <div data-template="downloads" className="bg-white min-h-screen">
      {/* 1. Optional Hero Banner */}
      {showHero && data?.hero && <PageHero data={data.hero} />}

      {/* 2. Main Downloads Content: Renders live route children or fallback preview in Admin Live Preview */}
      {children || (
        <main className="bg-white min-h-screen pt-12 md:pt-20 pb-24 md:pb-32">
          <Container>
            {/* Header Section */}
            <div className="mb-8 md:mb-10">
              {headerEyebrow && (
                <span className="text-[11px] md:text-xs font-bold tracking-[0.2em] text-muted uppercase block mb-2.5">
                  {headerEyebrow}
                </span>
              )}
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-dark tracking-tight">
                {headerTitle}
              </h1>
            </div>

            {/* Category Filter Tabs & Search Bar */}
            <div className="mb-6 md:mb-8">
              <Suspense fallback={null}>
                <CategoryFilter
                  categories={DEFAULT_DOWNLOADS_CATEGORIES}
                  baseUrl="/downloads"
                  allLabel={data?.header?.allLabel || 'All Documents'}
                  searchPlaceholder={data?.header?.searchPlaceholder || 'Search documents...'}
                  showSearch={true}
                />
              </Suspense>
            </div>

            {/* Document Row Items */}
            <DownloadsList items={DEFAULT_DOWNLOADS_ITEMS} />
          </Container>
        </main>
      )}
    </div>
  )
}
