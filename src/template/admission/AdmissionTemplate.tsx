import type { AdmissionPageData } from './types'
import { admissionDefaults } from './defaults'
import ReusableHero from '@/components/reusable/ReusableHero'
import {
  AdmissionOverviewSection,
  AdmissionProcessSection,
  AdmissionSeatMatrixSection,
  AdmissionEligibilitySection,
  AdmissionFAQSection,
  AdmissionCTASection,
} from '@/components/sections/admission'

export interface AdmissionTemplateProps {
  data: AdmissionPageData
}

/**
 * Admission Page Template Component.
 * Establishes developer-owned section composition and rendering order matching About Us:
 * 1. ReusableHero (Page banner with title & subtitle)
 * 2. AdmissionOverviewSection (About admissions, lab image, narrative & explore button)
 * 3. AdmissionProcessSection (3-step admission journey)
 * 4. AdmissionSeatMatrixSection (Interactive program tabs, fee schedule, and quota breakdown)
 * 5. AdmissionEligibilitySection (Academic qualification cards with level filter)
 * 6. AdmissionFAQSection (Frequently asked questions accordion)
 * 7. AdmissionCTASection (Bottom call to action banner)
 */
export function AdmissionTemplate({ data }: AdmissionTemplateProps) {
  const safeData = data || admissionDefaults

  const showHero = safeData.visibility?.hero !== false
  const showOverview = safeData.visibility?.overview !== false
  const showProcess = safeData.visibility?.process !== false
  const showSeatMatrix = safeData.visibility?.seatMatrix !== false
  const showEligibility = safeData.visibility?.eligibility !== false
  const showFaqs = safeData.visibility?.faqs !== false
  const showCta = safeData.visibility?.cta !== false

  const heroData = {
    title: safeData.hero?.title || admissionDefaults.hero.title,
    description: safeData.hero?.description || admissionDefaults.hero.description,
    backgroundImage: safeData.hero?.backgroundImage || admissionDefaults.hero.backgroundImage,
    imageAlt:
      safeData.hero?.imageAlt ||
      safeData.hero?.title ||
      admissionDefaults.hero.imageAlt ||
      'Admission Hero Banner',
  }

  return (
    <main data-template="admission" className="bg-white">
      {showHero && <ReusableHero data={heroData} />}
      {showOverview && <AdmissionOverviewSection data={safeData.overview || admissionDefaults.overview} />}
      {showProcess && <AdmissionProcessSection data={safeData.process || admissionDefaults.process} />}
      {showSeatMatrix && <AdmissionSeatMatrixSection data={safeData.seatMatrix || admissionDefaults.seatMatrix} />}
      {showEligibility && <AdmissionEligibilitySection data={safeData.eligibility || admissionDefaults.eligibility} />}
      {showFaqs && <AdmissionFAQSection data={safeData.faqs || admissionDefaults.faqs} />}
      {showCta && <AdmissionCTASection data={safeData.cta || admissionDefaults.cta} />}
    </main>
  )
}

export default AdmissionTemplate
