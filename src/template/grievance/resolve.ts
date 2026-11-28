import type {
  GrievancePageData,
  GrievanceHeroData,
  GrievanceOverviewData,
  GrievanceFormData,
  GrievanceSectionsVisibility,
} from './types'
import { grievanceDefaults } from './defaults'
import { resolveMediaField, resolveHeroData } from '../shared/resolve'

export function resolveGrievanceData(
  overrides?: Record<string, unknown>,
): GrievancePageData {
  let dataGroup = (overrides || {}) as Record<string, any>
  if (
    !('hero' in dataGroup || 'overview' in dataGroup || 'form' in dataGroup) &&
    dataGroup.grievance &&
    typeof dataGroup.grievance === 'object' &&
    ('hero' in dataGroup.grievance || 'overview' in dataGroup.grievance || 'form' in dataGroup.grievance)
  ) {
    dataGroup = dataGroup.grievance
  }

  const rawOverrides = (dataGroup || {}) as Record<string, unknown>

  const visibilityOverride = (rawOverrides.visibility && typeof rawOverrides.visibility === 'object'
    ? rawOverrides.visibility
    : {}) as Record<string, unknown>

  const heroOverride = (rawOverrides.hero && typeof rawOverrides.hero === 'object'
    ? rawOverrides.hero
    : {}) as Record<string, unknown>

  const overviewOverride = (rawOverrides.overview && typeof rawOverrides.overview === 'object'
    ? rawOverrides.overview
    : {}) as Record<string, unknown>

  const formOverride = (rawOverrides.form && typeof rawOverrides.form === 'object'
    ? rawOverrides.form
    : {}) as Record<string, unknown>

  const visibility: GrievanceSectionsVisibility = {
    hero: typeof heroOverride.enabled === 'boolean'
      ? heroOverride.enabled
      : typeof visibilityOverride.hero === 'boolean'
      ? visibilityOverride.hero
      : (grievanceDefaults.visibility?.hero ?? true),
    overview: typeof overviewOverride.enabled === 'boolean'
      ? overviewOverride.enabled
      : typeof visibilityOverride.overview === 'boolean'
      ? visibilityOverride.overview
      : (grievanceDefaults.visibility?.overview ?? true),
    form: typeof formOverride.enabled === 'boolean'
      ? formOverride.enabled
      : typeof visibilityOverride.form === 'boolean'
      ? visibilityOverride.form
      : (grievanceDefaults.visibility?.form ?? true),
  }

  const hero = resolveHeroData(heroOverride, grievanceDefaults.hero)

  const rawParagraphs = overviewOverride.paragraphs
  let resolvedParagraphs: string[] = grievanceDefaults.overview.paragraphs
  if (Array.isArray(rawParagraphs) && rawParagraphs.length > 0) {
    resolvedParagraphs = rawParagraphs
      .map((p) => (typeof p === 'string' ? p : p?.paragraph))
      .filter((p): p is string => typeof p === 'string' && p.trim().length > 0)
  }

  const overview: GrievanceOverviewData = {
    eyebrow:
      typeof overviewOverride.eyebrow === 'string' && overviewOverride.eyebrow.trim().length > 0
        ? overviewOverride.eyebrow.trim()
        : grievanceDefaults.overview.eyebrow,
    title:
      typeof overviewOverride.title === 'string' && overviewOverride.title.trim().length > 0
        ? overviewOverride.title.trim()
        : grievanceDefaults.overview.title,
    paragraphs: resolvedParagraphs.length > 0 ? resolvedParagraphs : grievanceDefaults.overview.paragraphs,
    image: resolveMediaField(overviewOverride.image) ?? grievanceDefaults.overview.image,
    imageAlt:
      typeof overviewOverride.imageAlt === 'string' && overviewOverride.imageAlt.trim().length > 0
        ? overviewOverride.imageAlt.trim()
        : grievanceDefaults.overview.imageAlt,
  }

  const form: GrievanceFormData = {
    cardTitle:
      typeof formOverride.cardTitle === 'string' && formOverride.cardTitle.trim().length > 0
        ? formOverride.cardTitle.trim()
        : grievanceDefaults.form.cardTitle,
    cardSubtitle:
      typeof formOverride.cardSubtitle === 'string' && formOverride.cardSubtitle.trim().length > 0
        ? formOverride.cardSubtitle.trim()
        : grievanceDefaults.form.cardSubtitle,
    contactEmail:
      typeof formOverride.contactEmail === 'string' && formOverride.contactEmail.trim().length > 0
        ? formOverride.contactEmail.trim()
        : (grievanceDefaults.form.contactEmail || 'sgc@kmctceet.org'),
    steps: grievanceDefaults.form.steps,
    departments: grievanceDefaults.form.departments,
    courses: grievanceDefaults.form.courses,
    cells: grievanceDefaults.form.cells,
    submitButtonText:
      typeof formOverride.submitButtonText === 'string' && formOverride.submitButtonText.trim().length > 0
        ? formOverride.submitButtonText.trim()
        : grievanceDefaults.form.submitButtonText,
  }

  return {
    hero,
    overview,
    form,
    visibility,
  }
}
