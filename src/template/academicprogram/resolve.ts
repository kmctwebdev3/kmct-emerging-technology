import type {
  AcademicProgramPageData,
  AcademicProgramSectionsVisibility,
  AcademicProgramHeroData,
  AcademicProgramOverviewData,
  KeyLearningDimensionsData,
  ProgramOutcomesData,
  ProgramCurriculumData,
  ProgramSyllabusData,
  ProgramRecruitersData,
  ProgramCTAData,
} from './types'
import { academicProgramDefaults } from './defaults'
import { resolveMediaField, resolveHeroData } from '../shared/resolve'

export function resolveAcademicProgramData(
  overrides?: Record<string, unknown> | null,
): AcademicProgramPageData {
  const raw =
    overrides && typeof overrides === 'object'
      ? ((overrides as Record<string, unknown>)['academicprogram'] ?? (overrides as Record<string, unknown>)['academicProgram'] ?? overrides)
      : overrides
  const rawOverrides = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>

  const visibilityOverride = (
    rawOverrides.visibility && typeof rawOverrides.visibility === 'object'
      ? rawOverrides.visibility
      : {}
  ) as Record<string, unknown>

  const heroOverride = (
    rawOverrides.hero && typeof rawOverrides.hero === 'object' ? rawOverrides.hero : undefined
  ) as Record<string, unknown> | undefined

  const overviewOverride = (
    rawOverrides.overview && typeof rawOverrides.overview === 'object' ? rawOverrides.overview : undefined
  ) as Record<string, unknown> | undefined

  const dimensionsOverride = (
    rawOverrides.dimensions && typeof rawOverrides.dimensions === 'object' ? rawOverrides.dimensions : undefined
  ) as Record<string, unknown> | undefined

  const outcomesOverride = (
    rawOverrides.outcomes && typeof rawOverrides.outcomes === 'object' ? rawOverrides.outcomes : undefined
  ) as Record<string, unknown> | undefined

  const curriculumOverride = (
    rawOverrides.curriculum && typeof rawOverrides.curriculum === 'object' ? rawOverrides.curriculum : undefined
  ) as Record<string, unknown> | undefined

  const syllabusOverride = (
    rawOverrides.syllabus && typeof rawOverrides.syllabus === 'object' ? rawOverrides.syllabus : undefined
  ) as Record<string, unknown> | undefined

  const recruitersOverride = (
    rawOverrides.recruiters && typeof rawOverrides.recruiters === 'object' ? rawOverrides.recruiters : undefined
  ) as Record<string, unknown> | undefined

  const ctaOverride = (
    rawOverrides.cta && typeof rawOverrides.cta === 'object' ? rawOverrides.cta : undefined
  ) as Record<string, unknown> | undefined

  const visibility: AcademicProgramSectionsVisibility = {
    hero:
      typeof heroOverride?.enabled === 'boolean'
        ? heroOverride.enabled
        : typeof visibilityOverride.hero === 'boolean'
        ? (visibilityOverride.hero as boolean)
        : (academicProgramDefaults.visibility?.hero ?? true),
    overview:
      typeof overviewOverride?.enabled === 'boolean'
        ? overviewOverride.enabled
        : typeof visibilityOverride.overview === 'boolean'
        ? (visibilityOverride.overview as boolean)
        : (academicProgramDefaults.visibility?.overview ?? true),
    dimensions:
      typeof dimensionsOverride?.enabled === 'boolean'
        ? dimensionsOverride.enabled
        : typeof visibilityOverride.dimensions === 'boolean'
        ? (visibilityOverride.dimensions as boolean)
        : (academicProgramDefaults.visibility?.dimensions ?? true),
    outcomes:
      typeof outcomesOverride?.enabled === 'boolean'
        ? outcomesOverride.enabled
        : typeof visibilityOverride.outcomes === 'boolean'
        ? (visibilityOverride.outcomes as boolean)
        : (academicProgramDefaults.visibility?.outcomes ?? true),
    curriculum:
      typeof curriculumOverride?.enabled === 'boolean'
        ? curriculumOverride.enabled
        : typeof visibilityOverride.curriculum === 'boolean'
        ? (visibilityOverride.curriculum as boolean)
        : (academicProgramDefaults.visibility?.curriculum ?? true),
    syllabus:
      typeof syllabusOverride?.enabled === 'boolean'
        ? syllabusOverride.enabled
        : typeof visibilityOverride.syllabus === 'boolean'
        ? (visibilityOverride.syllabus as boolean)
        : (academicProgramDefaults.visibility?.syllabus ?? true),
    recruiters:
      typeof recruitersOverride?.enabled === 'boolean'
        ? recruitersOverride.enabled
        : typeof visibilityOverride.recruiters === 'boolean'
        ? (visibilityOverride.recruiters as boolean)
        : (academicProgramDefaults.visibility?.recruiters ?? true),
    cta:
      typeof ctaOverride?.enabled === 'boolean'
        ? ctaOverride.enabled
        : typeof visibilityOverride.cta === 'boolean'
        ? (visibilityOverride.cta as boolean)
        : (academicProgramDefaults.visibility?.cta ?? true),
  }

  const hero = resolveHeroData(heroOverride, academicProgramDefaults.hero)

  const rawParagraphs = overviewOverride?.paragraphs
  let resolvedParagraphs: string[] = academicProgramDefaults.overview.paragraphs
  if (Array.isArray(rawParagraphs) && rawParagraphs.length > 0) {
    resolvedParagraphs = rawParagraphs
      .map((p) => (typeof p === 'string' ? p : p?.paragraph))
      .filter((p): p is string => typeof p === 'string' && p.trim().length > 0)
  }

  const overview: AcademicProgramOverviewData = {
    eyebrow:
      typeof overviewOverride?.eyebrow === 'string' && overviewOverride.eyebrow.trim()
        ? overviewOverride.eyebrow.trim()
        : academicProgramDefaults.overview.eyebrow,
    title:
      typeof overviewOverride?.title === 'string' && overviewOverride.title.trim()
        ? overviewOverride.title.trim()
        : academicProgramDefaults.overview.title,
    paragraphs: resolvedParagraphs.length > 0 ? resolvedParagraphs : academicProgramDefaults.overview.paragraphs,
    image:
      resolveMediaField(overviewOverride?.image) ?? academicProgramDefaults.overview.image,
    imageAlt:
      typeof overviewOverride?.imageAlt === 'string' && overviewOverride.imageAlt.trim()
        ? overviewOverride.imageAlt.trim()
        : academicProgramDefaults.overview.imageAlt,
    badgeText:
      typeof overviewOverride?.badgeText === 'string' && overviewOverride.badgeText.trim()
        ? overviewOverride.badgeText.trim()
        : academicProgramDefaults.overview.badgeText,
    ctaText:
      typeof overviewOverride?.ctaText === 'string' && overviewOverride.ctaText.trim()
        ? overviewOverride.ctaText.trim()
        : academicProgramDefaults.overview.ctaText,
    ctaLink:
      typeof overviewOverride?.ctaLink === 'string' && overviewOverride.ctaLink.trim()
        ? overviewOverride.ctaLink.trim()
        : academicProgramDefaults.overview.ctaLink,
  }

  const dimensions: KeyLearningDimensionsData = {
    eyebrow:
      typeof dimensionsOverride?.eyebrow === 'string' && dimensionsOverride.eyebrow.trim()
        ? dimensionsOverride.eyebrow.trim()
        : academicProgramDefaults.dimensions.eyebrow,
    title:
      typeof dimensionsOverride?.title === 'string' && dimensionsOverride.title.trim()
        ? dimensionsOverride.title.trim()
        : academicProgramDefaults.dimensions.title,
    description:
      typeof dimensionsOverride?.description === 'string' && dimensionsOverride.description.trim()
        ? dimensionsOverride.description.trim()
        : academicProgramDefaults.dimensions.description,
    dimensions:
      Array.isArray(dimensionsOverride?.dimensions) && dimensionsOverride.dimensions.length > 0
        ? (dimensionsOverride.dimensions as any).map((item: any, idx: number) => ({
            id: item.id || `dim-${idx}`,
            number: item.number || String(idx + 1).padStart(2, '0'),
            title: item.title || `Dimension ${idx + 1}`,
            description: item.description || '',
            icon: item.icon || 'code',
            tags: Array.isArray(item.tags)
              ? item.tags
                  .map((t: any) => (typeof t === 'string' ? t : t?.tag))
                  .filter((t: any): t is string => typeof t === 'string' && t.trim().length > 0)
              : [],
          }))
        : academicProgramDefaults.dimensions.dimensions,
  }

  const resolveOutcomeList = (items: any, fallback: any[]) => {
    if (Array.isArray(items) && items.length > 0) {
      return items.map((item: any, idx: number) => ({
        id: item.id || `outcome-${idx}`,
        number: item.number || String(idx + 1).padStart(2, '0'),
        badge: item.badge || '',
        title: item.title || '',
        description: item.description || '',
      }))
    }
    return fallback
  }

  const outcomes: ProgramOutcomesData = {
    eyebrow:
      typeof outcomesOverride?.eyebrow === 'string' && outcomesOverride.eyebrow.trim()
        ? outcomesOverride.eyebrow.trim()
        : academicProgramDefaults.outcomes.eyebrow,
    title:
      typeof outcomesOverride?.title === 'string' && outcomesOverride.title.trim()
        ? outcomesOverride.title.trim()
        : academicProgramDefaults.outcomes.title,
    highlightWord:
      typeof outcomesOverride?.highlightWord === 'string' && outcomesOverride.highlightWord.trim()
        ? outcomesOverride.highlightWord.trim()
        : academicProgramDefaults.outcomes.highlightWord,
    description:
      typeof outcomesOverride?.description === 'string' && outcomesOverride.description.trim()
        ? outcomesOverride.description.trim()
        : academicProgramDefaults.outcomes.description,
    pos: resolveOutcomeList(outcomesOverride?.pos, academicProgramDefaults.outcomes.pos),
    psos: resolveOutcomeList(outcomesOverride?.psos, academicProgramDefaults.outcomes.psos),
    peos: resolveOutcomeList(outcomesOverride?.peos, academicProgramDefaults.outcomes.peos),
  }

  const curriculum: ProgramCurriculumData = {
    eyebrow:
      typeof curriculumOverride?.eyebrow === 'string' && curriculumOverride.eyebrow.trim()
        ? curriculumOverride.eyebrow.trim()
        : academicProgramDefaults.curriculum.eyebrow,
    title:
      typeof curriculumOverride?.title === 'string' && curriculumOverride.title.trim()
        ? curriculumOverride.title.trim()
        : academicProgramDefaults.curriculum.title,
    description:
      typeof curriculumOverride?.description === 'string' && curriculumOverride.description.trim()
        ? curriculumOverride.description.trim()
        : academicProgramDefaults.curriculum.description,
    schemes:
      Array.isArray(curriculumOverride?.schemes) && curriculumOverride.schemes.length > 0
        ? (curriculumOverride.schemes as any).map((item: any, idx: number) => ({
            id: item.id || `scheme-${idx}`,
            regulationBadge: item.regulationBadge || '',
            title: item.title || '',
            fileInfo: item.fileInfo || '',
            downloadUrl: item.downloadUrl || '',
          }))
        : academicProgramDefaults.curriculum.schemes,
  }

  const syllabus: ProgramSyllabusData = {
    eyebrow:
      typeof syllabusOverride?.eyebrow === 'string' && syllabusOverride.eyebrow.trim()
        ? syllabusOverride.eyebrow.trim()
        : academicProgramDefaults.syllabus.eyebrow,
    title:
      typeof syllabusOverride?.title === 'string' && syllabusOverride.title.trim()
        ? syllabusOverride.title.trim()
        : academicProgramDefaults.syllabus.title,
    description:
      typeof syllabusOverride?.description === 'string' && syllabusOverride.description.trim()
        ? syllabusOverride.description.trim()
        : academicProgramDefaults.syllabus.description,
    cardBadge:
      typeof syllabusOverride?.cardBadge === 'string' && syllabusOverride.cardBadge.trim()
        ? syllabusOverride.cardBadge.trim()
        : academicProgramDefaults.syllabus.cardBadge,
    cardTitle:
      typeof syllabusOverride?.cardTitle === 'string' && syllabusOverride.cardTitle.trim()
        ? syllabusOverride.cardTitle.trim()
        : academicProgramDefaults.syllabus.cardTitle,
    cardDescription:
      typeof syllabusOverride?.cardDescription === 'string' && syllabusOverride.cardDescription.trim()
        ? syllabusOverride.cardDescription.trim()
        : academicProgramDefaults.syllabus.cardDescription,
    downloadButtonText:
      typeof syllabusOverride?.downloadButtonText === 'string' && syllabusOverride.downloadButtonText.trim()
        ? syllabusOverride.downloadButtonText.trim()
        : academicProgramDefaults.syllabus.downloadButtonText,
    downloadUrl:
      typeof syllabusOverride?.downloadUrl === 'string' && syllabusOverride.downloadUrl.trim()
        ? syllabusOverride.downloadUrl.trim()
        : academicProgramDefaults.syllabus.downloadUrl,
  }

  const recruiters: ProgramRecruitersData = {
    title:
      typeof recruitersOverride?.title === 'string' && recruitersOverride.title.trim()
        ? recruitersOverride.title.trim()
        : academicProgramDefaults.recruiters.title,
    description:
      typeof recruitersOverride?.description === 'string' && recruitersOverride.description.trim()
        ? recruitersOverride.description.trim()
        : academicProgramDefaults.recruiters.description,
    recruiters:
      Array.isArray(recruitersOverride?.recruiters) && recruitersOverride.recruiters.length > 0
        ? (recruitersOverride.recruiters as any).map((item: any, idx: number) => ({
            id: item.id || `recruiter-${idx}`,
            name: item.name || `Partner ${idx + 1}`,
            logo: resolveMediaField(item.logo),
          }))
        : academicProgramDefaults.recruiters.recruiters,
  }

  const cta: ProgramCTAData = {
    title:
      typeof ctaOverride?.title === 'string' && ctaOverride.title.trim()
        ? ctaOverride.title.trim()
        : academicProgramDefaults.cta.title,
    description:
      typeof ctaOverride?.description === 'string' && ctaOverride.description.trim()
        ? ctaOverride.description.trim()
        : academicProgramDefaults.cta.description,
    buttonText:
      typeof ctaOverride?.buttonText === 'string' && ctaOverride.buttonText.trim()
        ? ctaOverride.buttonText.trim()
        : academicProgramDefaults.cta.buttonText,
    buttonLink:
      typeof ctaOverride?.buttonLink === 'string' && ctaOverride.buttonLink.trim()
        ? ctaOverride.buttonLink.trim()
        : academicProgramDefaults.cta.buttonLink,
  }

  return {
    hero,
    overview,
    dimensions,
    outcomes,
    curriculum,
    syllabus,
    recruiters,
    cta,
    visibility,
  }
}
