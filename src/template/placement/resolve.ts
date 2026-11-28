import type {
  PlacementPageData,
  PlacementSectionsVisibility,
  PlacementHeroData,
  PlacementOverviewData,
  PlacementServicesData,
  PlacementHighlightsData,
  PlacementProcessData,
  PlacedStudentsSectionData,
  PlacementRecruitersData,
  PlacementTeamData,
  PlacementCTAData,
} from './types'
import { placementDefaults } from './defaults'
import { resolvePageUrl } from '@/lib/routes/namespaces'
import { resolveMediaField, resolveHeroData } from '../shared/resolve'

function resolveTargetUrl(
  pageRelation: unknown,
  explicitHref?: unknown,
  defaultHref = '/placement/students',
): string {
  if (pageRelation && typeof pageRelation === 'object') {
    const pageObj = pageRelation as { slug?: string | null; urlNamespace?: string | null }
    if (pageObj.slug) {
      return resolvePageUrl({ urlNamespace: pageObj.urlNamespace, slug: pageObj.slug })
    }
  }
  if (typeof explicitHref === 'string' && explicitHref.trim().length > 0) {
    const cleaned = explicitHref.trim()
    if (cleaned === 'students' || cleaned === 'placement/students' || cleaned === '/students') {
      return '/placement/students'
    }
    if (cleaned.startsWith('/') || cleaned.startsWith('http://') || cleaned.startsWith('https://')) {
      return cleaned
    }
    return `/${cleaned}`
  }
  return defaultHref
}

export function resolvePlacementData(overrides?: Record<string, unknown> | null): PlacementPageData {
  const raw =
    overrides && typeof overrides === 'object'
      ? ((overrides as Record<string, unknown>)['placement'] ?? overrides)
      : overrides
  const rawOverrides = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>

  const heroOverride = (
    rawOverrides.hero && typeof rawOverrides.hero === 'object' ? rawOverrides.hero : undefined
  ) as Record<string, unknown> | undefined

  const overviewOverride = (
    rawOverrides.overview && typeof rawOverrides.overview === 'object' ? rawOverrides.overview : undefined
  ) as Record<string, unknown> | undefined

  const servicesOverride = (
    rawOverrides.services && typeof rawOverrides.services === 'object' ? rawOverrides.services : undefined
  ) as Record<string, unknown> | undefined

  const highlightsOverride = (
    rawOverrides.highlights && typeof rawOverrides.highlights === 'object' ? rawOverrides.highlights : undefined
  ) as Record<string, unknown> | undefined

  const processOverride = (
    rawOverrides.process && typeof rawOverrides.process === 'object' ? rawOverrides.process : undefined
  ) as Record<string, unknown> | undefined

  const placedStudentsOverride = (
    rawOverrides.placedStudents && typeof rawOverrides.placedStudents === 'object'
      ? rawOverrides.placedStudents
      : undefined
  ) as Record<string, unknown> | undefined

  const recruitersOverride = (
    rawOverrides.recruiters && typeof rawOverrides.recruiters === 'object' ? rawOverrides.recruiters : undefined
  ) as Record<string, unknown> | undefined

  const eventsOverride = (
    rawOverrides.events && typeof rawOverrides.events === 'object' ? rawOverrides.events : undefined
  ) as Record<string, unknown> | undefined

  const teamOverride = (
    rawOverrides.team && typeof rawOverrides.team === 'object' ? rawOverrides.team : undefined
  ) as Record<string, unknown> | undefined

  const ctaOverride = (
    rawOverrides.cta && typeof rawOverrides.cta === 'object' ? rawOverrides.cta : undefined
  ) as Record<string, unknown> | undefined

  const visibility: PlacementSectionsVisibility = {
    hero:
      typeof heroOverride?.enabled === 'boolean'
        ? heroOverride.enabled
        : (placementDefaults.visibility?.hero ?? true),
    overview:
      typeof overviewOverride?.enabled === 'boolean'
        ? overviewOverride.enabled
        : (placementDefaults.visibility?.overview ?? true),
    services:
      typeof servicesOverride?.enabled === 'boolean'
        ? servicesOverride.enabled
        : (placementDefaults.visibility?.services ?? true),
    highlights:
      typeof highlightsOverride?.enabled === 'boolean'
        ? highlightsOverride.enabled
        : (placementDefaults.visibility?.highlights ?? true),
    process:
      typeof processOverride?.enabled === 'boolean'
        ? processOverride.enabled
        : (placementDefaults.visibility?.process ?? true),
    placedStudents:
      typeof placedStudentsOverride?.enabled === 'boolean'
        ? placedStudentsOverride.enabled
        : (placementDefaults.visibility?.placedStudents ?? true),
    recruiters:
      typeof recruitersOverride?.enabled === 'boolean'
        ? recruitersOverride.enabled
        : (placementDefaults.visibility?.recruiters ?? true),
    events:
      typeof eventsOverride?.enabled === 'boolean'
        ? eventsOverride.enabled
        : (placementDefaults.visibility?.events ?? true),
    team:
      typeof teamOverride?.enabled === 'boolean'
        ? teamOverride.enabled
        : (placementDefaults.visibility?.team ?? true),
    cta:
      typeof ctaOverride?.enabled === 'boolean'
        ? ctaOverride.enabled
        : (placementDefaults.visibility?.cta ?? true),
  }

  // 1. Hero
  const hero = resolveHeroData(heroOverride, placementDefaults.hero)

  // 2. Overview
  const overview: PlacementOverviewData = {
    eyebrow:
      typeof overviewOverride?.eyebrow === 'string' && overviewOverride.eyebrow.trim()
        ? overviewOverride.eyebrow.trim()
        : placementDefaults.overview.eyebrow,
    title:
      typeof overviewOverride?.title === 'string' && overviewOverride.title.trim()
        ? overviewOverride.title.trim()
        : placementDefaults.overview.title,
    description:
      typeof overviewOverride?.description === 'string' && overviewOverride.description.trim()
        ? overviewOverride.description.trim()
        : placementDefaults.overview.description,
    image:
      resolveMediaField(overviewOverride?.image) ?? placementDefaults.overview.image,
    imageAlt:
      typeof overviewOverride?.imageAlt === 'string' && overviewOverride.imageAlt.trim()
        ? overviewOverride.imageAlt.trim()
        : placementDefaults.overview.imageAlt,
    button:
      overviewOverride?.button &&
      typeof overviewOverride.button === 'object' &&
      typeof (overviewOverride.button as Record<string, unknown>).label === 'string' &&
      (overviewOverride.button as Record<string, unknown>).label
        ? {
            label: ((overviewOverride.button as Record<string, unknown>).label as string).trim(),
            href:
              typeof (overviewOverride.button as Record<string, unknown>).href === 'string' &&
              (overviewOverride.button as Record<string, unknown>).href
                ? ((overviewOverride.button as Record<string, unknown>).href as string).trim()
                : '#recruiters',
          }
        : undefined,
  }

  // 3. Services
  const services: PlacementServicesData = {
    eyebrow:
      typeof servicesOverride?.eyebrow === 'string' && servicesOverride.eyebrow.trim()
        ? servicesOverride.eyebrow.trim()
        : placementDefaults.services.eyebrow,
    title:
      typeof servicesOverride?.title === 'string' && servicesOverride.title.trim()
        ? servicesOverride.title.trim()
        : placementDefaults.services.title,
    subtitle:
      typeof servicesOverride?.subtitle === 'string' && servicesOverride.subtitle.trim()
        ? servicesOverride.subtitle.trim()
        : placementDefaults.services.subtitle,
    items:
      Array.isArray(servicesOverride?.items) && servicesOverride.items.length > 0
        ? servicesOverride.items
            .filter((item): item is Record<string, unknown> => typeof item === 'object' && item !== null)
            .map((item, idx) => ({
              id: typeof item.id === 'string' ? item.id : `srv-${idx}`,
              stepNumber: typeof item.stepNumber === 'string' ? item.stepNumber.trim() : `0${idx + 1}`,
              title: typeof item.title === 'string' && item.title.trim() ? item.title.trim() : 'Service Title',
              description: typeof item.description === 'string' ? item.description.trim() : '',
              icon: typeof item.icon === 'string' ? item.icon.trim() : undefined,
            }))
        : placementDefaults.services.items,
  }

  // 4. Highlights
  const highlights: PlacementHighlightsData = {
    eyebrow:
      typeof highlightsOverride?.eyebrow === 'string' && highlightsOverride.eyebrow.trim()
        ? highlightsOverride.eyebrow.trim()
        : placementDefaults.highlights.eyebrow,
    title:
      typeof highlightsOverride?.title === 'string' && highlightsOverride.title.trim()
        ? highlightsOverride.title.trim()
        : placementDefaults.highlights.title,
    subtitle:
      typeof highlightsOverride?.subtitle === 'string' && highlightsOverride.subtitle.trim()
        ? highlightsOverride.subtitle.trim()
        : placementDefaults.highlights.subtitle,
    items:
      Array.isArray(highlightsOverride?.items) && highlightsOverride.items.length > 0
        ? highlightsOverride.items
            .filter((item): item is Record<string, unknown> => typeof item === 'object' && item !== null)
            .map((item, idx) => ({
              id: typeof item.id === 'string' ? item.id : `hl-${idx}`,
              stepNumber: typeof item.stepNumber === 'string' ? item.stepNumber.trim() : `${idx + 1}`,
              title:
                typeof item.title === 'string' && item.title.trim()
                  ? item.title.trim()
                  : typeof item.label === 'string' && item.label.trim()
                    ? item.label.trim()
                    : 'Training Module',
              description:
                typeof item.description === 'string' && item.description.trim()
                  ? item.description.trim()
                  : typeof item.value === 'string'
                    ? item.value.trim()
                    : '',
              value: typeof item.value === 'string' ? item.value.trim() : undefined,
              label: typeof item.label === 'string' ? item.label.trim() : undefined,
            }))
        : placementDefaults.highlights.items,
  }

  // 5. Process
  const process: PlacementProcessData = {
    eyebrow:
      typeof processOverride?.eyebrow === 'string' && processOverride.eyebrow.trim()
        ? processOverride.eyebrow.trim()
        : placementDefaults.process.eyebrow,
    title:
      typeof processOverride?.title === 'string' && processOverride.title.trim()
        ? processOverride.title.trim()
        : placementDefaults.process.title,
    subtitle:
      typeof processOverride?.subtitle === 'string' && processOverride.subtitle.trim()
        ? processOverride.subtitle.trim()
        : placementDefaults.process.subtitle,
    steps:
      Array.isArray(processOverride?.steps) && processOverride.steps.length > 0
        ? processOverride.steps
            .filter((step): step is Record<string, unknown> => typeof step === 'object' && step !== null)
            .map((step, idx) => ({
              stepNumber: typeof step.stepNumber === 'string' ? step.stepNumber.trim() : `0${idx + 1}`,
              title: typeof step.title === 'string' ? step.title.trim() : `Step ${idx + 1}`,
              description: typeof step.description === 'string' ? step.description.trim() : '',
            }))
        : placementDefaults.process.steps,
  }

  // 6. Placed Students
  let resolvedStudents = placementDefaults.placedStudents.students

  if (Array.isArray(placedStudentsOverride?.selectedStudents) && placedStudentsOverride.selectedStudents.length > 0) {
    const validItems = placedStudentsOverride.selectedStudents
      .filter((item): item is Record<string, unknown> => typeof item === 'object' && item !== null)
      .map((item, idx) => ({
        id: typeof item.id === 'string' ? item.id : `selected-${idx}`,
        name: typeof item.name === 'string' && item.name.trim() ? item.name.trim() : 'Student Name',
        department: typeof item.department === 'string' ? item.department.trim() : '',
        company: typeof item.company === 'string' ? item.company.trim() : '',
        package: typeof item.package === 'string' ? item.package.trim() : '',
        batchYear: typeof item.batchYear === 'string' ? item.batchYear.trim() : '',
        studentPhoto: resolveMediaField(item.studentPhoto),
      }))

    if (validItems.length > 0) {
      resolvedStudents = validItems
    }
  } else if (Array.isArray(placedStudentsOverride?.students) && placedStudentsOverride.students.length > 0) {
    const validItems = placedStudentsOverride.students
      .filter((item): item is Record<string, unknown> => typeof item === 'object' && item !== null)
      .map((item, idx) => ({
        id: typeof item.id === 'string' ? item.id : `custom-${idx}`,
        name: typeof item.name === 'string' && item.name.trim() ? item.name.trim() : 'Student Name',
        role: typeof item.role === 'string' && item.role.trim() ? item.role.trim() : undefined,
        department: typeof item.department === 'string' ? item.department.trim() : '',
        company: typeof item.company === 'string' ? item.company.trim() : '',
        package: typeof item.package === 'string' ? item.package.trim() : '',
        batchYear: typeof item.batchYear === 'string' ? item.batchYear.trim() : '',
        studentPhoto: resolveMediaField(item.studentPhoto),
      }))

    if (validItems.length > 0) {
      resolvedStudents = validItems
    }
  }

  const displayLimit =
    typeof placedStudentsOverride?.displayLimit === 'number' && placedStudentsOverride.displayLimit > 0
      ? placedStudentsOverride.displayLimit
      : placementDefaults.placedStudents.displayLimit || 8

  const showViewAll =
    typeof placedStudentsOverride?.showViewAll === 'boolean'
      ? placedStudentsOverride.showViewAll
      : resolvedStudents.length > displayLimit

  const placedStudents: PlacedStudentsSectionData = {
    eyebrow:
      typeof placedStudentsOverride?.eyebrow === 'string' && placedStudentsOverride.eyebrow.trim()
        ? placedStudentsOverride.eyebrow.trim()
        : placementDefaults.placedStudents.eyebrow,
    title:
      typeof placedStudentsOverride?.title === 'string' && placedStudentsOverride.title.trim()
        ? placedStudentsOverride.title.trim()
        : placementDefaults.placedStudents.title,
    subtitle:
      typeof placedStudentsOverride?.subtitle === 'string' && placedStudentsOverride.subtitle.trim()
        ? placedStudentsOverride.subtitle.trim()
        : placementDefaults.placedStudents.subtitle,
    showViewAll,
    viewAllText:
      typeof placedStudentsOverride?.viewAllText === 'string' && placedStudentsOverride.viewAllText.trim()
        ? placedStudentsOverride.viewAllText.trim()
        : placementDefaults.placedStudents.viewAllText,
    viewAllHref: resolveTargetUrl(
      placedStudentsOverride?.viewAllPage,
      placedStudentsOverride?.viewAllHref,
      placementDefaults.placedStudents.viewAllHref,
    ),
    viewAllPage: placedStudentsOverride?.viewAllPage ?? null,
    displayLimit,
    students: resolvedStudents.slice(0, displayLimit),
  }

  // 7. Recruiters
  const recruiters: PlacementRecruitersData = {
    eyebrow:
      typeof recruitersOverride?.eyebrow === 'string' && recruitersOverride.eyebrow.trim()
        ? recruitersOverride.eyebrow.trim()
        : placementDefaults.recruiters.eyebrow,
    title:
      typeof recruitersOverride?.title === 'string' && recruitersOverride.title.trim()
        ? recruitersOverride.title.trim()
        : placementDefaults.recruiters.title,
    subtitle:
      typeof recruitersOverride?.subtitle === 'string' && recruitersOverride.subtitle.trim()
        ? recruitersOverride.subtitle.trim()
        : placementDefaults.recruiters.subtitle,
    recruiters:
      Array.isArray(recruitersOverride?.recruiters) && recruitersOverride.recruiters.length > 0
        ? recruitersOverride.recruiters
            .filter((r): r is Record<string, unknown> => typeof r === 'object' && r !== null)
            .map((r) => ({
              name: typeof r.name === 'string' ? r.name.trim() : 'Recruiter',
              category: typeof r.category === 'string' && r.category.trim() ? r.category.trim() : 'IT & Consulting',
              logo: resolveMediaField(r.logo),
            }))
        : placementDefaults.recruiters.recruiters,
  }

  // 8. Events
  const eventsItems =
    Array.isArray(eventsOverride?.items) && eventsOverride.items.length > 0
      ? eventsOverride.items
          .filter((item): item is Record<string, unknown> => typeof item === 'object' && item !== null)
          .map((item, idx) => ({
            id: typeof item.id === 'string' ? item.id : `event-${idx}`,
            badge: typeof item.badge === 'string' ? item.badge.trim() : 'CAMPUS DRIVE',
            date: typeof item.date === 'string' ? item.date.trim() : '',
            title: typeof item.title === 'string' ? item.title.trim() : 'Placement Event',
            description: typeof item.description === 'string' ? item.description.trim() : '',
            image: resolveMediaField(item.image) ?? placementDefaults.events?.items?.[idx]?.image ?? null,
            imageAlt: typeof item.imageAlt === 'string' ? item.imageAlt.trim() : undefined,
            href:
              typeof item.href === 'string' && item.href.trim()
                ? item.href.trim()
                : '/news-and-events',
          }))
      : (placementDefaults.events?.items ?? [])

  const events = {
    eyebrow:
      typeof eventsOverride?.eyebrow === 'string' && eventsOverride.eyebrow.trim()
        ? eventsOverride.eyebrow.trim()
        : (placementDefaults.events?.eyebrow ?? '-RECRUITMENT & DRIVES-'),
    title:
      typeof eventsOverride?.title === 'string' && eventsOverride.title.trim()
        ? eventsOverride.title.trim()
        : (placementDefaults.events?.title ?? 'Upcoming Placement Drives & Sessions'),
    viewAllLink:
      eventsOverride?.viewAllLink &&
      typeof eventsOverride.viewAllLink === 'object' &&
      typeof (eventsOverride.viewAllLink as Record<string, unknown>).label === 'string'
        ? {
            label: ((eventsOverride.viewAllLink as Record<string, unknown>).label as string).trim(),
            href:
              typeof (eventsOverride.viewAllLink as Record<string, unknown>).href === 'string'
                ? ((eventsOverride.viewAllLink as Record<string, unknown>).href as string).trim()
                : '/news-and-events',
          }
        : (placementDefaults.events?.viewAllLink ?? { label: 'View all', href: '/news-and-events' }),
    items: eventsItems,
    events: eventsItems,
    pinnedEvents: Array.isArray(eventsOverride?.pinnedEvents) ? eventsOverride.pinnedEvents : undefined,
  }

  // 9. Team
  const team: PlacementTeamData = {
    eyebrow:
      typeof teamOverride?.eyebrow === 'string' && teamOverride.eyebrow.trim()
        ? teamOverride.eyebrow.trim()
        : placementDefaults.team.eyebrow,
    title:
      typeof teamOverride?.title === 'string' && teamOverride.title.trim()
        ? teamOverride.title.trim()
        : placementDefaults.team.title,
    description:
      typeof teamOverride?.description === 'string' && teamOverride.description.trim()
        ? teamOverride.description.trim()
        : placementDefaults.team.description,
    members:
      Array.isArray(teamOverride?.members) && teamOverride.members.length > 0
        ? teamOverride.members
            .filter((m): m is Record<string, unknown> => typeof m === 'object' && m !== null)
            .map((m, idx) => ({
              id: typeof m.id === 'string' ? m.id : `member-${idx}`,
              name: typeof m.name === 'string' ? m.name.trim() : 'Leader Name',
              role: typeof m.role === 'string' ? m.role.trim() : 'Role',
              department: typeof m.department === 'string' ? m.department.trim() : undefined,
              email: typeof m.email === 'string' ? m.email.trim() : undefined,
              image: resolveMediaField(m.image) ?? placementDefaults.team.members[idx]?.image ?? null,
            }))
        : placementDefaults.team.members,
  }

  // 10. CTA
  const cta: PlacementCTAData = {
    title:
      typeof ctaOverride?.title === 'string' && ctaOverride.title.trim()
        ? ctaOverride.title.trim()
        : placementDefaults.cta.title,
    description:
      typeof ctaOverride?.description === 'string' && ctaOverride.description.trim()
        ? ctaOverride.description.trim()
        : placementDefaults.cta.description,
    buttonText:
      typeof ctaOverride?.buttonText === 'string' && ctaOverride.buttonText.trim()
        ? ctaOverride.buttonText.trim()
        : placementDefaults.cta.buttonText,
    buttonLink:
      typeof ctaOverride?.buttonLink === 'string' && ctaOverride.buttonLink.trim()
        ? ctaOverride.buttonLink.trim()
        : placementDefaults.cta.buttonLink,
  }

  return {
    hero,
    overview,
    services,
    highlights,
    process,
    placedStudents,
    recruiters,
    events,
    team,
    cta,
    visibility,
  }
}
