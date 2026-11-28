import React from 'react'
import type { ClubsAndAssociationsPageData } from './types'
import PageHero from '@/components/reusable/ReusableHero'
import Container from '@/components/layout/Container'
import { ClubsIntroHeader } from '@/components/sections/clubs/ClubsIntroHeader'
import { ClubsGrid } from '@/components/sections/clubs/ClubsGrid'

import { DEFAULT_CLUBS } from './defaults'

export interface ClubsAndAssociationsTemplateProps {
  data: ClubsAndAssociationsPageData
  children?: React.ReactNode
}

export function ClubsAndAssociationsTemplate({
  data,
  children,
}: ClubsAndAssociationsTemplateProps) {
  const showHero = data?.visibility?.hero !== false
  const showIntro = data?.visibility?.intro !== false

  return (
    <main data-template="clubs-and-associations" className="bg-white">
      {/* 1. Hero Section */}
      {showHero && data?.hero && <PageHero data={data.hero} />}

      {/* 2. Main Clubs Section: Intro Header + Grid */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-white" aria-label="Clubs & Associations">
        <Container>
          {showIntro && data?.intro && (
            <ClubsIntroHeader
              eyebrow={data.intro.eyebrow}
              headingPart1={data.intro.headingPart1}
              headingHighlight={data.intro.headingHighlight}
              description={data.intro.description}
            />
          )}

          {/* Render real clubs (passed as children on live page) or preview cards (in Admin Live Preview) */}
          {children || <ClubsGrid clubs={DEFAULT_CLUBS} />}
        </Container>
      </section>
    </main>
  )
}
