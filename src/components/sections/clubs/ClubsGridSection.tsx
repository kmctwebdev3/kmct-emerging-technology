'use client'

import Container from '@/components/layout/Container'
import { ClubsIntroHeader, type ClubsIntroHeaderProps } from './ClubsIntroHeader'
import { ClubsGrid } from './ClubsGrid'
import type { ClubCardProps } from './ClubCard'

export interface ClubsGridSectionProps {
  eyebrow?: string
  headingPart1?: string
  headingHighlight?: string
  description?: string
  clubs: ClubCardProps[]
  emptyMessage?: string
  className?: string
}

export function ClubsGridSection({
  eyebrow,
  headingPart1,
  headingHighlight,
  description,
  clubs,
  emptyMessage,
  className = '',
}: ClubsGridSectionProps) {
  return (
    <section className={`py-12 sm:py-16 md:py-20 lg:py-24 bg-white ${className}`} aria-label="Clubs and Associations Section">
      <Container>
        {/* Intro Header */}
        <ClubsIntroHeader
          eyebrow={eyebrow}
          headingPart1={headingPart1}
          headingHighlight={headingHighlight}
          description={description}
        />

        {/* 3-Column Responsive Grid */}
        <ClubsGrid clubs={clubs} emptyMessage={emptyMessage} />
      </Container>
    </section>
  )
}
