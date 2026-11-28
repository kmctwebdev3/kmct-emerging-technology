import React from 'react'
import type { NssPageData } from './types'
import ReusableHero from '@/components/reusable/ReusableHero'
import {
  NssOverviewSection,
  NssMottoSection,
  NssProgrammeOfficersSection,
  NssCommitteeSection,
} from '@/components/sections/nss'
import ReusableEventsSection from '@/components/reusable/ReusableEventsSection'

export interface NssTemplateProps {
  data: NssPageData
  children?: React.ReactNode
}

/**
 * National Service Scheme (NSS) Page Template Component.
 * Establishes developer-owned section composition:
 * 1. ReusableHero (NSS Header & Banner)
 * 2. ReusableOverviewSection (A platform for innovation and student-led problem solving with health camp photo on left)
 * 3. NssMottoSection (Our Motto: NOT ME, BUT YOU on deep plum background)
 * 4. NssProgrammeOfficersSection (2 Programme Officer profile cards on left + narrative on right)
 * 5. NssCommitteeSection (Full-width deep plum section with Committee Table)
 * 6. ReusableEventsSection (Latest from NSS - 3 event cards with dates, badges, and numerals)
 */
export function NssTemplate({ data, children }: NssTemplateProps) {
  const showHero = data.visibility?.hero !== false
  const showOverview = data.visibility?.overview !== false && !!data.overview
  const showMotto = data.visibility?.motto !== false && !!data.motto
  const showOfficers = data.visibility?.programmeOfficers !== false && !!data.programmeOfficers
  const showCommittee = data.visibility?.committee !== false && !!data.committee
  const showEvents =
    data.visibility?.events !== false &&
    !!data.events &&
    ((data.events.events?.length ?? 0) > 0 || (data.events.items?.length ?? 0) > 0)

  const heroData = {
    title: data.hero?.title,
    description: data.hero?.description,
    backgroundImage: data.hero?.backgroundImage,
    imageAlt: data.hero?.imageAlt || 'National Service Scheme (NSS) Unit 250',
  }

  return (
    <main data-template="nss" className="bg-white min-h-screen">
      {showHero && <ReusableHero data={heroData} />}
      {showOverview && data.overview && (
        <NssOverviewSection
          id="overview"
          data={data.overview}
        />
      )}
      {showMotto && data.motto && <NssMottoSection id="motto" data={data.motto} />}
      {showOfficers && data.programmeOfficers && (
        <NssProgrammeOfficersSection
          id="programme-officers"
          data={data.programmeOfficers}
        />
      )}
      {showCommittee && (
        <NssCommitteeSection id="committee" data={data.committee} />
      )}
      {showEvents && data.events && (
        <ReusableEventsSection
          id="events"
          data={data.events}
          className='py-14 sm:py-18 md:py-24'
        />
      )}
      {children}
    </main>
  )
}

export default NssTemplate
