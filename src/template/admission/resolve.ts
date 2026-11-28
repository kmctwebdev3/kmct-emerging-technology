import type {
  AdmissionPageData,
  AdmissionHeroData,
  AdmissionOverviewData,
  AdmissionProcessData,
  AdmissionSeatMatrixData,
  AdmissionEligibilityData,
  AdmissionFAQData,
  AdmissionCTAData,
  AdmissionSectionsVisibility,
} from './types'
import { admissionDefaults } from './defaults'
import { resolveMediaField, resolveHeroData } from '../shared/resolve'

export function resolveAdmissionData(
  overrides?: Record<string, unknown>,
): AdmissionPageData {
  let dataGroup = (overrides || {}) as Record<string, any>

  // Unpack if overrides is wrapped in template key
  if (
    !('hero' in dataGroup || 'overview' in dataGroup || 'process' in dataGroup) &&
    (dataGroup.admission || dataGroup['admission-template'])
  ) {
    dataGroup = dataGroup.admission || dataGroup['admission-template']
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

  const processOverride = (rawOverrides.process && typeof rawOverrides.process === 'object'
    ? rawOverrides.process
    : {}) as Record<string, unknown>

  const seatMatrixOverride = (rawOverrides.seatMatrix && typeof rawOverrides.seatMatrix === 'object'
    ? rawOverrides.seatMatrix
    : {}) as Record<string, unknown>

  const eligibilityOverride = (rawOverrides.eligibility && typeof rawOverrides.eligibility === 'object'
    ? rawOverrides.eligibility
    : {}) as Record<string, unknown>

  const faqsOverride = (rawOverrides.faqs && typeof rawOverrides.faqs === 'object'
    ? rawOverrides.faqs
    : {}) as Record<string, unknown>

  const ctaOverride = (rawOverrides.cta && typeof rawOverrides.cta === 'object'
    ? rawOverrides.cta
    : {}) as Record<string, unknown>

  // 1. Resolve Section Visibility
  const visibility: AdmissionSectionsVisibility = {
    hero:
      typeof heroOverride.enabled === 'boolean'
        ? heroOverride.enabled
        : typeof visibilityOverride.hero === 'boolean'
          ? visibilityOverride.hero
          : (admissionDefaults.visibility?.hero ?? true),
    overview:
      typeof overviewOverride.enabled === 'boolean'
        ? overviewOverride.enabled
        : typeof visibilityOverride.overview === 'boolean'
          ? visibilityOverride.overview
          : (admissionDefaults.visibility?.overview ?? true),
    process:
      typeof processOverride.enabled === 'boolean'
        ? processOverride.enabled
        : typeof visibilityOverride.process === 'boolean'
          ? visibilityOverride.process
          : (admissionDefaults.visibility?.process ?? true),
    seatMatrix:
      typeof seatMatrixOverride.enabled === 'boolean'
        ? seatMatrixOverride.enabled
        : typeof visibilityOverride.seatMatrix === 'boolean'
          ? visibilityOverride.seatMatrix
          : (admissionDefaults.visibility?.seatMatrix ?? true),
    eligibility:
      typeof eligibilityOverride.enabled === 'boolean'
        ? eligibilityOverride.enabled
        : typeof visibilityOverride.eligibility === 'boolean'
          ? visibilityOverride.eligibility
          : (admissionDefaults.visibility?.eligibility ?? true),
    faqs:
      typeof faqsOverride.enabled === 'boolean'
        ? faqsOverride.enabled
        : typeof visibilityOverride.faqs === 'boolean'
          ? visibilityOverride.faqs
          : (admissionDefaults.visibility?.faqs ?? true),
    cta:
      typeof ctaOverride.enabled === 'boolean'
        ? ctaOverride.enabled
        : typeof visibilityOverride.cta === 'boolean'
          ? visibilityOverride.cta
          : (admissionDefaults.visibility?.cta ?? true),
  }

  // 2. Resolve Hero Data
  const hero = resolveHeroData(heroOverride, admissionDefaults.hero)

  // 3. Resolve Overview Data
  const overviewImage = resolveMediaField(overviewOverride.image)
  const overview: AdmissionOverviewData = {
    eyebrow:
      typeof overviewOverride.eyebrow === 'string' && overviewOverride.eyebrow.trim().length > 0
        ? overviewOverride.eyebrow.trim()
        : admissionDefaults.overview.eyebrow,
    title:
      typeof overviewOverride.title === 'string' && overviewOverride.title.trim().length > 0
        ? overviewOverride.title.trim()
        : admissionDefaults.overview.title,
    description:
      typeof overviewOverride.description === 'string' && overviewOverride.description.trim().length > 0
        ? overviewOverride.description.trim()
        : admissionDefaults.overview.description,
    image: overviewImage || admissionDefaults.overview.image,
    imageAlt:
      typeof overviewOverride.imageAlt === 'string' && overviewOverride.imageAlt.trim().length > 0
        ? overviewOverride.imageAlt.trim()
        : admissionDefaults.overview.imageAlt,
    buttonText:
      typeof overviewOverride.buttonText === 'string' && overviewOverride.buttonText.trim().length > 0
        ? overviewOverride.buttonText.trim()
        : admissionDefaults.overview.buttonText,
    buttonLink:
      typeof overviewOverride.buttonLink === 'string' && overviewOverride.buttonLink.trim().length > 0
        ? overviewOverride.buttonLink.trim()
        : admissionDefaults.overview.buttonLink,
  }

  // 4. Resolve 3-Step Process
  const rawSteps = processOverride.steps
  const steps =
    Array.isArray(rawSteps) && rawSteps.length > 0
      ? rawSteps.map((step: any, idx: number) => ({
          step: typeof step.step === 'string' && step.step.trim().length > 0 ? step.step.trim() : `0${idx + 1}`,
          title: typeof step.title === 'string' && step.title.trim().length > 0 ? step.title.trim() : '',
          description: typeof step.description === 'string' ? step.description.trim() : '',
        }))
      : admissionDefaults.process.steps

  const process: AdmissionProcessData = {
    eyebrow:
      typeof processOverride.eyebrow === 'string' && processOverride.eyebrow.trim().length > 0
        ? processOverride.eyebrow.trim()
        : admissionDefaults.process.eyebrow,
    title:
      typeof processOverride.title === 'string' && processOverride.title.trim().length > 0
        ? processOverride.title.trim()
        : admissionDefaults.process.title,
    steps,
  }

  // 5. Resolve Seat Matrix & Fees
  const rawPrograms = seatMatrixOverride.programs
  const programs =
    Array.isArray(rawPrograms) && rawPrograms.length > 0
      ? rawPrograms.map((p: any, idx: number) => {
          const defaultProg = admissionDefaults.seatMatrix.programs[idx] || admissionDefaults.seatMatrix.programs[0]
          return {
            id: p.id || defaultProg?.id || `prog-${idx}`,
            name: typeof p.name === 'string' && p.name.trim().length > 0 ? p.name.trim() : defaultProg?.name || `Program ${idx + 1}`,
            code: typeof p.code === 'string' ? p.code.trim() : defaultProg?.code,
            duration: typeof p.duration === 'string' ? p.duration.trim() : defaultProg?.duration || '4 years',
            totalIntake: typeof p.totalIntake === 'number' ? p.totalIntake : defaultProg?.totalIntake || 60,
            annualFee: typeof p.annualFee === 'string' ? p.annualFee.trim() : defaultProg?.annualFee || '20,000',
            totalProgramFee: typeof p.totalProgramFee === 'string' ? p.totalProgramFee.trim() : defaultProg?.totalProgramFee || '₹1.00 lakh',
            programDetailsLink: typeof p.programDetailsLink === 'string' ? p.programDetailsLink.trim() : defaultProg?.programDetailsLink || '/departments',
            meritSeats: typeof p.meritSeats === 'number' ? p.meritSeats : defaultProg?.meritSeats || 30,
            managementSeats: typeof p.managementSeats === 'number' ? p.managementSeats : defaultProg?.managementSeats || 21,
            nriSeats: typeof p.nriSeats === 'number' ? p.nriSeats : defaultProg?.nriSeats || 9,
            meritFee: typeof p.meritFee === 'string' ? p.meritFee : defaultProg?.meritFee || '₹45,000 / yr',
            managementFee: typeof p.managementFee === 'string' ? p.managementFee : defaultProg?.managementFee || '₹75,000 / yr',
            nriFee: typeof p.nriFee === 'string' ? p.nriFee : defaultProg?.nriFee || '₹1,25,000 / yr',
            specialFee: typeof p.specialFee === 'string' ? p.specialFee : defaultProg?.specialFee || '20000',
            eligibility: typeof p.eligibility === 'string' ? p.eligibility : defaultProg?.eligibility || '45% PCM in +2',
            feeRows: Array.isArray(p.feeRows) && p.feeRows.length > 0
              ? p.feeRows.map((r: any, rIdx: number) => ({
                  category: r.category !== undefined ? r.category : rIdx + 1,
                  cbseMark: typeof r.cbseMark === 'string' ? r.cbseMark : '100%',
                  stateMark: typeof r.stateMark === 'string' ? r.stateMark : '100%',
                  keamRank: typeof r.keamRank === 'string' ? r.keamRank : '1- 5000',
                  tuitionFee: typeof r.tuitionFee === 'string' ? r.tuitionFee : 'Nil',
                  tuitionFeeBoth: typeof r.tuitionFeeBoth === 'string' ? r.tuitionFeeBoth : 'Nil',
                  specialFee: typeof r.specialFee === 'string' ? r.specialFee : '20000',
                  otherFee: typeof r.otherFee === 'string' ? r.otherFee : '4500',
                }))
              : defaultProg?.feeRows || [],
          }
        })
      : admissionDefaults.seatMatrix.programs

  const seatMatrix: AdmissionSeatMatrixData = {
    eyebrow:
      typeof seatMatrixOverride.eyebrow === 'string' && seatMatrixOverride.eyebrow.trim().length > 0
        ? seatMatrixOverride.eyebrow.trim()
        : admissionDefaults.seatMatrix.eyebrow,
    title:
      typeof seatMatrixOverride.title === 'string' && seatMatrixOverride.title.trim().length > 0
        ? seatMatrixOverride.title.trim()
        : admissionDefaults.seatMatrix.title,
    cardBadge:
      typeof seatMatrixOverride.cardBadge === 'string' && seatMatrixOverride.cardBadge.trim().length > 0
        ? seatMatrixOverride.cardBadge.trim()
        : admissionDefaults.seatMatrix.cardBadge || 'FEE STRUCTURE & SCHOLARSHIPS',
    subBadge:
      typeof seatMatrixOverride.subBadge === 'string' && seatMatrixOverride.subBadge.trim().length > 0
        ? seatMatrixOverride.subBadge.trim()
        : admissionDefaults.seatMatrix.subBadge || 'PROGRAMME FEE DETAILS',
    academicYear:
      typeof seatMatrixOverride.academicYear === 'string' && seatMatrixOverride.academicYear.trim().length > 0
        ? seatMatrixOverride.academicYear.trim()
        : admissionDefaults.seatMatrix.academicYear,
    footnote:
      typeof seatMatrixOverride.footnote === 'string' && seatMatrixOverride.footnote.trim().length > 0
        ? seatMatrixOverride.footnote.trim()
        : admissionDefaults.seatMatrix.footnote || 'Indicative fee · scholarships may apply',
    downloadBrochureText:
      typeof seatMatrixOverride.downloadBrochureText === 'string'
        ? seatMatrixOverride.downloadBrochureText.trim()
        : admissionDefaults.seatMatrix.downloadBrochureText,
    downloadBrochureLink:
      typeof seatMatrixOverride.downloadBrochureLink === 'string'
        ? seatMatrixOverride.downloadBrochureLink.trim()
        : admissionDefaults.seatMatrix.downloadBrochureLink,
    programs,
  }


  // 6. Resolve Eligibility
  const rawLevels = eligibilityOverride.levels
  const levels =
    Array.isArray(rawLevels) && rawLevels.length > 0
      ? rawLevels.map((lvl: any, lIdx: number) => {
          const defaultLevel = admissionDefaults.eligibility.levels[lIdx] || admissionDefaults.eligibility.levels[0]
          const levelName = typeof lvl.level === 'string' && lvl.level.trim().length > 0 ? lvl.level.trim() : defaultLevel?.level || 'UG'

          let courses = []
          if (Array.isArray(lvl.courses) && lvl.courses.length > 0) {
            courses = lvl.courses.map((crs: any, cIdx: number) => {
              const defaultCourse = defaultLevel?.courses?.[cIdx] || defaultLevel?.courses?.[0]
              return {
                courseName: typeof crs.courseName === 'string' && crs.courseName.trim().length > 0 ? crs.courseName.trim() : defaultCourse?.courseName || 'B.Tech',
                criteria: Array.isArray(crs.criteria) && crs.criteria.length > 0
                  ? crs.criteria.map((c: any, crtIdx: number) => ({
                      number: typeof c.number === 'string' ? c.number : `0${crtIdx + 1}`,
                      title: typeof c.title === 'string' ? c.title.trim() : '',
                      description: typeof c.description === 'string' ? c.description.trim() : '',
                      iconType: c.iconType || 'qualification',
                    }))
                  : defaultCourse?.criteria || [],
              }
            })
          } else if (Array.isArray(lvl.criteria) && lvl.criteria.length > 0) {
            // Backward-compatibility: If criteria was stored directly on level
            courses = [
              {
                courseName: levelName,
                criteria: lvl.criteria.map((c: any, crtIdx: number) => ({
                  number: typeof c.number === 'string' ? c.number : `0${crtIdx + 1}`,
                  title: typeof c.title === 'string' ? c.title.trim() : '',
                  description: typeof c.description === 'string' ? c.description.trim() : '',
                  iconType: c.iconType || 'qualification',
                })),
              },
            ]
          } else {
            courses = defaultLevel?.courses || []
          }

          return {
            level: levelName,
            courses,
            criteria: Array.isArray(lvl.criteria) ? lvl.criteria : undefined,
          }
        })
      : admissionDefaults.eligibility.levels

  const eligibility: AdmissionEligibilityData = {
    eyebrow:
      typeof eligibilityOverride.eyebrow === 'string' && eligibilityOverride.eyebrow.trim().length > 0
        ? eligibilityOverride.eyebrow.trim()
        : admissionDefaults.eligibility.eyebrow,
    title:
      typeof eligibilityOverride.title === 'string' && eligibilityOverride.title.trim().length > 0
        ? eligibilityOverride.title.trim()
        : admissionDefaults.eligibility.title,
    levels,
  }

  // 7. Resolve FAQs
  const rawFaqItems = faqsOverride.items
  const faqItems =
    Array.isArray(rawFaqItems) && rawFaqItems.length > 0
      ? rawFaqItems
          .map((item: any) => ({
            question: typeof item.question === 'string' ? item.question.trim() : '',
            answer: typeof item.answer === 'string' ? item.answer.trim() : '',
          }))
          .filter((item) => item.question.length > 0)
      : admissionDefaults.faqs.items

  const faqs: AdmissionFAQData = {
    eyebrow:
      typeof faqsOverride.eyebrow === 'string' && faqsOverride.eyebrow.trim().length > 0
        ? faqsOverride.eyebrow.trim()
        : admissionDefaults.faqs.eyebrow,
    title:
      typeof faqsOverride.title === 'string' && faqsOverride.title.trim().length > 0
        ? faqsOverride.title.trim()
        : admissionDefaults.faqs.title,
    subtitle:
      typeof faqsOverride.subtitle === 'string' && faqsOverride.subtitle.trim().length > 0
        ? faqsOverride.subtitle.trim()
        : admissionDefaults.faqs.subtitle,
    items: faqItems.length > 0 ? faqItems : admissionDefaults.faqs.items,
  }

  // 8. Resolve CTA
  const cta: AdmissionCTAData = {
    title:
      typeof ctaOverride.title === 'string' && ctaOverride.title.trim().length > 0
        ? ctaOverride.title.trim()
        : admissionDefaults.cta.title,
    description:
      typeof ctaOverride.description === 'string' && ctaOverride.description.trim().length > 0
        ? ctaOverride.description.trim()
        : admissionDefaults.cta.description,
    buttonText:
      typeof ctaOverride.buttonText === 'string' && ctaOverride.buttonText.trim().length > 0
        ? ctaOverride.buttonText.trim()
        : admissionDefaults.cta.buttonText,
    buttonLink:
      typeof ctaOverride.buttonLink === 'string' && ctaOverride.buttonLink.trim().length > 0
        ? ctaOverride.buttonLink.trim()
        : admissionDefaults.cta.buttonLink,
  }

  return {
    hero,
    overview,
    process,
    seatMatrix,
    eligibility,
    faqs,
    cta,
    visibility,
  }
}
