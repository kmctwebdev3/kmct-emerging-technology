import type { PlacedStudentsPageData } from './types'
import ReusableHero from '@/components/reusable/ReusableHero'
import React from 'react'

export interface PlacedStudentsTemplateProps {
  data: PlacedStudentsPageData
  children?: React.ReactNode
}

/**
 * Placed Students Directory Template Component.
 * Composition:
 * 1. ReusableHero (Page Heading, Subtitle, and Optional Background Image from CMS)
 * 2. Children (12-Card Responsive Grid + Reusable Pagination Bar)
 */
export function PlacedStudentsTemplate({ data, children }: PlacedStudentsTemplateProps) {
  const showHero = data.visibility?.hero !== false

  const heroData = {
    title: data.hero.title,
    description: data.hero.description,
    backgroundImage: data.hero.backgroundImage,
    imageAlt: data.hero.imageAlt || data.hero.title || 'Placed Students Directory Hero Background',
  }

  return (
    <main data-template="placed-students" className="bg-white">
      {showHero && <ReusableHero data={heroData} />}
      {children}
    </main>
  )
}
