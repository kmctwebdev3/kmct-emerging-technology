import type { CommitteesAndCellsPageData } from './types'
import ReusableHero from '@/components/reusable/ReusableHero'
import { CommitteesListSection } from '@/components/sections/committees'
import React from 'react'

export interface CommitteesAndCellsTemplateProps {
  data: CommitteesAndCellsPageData
  children?: React.ReactNode
}

/**
 * Committees and Cells Page Template Component.
 * Establishes developer-owned section composition:
 * 1. ReusableHero (Committees and Cells Header & Banner)
 * 2. CommitteesListSection (Committees directory cards & interactive member roster modal)
 */
export function CommitteesAndCellsTemplate({ data, children }: CommitteesAndCellsTemplateProps) {
  const showHero = data.visibility?.hero !== false
  const showCommitteesList = data.visibility?.committeesList !== false

  const heroData = {
    title: data.hero?.title,
    description: data.hero?.description,
    backgroundImage: data.hero?.backgroundImage,
    imageAlt: data.hero?.imageAlt || data.hero?.title || 'Committees and Cells Hero Background',
  }

  return (
    <main data-template="committees-and-cells" className="bg-background min-h-screen">
      {showHero && <ReusableHero data={heroData} />}
      {showCommitteesList && data.committeesList && (
        <CommitteesListSection data={data.committeesList} />
      )}
    </main>
  )
}

export default CommitteesAndCellsTemplate
