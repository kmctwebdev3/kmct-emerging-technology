import React from 'react'
import type { AlumniPageData } from './types'
import ReusableHero from '@/components/reusable/ReusableHero'
import {
  AlumniOverviewSection,
  AlumniSpotlightSection,
  AlumniEventsSection,
  AlumniGallerySection,
} from '@/components/sections/alumni'

export interface AlumniTemplateProps {
  data: AlumniPageData
  children?: React.ReactNode
}

/**
 * Alumni Page Template Component.
 * Establishes developer-owned section composition:
 * 1. ReusableHero (Alumni Header & Banner)
 * 2. AlumniOverviewSection (A Rich Legacy of Excellence, Mentorship, and Leadership with Metrics)
 * 3. AlumniSpotlightSection (Notable Alumni Spotlight on Brand Plum Background)
 * 4. AlumniEventsSection (Alumni Events & Conferences)
 * 5. AlumniGallerySection (Captured in Events & Memories Mosaic)
 */
export function AlumniTemplate({ data, children }: AlumniTemplateProps) {
  const showHero = data.visibility?.hero !== false
  const showOverview = data.visibility?.overview !== false
  const showSpotlight = data.visibility?.spotlight !== false
  const showEvents = data.visibility?.events !== false
  const showGallery = data.visibility?.gallery !== false

  const heroData = {
    title: data.hero?.title || 'Alumni',
    description: data.hero?.description,
    backgroundImage: data.hero?.backgroundImage,
    imageAlt: data.hero?.imageAlt || data.hero?.title || 'Alumni Hero Background',
  }

  return (
    <main data-template="alumni" className="bg-background min-h-screen">
      {showHero && <ReusableHero data={heroData} />}
      {showOverview && data.overview && <AlumniOverviewSection data={data.overview} />}
      {showSpotlight && data.spotlight && <AlumniSpotlightSection data={data.spotlight} />}
      {showEvents && data.events && <AlumniEventsSection data={data.events} />}
      {showGallery && data.gallery && <AlumniGallerySection data={data.gallery} />}
      {children}
    </main>
  )
}

export default AlumniTemplate
