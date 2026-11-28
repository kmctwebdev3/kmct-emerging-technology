import type { PrincipalDeskPageData } from './types'
import { principalDeskDefaults } from './defaults'
import ReusableHero from '@/components/reusable/ReusableHero'
import { PrincipalDeskSection } from '@/components/sections/principalDesk'

export interface PrincipalDeskTemplateProps {
  data: PrincipalDeskPageData
}

/**
 * Principal Desk Page Template Component.
 * Flow matching KMCT Architecture:
 * 1. ReusableHero (Page hero banner, title, description)
 * 2. PrincipalDeskSection (Portrait photo, eyebrow, title, byline, message narrative, and credentials)
 */
export function PrincipalDeskTemplate({ data }: PrincipalDeskTemplateProps) {
  const safeData = data || principalDeskDefaults
  const showHero = safeData.visibility?.hero !== false
  const showDesk = safeData.visibility?.desk !== false

  const heroData = {
    title: safeData.hero?.title || principalDeskDefaults.hero.title,
    description: safeData.hero?.description || principalDeskDefaults.hero.description,
    backgroundImage: safeData.hero?.backgroundImage || principalDeskDefaults.hero.backgroundImage,
    imageAlt:
      safeData.hero?.imageAlt ||
      safeData.hero?.title ||
      principalDeskDefaults.hero.imageAlt ||
      'Hero Image',
  }

  return (
    <main data-template="principal-desk" className="bg-white">
      {showHero && <ReusableHero data={heroData} />}
      {showDesk && <PrincipalDeskSection data={safeData.desk || principalDeskDefaults.desk} />}
    </main>
  )
}

export default PrincipalDeskTemplate
