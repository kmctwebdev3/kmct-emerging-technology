import type { GalleryPageData } from './types'
import ReusableHero from '@/components/reusable/ReusableHero'
import React from 'react'

export interface GalleryTemplateProps {
  data: GalleryPageData
  children?: React.ReactNode
}

export function GalleryTemplate({ data, children }: GalleryTemplateProps) {
  const showHero = data.visibility?.hero !== false

  return (
    <main data-template="gallery" className="bg-white min-h-screen">
      {showHero && <ReusableHero data={data.hero} />}
      {children}
    </main>
  )
}
