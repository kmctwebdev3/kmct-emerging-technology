import type { IicPageData } from './types'
import ReusableHero from '@/components/reusable/ReusableHero'
import ReusableOverviewSection from '@/components/reusable/ReusableOverviewSection'
import ReusableObjectivesSection from '@/components/reusable/ReusableObjectivesSection'
import IicKeyObjectivesSection from './IicKeyObjectivesSection'
import ReusableFacultySection from '@/components/reusable/ReusableFacultySection'
import ReusableEventsSection from '@/components/reusable/ReusableEventsSection'
import React from 'react'

export interface IicTemplateProps {
  data: IicPageData
  children?: React.ReactNode
}

/**
 * Institution's Innovation Council (IIC) Page Template Component.
 * Establishes developer-owned section composition:
 * 1. ReusableHero (IIC Header & Banner)
 * 2. ReusableOverviewSection (IIC Overview with maker space lab photo & pillar badges)
 * 3. ReusableObjectivesSection (Why IIC / Innovation Ecosystem 4-Card Grid)
 * 4. ReusableOverviewSection (KIIC — KMCT Innovation & Incubation Centre with Explore KIIC CTA)
 * 5. IicKeyObjectivesSection (Our Key Objectives 6-Card Grid on primary dark background)
 * 6. ReusableEventsSection (IIC Events & Workshops - when dynamic events exist)
 * 7. ReusableFacultySection (Guide, Mentor, Inspire - Faculty Coordinator Section)
 */
export function IicTemplate({ data, children }: IicTemplateProps) {
  const showHero = data.visibility?.hero !== false
  const showOverview = data.visibility?.overview !== false && !!data.overview
  const showEcosystem = data.visibility?.ecosystem !== false && !!data.ecosystem
  const showKiic = data.visibility?.kiic !== false && !!data.kiic
  const showKeyObjectives =
    data.visibility?.keyObjectives !== false && !!data.keyObjectives
  const showFaculty = data.visibility?.faculty !== false && !!data.faculty
  const showEvents =
    data.visibility?.events !== false &&
    !!data.events &&
    ((data.events.events?.length ?? 0) > 0 || (data.events.items?.length ?? 0) > 0)

  const heroData = {
    title: data.hero?.title,
    description: data.hero?.description,
    backgroundImage: data.hero?.backgroundImage,
    imageAlt:
      data.hero?.imageAlt ||
      data.hero?.title ||
      "Institution's Innovation Council (IIC) Hero Background",
  }

  return (
    <main data-template="iic" className="bg-white min-h-screen">
      {showHero && <ReusableHero data={heroData} />}
      {showOverview && (
        <ReusableOverviewSection
          id="overview"
          data={data.overview}
          isImageLeft={true}
        />
      )}
      {showEcosystem && (
        <ReusableObjectivesSection
          id="why-iic"
          data={data.ecosystem}
        />
      )}
      {showKiic && (
        <ReusableOverviewSection
          id="kiic"
          data={data.kiic}
          isImageLeft={true}
        />
      )}
      {showKeyObjectives && (
        <IicKeyObjectivesSection
          id="key-objectives"
          data={data.keyObjectives}
        />
      )}
      {showFaculty && (
        <ReusableFacultySection
          data={data.faculty}
          backgroundColor="bg-white"
        />
      )}
      {showEvents && data.events && (
        <ReusableEventsSection
          id="events"
          data={data.events}
          backgroundColor="bg-secondary/50"
          className="py-14 sm:py-18 md:py-24"
        />
      )}
    </main>
  )
}

export default IicTemplate
