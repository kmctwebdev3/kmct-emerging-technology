import type { MouPageData } from './types'
import ReusableHero from '@/components/reusable/ReusableHero'
import {
  MouSection,
  MouHighlightsSection,
  MouCTASection,
  MouGallerySection,
} from '@/components/sections/mou'
import React from 'react'

export interface MouTemplateProps {
  data: MouPageData
  children?: React.ReactNode
}

/**
 * MoU Page Template Component.
 * Establishes developer-owned section composition:
 * 1. ReusableHero (MoU Page Header & Banner)
 * 2. MouSection (Memorandum of Understanding Introduction)
 * 3. MouHighlightsSection (What Our MoUs Enable)
 * 4. MouCTASection (Building Partnerships for Progress)
 * 5. MouGallerySection (Our Management / MoU Gallery)
 */
export function MouTemplate({ data, children }: MouTemplateProps) {
  const showHero = data.visibility?.hero !== false
  const showIntro = data.visibility?.mouIntroduction !== false
  const showHighlights = data.visibility?.highlights !== false
  const showCTA = data.visibility?.cta !== false
  const showGallery = data.visibility?.gallery !== false

  const heroData = {
    title: data.hero?.title,
    description: data.hero?.description,
    backgroundImage: data.hero?.backgroundImage,
    imageAlt: data.hero?.imageAlt || data.hero?.title || 'MoU Hero Background',
  }

  return (
    <main data-template="mou" className="bg-white min-h-screen">
      {showHero && <ReusableHero data={heroData} />}
      {showIntro && data.mouIntroduction && <MouSection data={data.mouIntroduction} />}
      {showHighlights && data.highlights && <MouHighlightsSection data={data.highlights} />}
      {showCTA && data.cta && <MouCTASection data={data.cta} />}
      {showGallery && data.gallery && <MouGallerySection data={data.gallery} />}
      {children}
    </main>
  )
}

export default MouTemplate
