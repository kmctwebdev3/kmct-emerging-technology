import type {
  ResearchAndDevelopmentPageData,
  ResearchAndDevelopmentSectionsVisibility,
} from './types'
import { researchAndDevelopmentDefaults } from './defaults'
import { resolveMediaField, resolveHeroData } from '../shared/resolve'

export function resolveResearchAndDevelopmentData(
  overrides?: Record<string, unknown> | null
): ResearchAndDevelopmentPageData {
  const raw =
    overrides && typeof overrides === 'object'
      ? ((overrides as Record<string, unknown>)['research-and-development'] ?? (overrides as Record<string, unknown>)['researchAndDevelopment'] ?? overrides)
      : overrides
  const rawOverrides = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>

  const heroOverride = (
    rawOverrides.hero && typeof rawOverrides.hero === 'object'
      ? rawOverrides.hero
      : undefined
  ) as Record<string, unknown> | undefined

  const overviewOverride = (
    rawOverrides.overview && typeof rawOverrides.overview === 'object'
      ? rawOverrides.overview
      : undefined
  ) as Record<string, unknown> | undefined

  const objectivesOverride = (
    rawOverrides.objectives && typeof rawOverrides.objectives === 'object'
      ? rawOverrides.objectives
      : undefined
  ) as Record<string, unknown> | undefined

  const facultyOverride = (
    rawOverrides.faculty && typeof rawOverrides.faculty === 'object'
      ? rawOverrides.faculty
      : undefined
  ) as Record<string, unknown> | undefined

  const highlightsOverride = (
    rawOverrides.highlights && typeof rawOverrides.highlights === 'object'
      ? rawOverrides.highlights
      : undefined
  ) as Record<string, unknown> | undefined

  const visibility: ResearchAndDevelopmentSectionsVisibility = {
    hero:
      typeof heroOverride?.enabled === 'boolean'
        ? heroOverride.enabled
        : researchAndDevelopmentDefaults.visibility?.hero ?? true,
    overview:
      typeof overviewOverride?.enabled === 'boolean'
        ? overviewOverride.enabled
        : researchAndDevelopmentDefaults.visibility?.overview ?? true,
    objectives:
      typeof objectivesOverride?.enabled === 'boolean'
        ? objectivesOverride.enabled
        : researchAndDevelopmentDefaults.visibility?.objectives ?? true,
    faculty:
      typeof facultyOverride?.enabled === 'boolean'
        ? facultyOverride.enabled
        : researchAndDevelopmentDefaults.visibility?.faculty ?? true,
    highlights:
      typeof highlightsOverride?.enabled === 'boolean'
        ? highlightsOverride.enabled
        : researchAndDevelopmentDefaults.visibility?.highlights ?? true,
  }

  const hero = resolveHeroData(heroOverride, researchAndDevelopmentDefaults.hero)

  // Resolve paragraphs from narrative description or fallback
  let paragraphs = researchAndDevelopmentDefaults.overview.paragraphs || []
  if (typeof overviewOverride?.description === 'string' && overviewOverride.description.trim().length > 0) {
    paragraphs = overviewOverride.description
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter((p) => p.length > 0)
  }

  const overview = {
    eyebrow:
      typeof overviewOverride?.eyebrow === 'string' && overviewOverride.eyebrow.trim()
        ? overviewOverride.eyebrow.trim()
        : researchAndDevelopmentDefaults.overview.eyebrow,
    title:
      typeof overviewOverride?.title === 'string' && overviewOverride.title.trim()
        ? overviewOverride.title.trim()
        : researchAndDevelopmentDefaults.overview.title,
    paragraphs,
    image:
      resolveMediaField(overviewOverride?.image) ||
      researchAndDevelopmentDefaults.overview.image,
    imageAlt:
      typeof overviewOverride?.imageAlt === 'string' && overviewOverride.imageAlt.trim()
        ? overviewOverride.imageAlt.trim()
        : researchAndDevelopmentDefaults.overview.imageAlt,
  }

  // Resolve Focus Areas & Objectives section
  let objectiveItems = researchAndDevelopmentDefaults.objectives?.items || []
  if (Array.isArray(objectivesOverride?.items) && objectivesOverride.items.length > 0) {
    objectiveItems = objectivesOverride.items.map((item: any, idx: number) => {
      const defaultItem = researchAndDevelopmentDefaults.objectives?.items?.[idx]
      return {
        id: item.id || `objective-${idx}`,
        number:
          typeof item.number === 'string' && item.number.trim()
            ? item.number.trim()
            : defaultItem?.number || String(idx + 1).padStart(2, '0'),
        icon:
          typeof item.icon === 'string' && item.icon.trim()
            ? item.icon.trim()
            : defaultItem?.icon || 'search',
        title:
          typeof item.title === 'string' && item.title.trim()
            ? item.title.trim()
            : defaultItem?.title || '',
        description:
          typeof item.description === 'string' && item.description.trim()
            ? item.description.trim()
            : defaultItem?.description || '',
      }
    })
  }

  const objectives = researchAndDevelopmentDefaults.objectives
    ? {
        eyebrow:
          typeof objectivesOverride?.eyebrow === 'string' && objectivesOverride.eyebrow.trim()
            ? objectivesOverride.eyebrow.trim()
            : researchAndDevelopmentDefaults.objectives.eyebrow,
        title:
          typeof objectivesOverride?.title === 'string' && objectivesOverride.title.trim()
            ? objectivesOverride.title.trim()
            : researchAndDevelopmentDefaults.objectives.title,
        items: objectiveItems,
      }
    : undefined

  // Resolve Faculty Coordinator section
  const faculty = researchAndDevelopmentDefaults.faculty
    ? {
        eyebrow:
          typeof facultyOverride?.eyebrow === 'string' && facultyOverride.eyebrow.trim()
            ? facultyOverride.eyebrow.trim()
            : researchAndDevelopmentDefaults.faculty.eyebrow,
        heading:
          typeof facultyOverride?.heading === 'string' && facultyOverride.heading.trim()
            ? facultyOverride.heading.trim()
            : researchAndDevelopmentDefaults.faculty.heading,
        message:
          typeof facultyOverride?.message === 'string' && facultyOverride.message.trim()
            ? facultyOverride.message.trim()
            : researchAndDevelopmentDefaults.faculty.message,
        name:
          typeof facultyOverride?.name === 'string' && facultyOverride.name.trim()
            ? facultyOverride.name.trim()
            : researchAndDevelopmentDefaults.faculty.name,
        designation:
          typeof facultyOverride?.designation === 'string' && facultyOverride.designation.trim()
            ? facultyOverride.designation.trim()
            : researchAndDevelopmentDefaults.faculty.designation,
        email:
          typeof facultyOverride?.email === 'string' && facultyOverride.email.trim()
            ? facultyOverride.email.trim()
            : researchAndDevelopmentDefaults.faculty.email,
        photo:
          resolveMediaField(facultyOverride?.photo) ||
          researchAndDevelopmentDefaults.faculty.photo,
      }
    : undefined

  // Resolve Highlights / Captured Moments section
  let highlightItems = researchAndDevelopmentDefaults.highlights?.items || []
  if (Array.isArray(highlightsOverride?.items) && highlightsOverride.items.length > 0) {
    highlightItems = highlightsOverride.items.map((item: any, idx: number) => {
      const defaultItem = researchAndDevelopmentDefaults.highlights?.items?.[idx]
      return {
        id: item.id || `highlight-${idx}`,
        title:
          typeof item.title === 'string' && item.title.trim()
            ? item.title.trim()
            : defaultItem?.title || '',
        description:
          typeof item.description === 'string' && item.description.trim()
            ? item.description.trim()
            : defaultItem?.description,
        image: resolveMediaField(item.image) || defaultItem?.image,
        imageAlt:
          typeof item.imageAlt === 'string' && item.imageAlt.trim()
            ? item.imageAlt.trim()
            : defaultItem?.imageAlt || defaultItem?.title || '',
      }
    })
  }

  const highlights = researchAndDevelopmentDefaults.highlights
    ? {
        eyebrow:
          typeof highlightsOverride?.eyebrow === 'string' && highlightsOverride.eyebrow.trim()
            ? highlightsOverride.eyebrow.trim()
            : researchAndDevelopmentDefaults.highlights.eyebrow,
        title:
          typeof highlightsOverride?.title === 'string' && highlightsOverride.title.trim()
            ? highlightsOverride.title.trim()
            : researchAndDevelopmentDefaults.highlights.title,
        items: highlightItems,
      }
    : undefined

  return {
    visibility,
    hero,
    overview,
    objectives,
    faculty,
    highlights,
  }
}
