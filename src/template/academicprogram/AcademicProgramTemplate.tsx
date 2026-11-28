import type { AcademicProgramPageData } from './types'
import ReusableHero from '@/components/reusable/ReusableHero'
import {
  AcademicProgramOverviewSection,
  AcademicProgramDimensionsSection,
  AcademicProgramOutcomesSection,
  AcademicProgramCurriculumSection,
  AcademicProgramSyllabusSection,
  AcademicProgramRecruitersSection,
  AcademicProgramCTASection,
} from '@/components/sections/academicprogram'

export interface AcademicProgramTemplateProps {
  data: AcademicProgramPageData
}

/**
 * Academic Program Page Template Component.
 * Establishes developer-owned section composition and rendering order:
 * 1. Hero
 * 2. Overview ("More Than Degree, A World Of Possibilities")
 * 3. Key Learning Dimensions (Deep maroon banner + 3 dimension cards)
 * 4. Program Outcomes (POs / PSOs / PEOs filterable tab cards)
 * 5. Curriculum (KTU regulation schemes with download buttons)
 * 6. Program Syllabus (University Prescribed Syllabus card)
 * 7. Recruiters (Deep maroon banner with brand logo pills)
 * 8. CTA ("Ready to lead the future?")
 */
export function AcademicProgramTemplate({ data }: AcademicProgramTemplateProps) {
  const showHero = data.visibility?.hero !== false
  const showOverview = data.visibility?.overview !== false
  const showDimensions = data.visibility?.dimensions !== false
  const showOutcomes = data.visibility?.outcomes !== false
  const showCurriculum = data.visibility?.curriculum !== false
  const showSyllabus = data.visibility?.syllabus !== false
  const showRecruiters = data.visibility?.recruiters !== false
  const showCTA = data.visibility?.cta !== false

  const heroData = {
    title: data.hero.title,
    description: data.hero.description,
    backgroundImage: data.hero.backgroundImage,
    imageAlt: data.hero.imageAlt || data.hero.title || 'Academic Program Hero Background',
  }

  return (
    <main data-template="academicprogram" className="bg-background">
      {showHero && <ReusableHero data={heroData} />}
      {showOverview && <AcademicProgramOverviewSection data={data.overview} />}
      {showDimensions && <AcademicProgramDimensionsSection data={data.dimensions} />}
      {showOutcomes && <AcademicProgramOutcomesSection data={data.outcomes} />}
      {showCurriculum && <AcademicProgramCurriculumSection data={data.curriculum} />}
      {showSyllabus && <AcademicProgramSyllabusSection data={data.syllabus} />}
      {showRecruiters && <AcademicProgramRecruitersSection data={data.recruiters} />}
      {showCTA && <AcademicProgramCTASection data={data.cta} />}
    </main>
  )
}
