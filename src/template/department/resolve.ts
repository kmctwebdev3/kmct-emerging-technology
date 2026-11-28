import type { Page } from '@/types/payload-types'
import type {
  DepartmentPageData,
  DepartmentHeroData,
  DepartmentOverviewData,
  DepartmentHodData,
  DepartmentCoursesData,
  DepartmentFacultyData,
  DepartmentEventsData,
  DepartmentSectionsVisibility,
} from './types'
import { departmentDefaults } from './defaults'
import { resolveMediaField, resolveHeroData } from '../shared/resolve'

/**
 * Resolves raw Payload CMS page document overrides into strongly-typed DepartmentPageData.
 * Falls back gracefully to developer-defined defaults when fields are empty.
 */
export function resolveDepartmentData(
  overrides?: Page['department'] | Record<string, unknown>,
): DepartmentPageData {
  const rawOverrides = ((overrides as any)?.department || overrides || {}) as Record<
    string,
    unknown
  >

  const heroOverride = (rawOverrides.hero && typeof rawOverrides.hero === 'object' ? rawOverrides.hero : {}) as Record<string, unknown>
  const overviewOverride = (rawOverrides.overview && typeof rawOverrides.overview === 'object' ? rawOverrides.overview : {}) as Record<string, unknown>
  const hodOverride = (rawOverrides.hod && typeof rawOverrides.hod === 'object' ? rawOverrides.hod : {}) as Record<string, unknown>
  const coursesOverride = (rawOverrides.courses && typeof rawOverrides.courses === 'object' ? rawOverrides.courses : {}) as Record<string, unknown>
  const facultyOverride = (rawOverrides.faculty && typeof rawOverrides.faculty === 'object' ? rawOverrides.faculty : {}) as Record<string, unknown>
  const eventsOverride = (rawOverrides.events && typeof rawOverrides.events === 'object' ? rawOverrides.events : {}) as Record<string, unknown>

  // 1. Visibility
  const visibility: DepartmentSectionsVisibility = {
    hero: typeof heroOverride.enabled === 'boolean' ? heroOverride.enabled : (departmentDefaults.visibility?.hero ?? true),
    overview: typeof overviewOverride.enabled === 'boolean' ? overviewOverride.enabled : (departmentDefaults.visibility?.overview ?? true),
    hod: typeof hodOverride.enabled === 'boolean' ? hodOverride.enabled : (departmentDefaults.visibility?.hod ?? true),
    courses: typeof coursesOverride.enabled === 'boolean' ? coursesOverride.enabled : (departmentDefaults.visibility?.courses ?? true),
    faculty: typeof facultyOverride.enabled === 'boolean' ? facultyOverride.enabled : (departmentDefaults.visibility?.faculty ?? true),
    events: typeof eventsOverride.enabled === 'boolean' ? eventsOverride.enabled : (departmentDefaults.visibility?.events ?? true),
  }

  // 2. Hero
  const heroCta = heroOverride.cta as { label?: string; href?: string } | undefined
  const hero: DepartmentHeroData = {
    ...resolveHeroData(heroOverride, departmentDefaults.hero),
    cta: {
      label:
        heroCta && typeof heroCta.label === 'string' && heroCta.label.trim().length > 0
          ? heroCta.label.trim()
          : (departmentDefaults.hero.cta?.label ?? 'Explore Department'),
      href:
        heroCta && typeof heroCta.href === 'string' && heroCta.href.trim().length > 0
          ? heroCta.href.trim()
          : (departmentDefaults.hero.cta?.href ?? '#overview'),
    },
  }

  // 3. Overview
  const overviewButton = (overviewOverride.cta || overviewOverride.button) as
    | { label?: string; href?: string }
    | undefined
  const rawOverviewDesc =
    typeof overviewOverride.description === 'string' && overviewOverride.description.trim().length > 0
      ? overviewOverride.description.trim()
      : (departmentDefaults.overview.description ?? '')
  const overviewParagraphs =
    rawOverviewDesc.length > 0
      ? rawOverviewDesc.split('\n\n').filter((p) => p.trim().length > 0)
      : (departmentDefaults.overview.paragraphs ?? [])

  const actionButton = {
    label:
      overviewButton && typeof overviewButton.label === 'string' && overviewButton.label.trim().length > 0
        ? overviewButton.label.trim()
        : (departmentDefaults.overview.cta?.label ?? 'Explore programmes'),
    href:
      overviewButton && typeof overviewButton.href === 'string' && overviewButton.href.trim().length > 0
        ? overviewButton.href.trim()
        : (departmentDefaults.overview.cta?.href ?? '#courses'),
  }

  const overview: DepartmentOverviewData = {
    eyebrow:
      typeof overviewOverride.eyebrow === 'string' && overviewOverride.eyebrow.trim().length > 0
        ? overviewOverride.eyebrow.trim()
        : departmentDefaults.overview.eyebrow,
    title:
      typeof overviewOverride.title === 'string' && overviewOverride.title.trim().length > 0
        ? overviewOverride.title.trim()
        : departmentDefaults.overview.title,
    alignment:
      overviewOverride.alignment === 'left' || overviewOverride.alignment === 'center'
        ? overviewOverride.alignment
        : 'left',
    description: rawOverviewDesc,
    paragraphs: overviewParagraphs,
    image: resolveMediaField(overviewOverride.image) ?? departmentDefaults.overview.image,
    imageAlt:
      typeof overviewOverride.imageAlt === 'string' && overviewOverride.imageAlt.trim().length > 0
        ? overviewOverride.imageAlt.trim()
        : departmentDefaults.overview.imageAlt,
    imageBadge:
      typeof overviewOverride.imageBadge === 'string' && overviewOverride.imageBadge.trim().length > 0
        ? overviewOverride.imageBadge.trim()
        : departmentDefaults.overview.imageBadge,
    cta: actionButton,
    button: actionButton,
  }

  // 4. HOD Message
  const rawHodMsg = typeof hodOverride.message === 'string' ? hodOverride.message.trim() : ''
  const hodMessages =
    rawHodMsg.length > 0
      ? rawHodMsg.split('\n\n').filter((p) => p.trim().length > 0)
      : departmentDefaults.hod.messages

  const hod: DepartmentHodData = {
    eyebrow:
      typeof hodOverride.eyebrow === 'string' && hodOverride.eyebrow.trim().length > 0
        ? hodOverride.eyebrow.trim()
        : departmentDefaults.hod.eyebrow,
    quote:
      typeof hodOverride.quote === 'string' && hodOverride.quote.trim().length > 0
        ? hodOverride.quote.trim()
        : departmentDefaults.hod.quote,
    messages: hodMessages,
    name:
      typeof hodOverride.name === 'string' && hodOverride.name.trim().length > 0
        ? hodOverride.name.trim()
        : departmentDefaults.hod.name,
    role:
      typeof hodOverride.role === 'string' && hodOverride.role.trim().length > 0
        ? hodOverride.role.trim()
        : departmentDefaults.hod.role,
    image: resolveMediaField(hodOverride.image) ?? departmentDefaults.hod.image,
    imageAlt:
      typeof hodOverride.imageAlt === 'string' && hodOverride.imageAlt.trim().length > 0
        ? hodOverride.imageAlt.trim()
        : departmentDefaults.hod.imageAlt,
  }

  // 5. Courses Offered
  const rawCourses = (Array.isArray(coursesOverride.items) ? coursesOverride.items : coursesOverride.courses) as
    | Array<Record<string, unknown>>
    | undefined

  const courses: DepartmentCoursesData = {
    eyebrow:
      typeof coursesOverride.eyebrow === 'string' && coursesOverride.eyebrow.trim().length > 0
        ? coursesOverride.eyebrow.trim()
        : departmentDefaults.courses.eyebrow,
    title:
      typeof coursesOverride.title === 'string' && coursesOverride.title.trim().length > 0
        ? coursesOverride.title.trim()
        : departmentDefaults.courses.title,
    subtitle:
      typeof coursesOverride.subtitle === 'string' && coursesOverride.subtitle.trim().length > 0
        ? coursesOverride.subtitle.trim()
        : departmentDefaults.courses.subtitle,
    courses:
      Array.isArray(rawCourses) && rawCourses.length > 0
        ? rawCourses.map((c, idx) => ({
          id: typeof c.id === 'string' ? c.id : `course-${idx}`,
          badge: typeof c.badge === 'string' && c.badge.trim().length > 0 ? c.badge.trim() : 'UNDERGRADUATE',
          title: typeof c.title === 'string' && c.title.trim().length > 0 ? c.title.trim() : `Course ${idx + 1}`,
          duration: typeof c.duration === 'string' && c.duration.trim().length > 0 ? c.duration.trim() : '4 Years',
          seats: typeof c.seats === 'string' && c.seats.trim().length > 0 ? c.seats.trim() : undefined,
          description: typeof c.description === 'string' ? c.description.trim() : undefined,
          image: resolveMediaField(c.image) ?? departmentDefaults.courses.courses[idx]?.image ?? departmentDefaults.courses.courses[0].image,
          href: typeof c.href === 'string' && c.href.trim().length > 0 ? c.href.trim() : '#',
        }))
        : departmentDefaults.courses.courses,
  }

  // 6. Faculty
  const rawFaculty = (Array.isArray(facultyOverride.members) ? facultyOverride.members : []) as Array<Record<string, unknown>>
  const faculty: DepartmentFacultyData = {
    eyebrow:
      typeof facultyOverride.eyebrow === 'string' && facultyOverride.eyebrow.trim().length > 0
        ? facultyOverride.eyebrow.trim()
        : departmentDefaults.faculty.eyebrow,
    title:
      typeof facultyOverride.title === 'string' && facultyOverride.title.trim().length > 0
        ? facultyOverride.title.trim()
        : departmentDefaults.faculty.title,
    subtitle:
      typeof facultyOverride.subtitle === 'string' && facultyOverride.subtitle.trim().length > 0
        ? facultyOverride.subtitle.trim()
        : departmentDefaults.faculty.subtitle,
    members:
      Array.isArray(rawFaculty) && rawFaculty.length > 0
        ? rawFaculty.map((f, idx) => ({
          id: typeof f.id === 'string' ? f.id : `faculty-${idx}`,
          name: typeof f.name === 'string' && f.name.trim().length > 0 ? f.name.trim() : `Faculty Member ${idx + 1}`,
          role: typeof f.role === 'string' && f.role.trim().length > 0 ? f.role.trim() : 'Assistant Professor',
          qualification: typeof f.qualification === 'string' ? f.qualification.trim() : undefined,
          image: resolveMediaField(f.image) ?? departmentDefaults.faculty.members[idx]?.image ?? departmentDefaults.faculty.members[0].image,
          imageAlt: typeof f.name === 'string' ? f.name.trim() : undefined,
        }))
        : departmentDefaults.faculty.members,
  }

  // 7. Events
  const rawViewAll = eventsOverride.viewAllLink as { label?: string; href?: string } | undefined

  const events: DepartmentEventsData = {
    eyebrow:
      typeof eventsOverride.eyebrow === 'string' && eventsOverride.eyebrow.trim().length > 0
        ? eventsOverride.eyebrow.trim()
        : departmentDefaults.events.eyebrow,
    title:
      typeof eventsOverride.title === 'string' && eventsOverride.title.trim().length > 0
        ? eventsOverride.title.trim()
        : departmentDefaults.events.title,
    viewAllLink: {
      label:
        rawViewAll && typeof rawViewAll.label === 'string' && rawViewAll.label.trim().length > 0
          ? rawViewAll.label.trim()
          : (departmentDefaults.events.viewAllLink?.label ?? 'View all'),
      href:
        rawViewAll && typeof rawViewAll.href === 'string' && rawViewAll.href.trim().length > 0
          ? rawViewAll.href.trim()
          : (departmentDefaults.events.viewAllLink?.href ?? '/events'),
    },
    events: departmentDefaults.events.events,
    items: departmentDefaults.events.events,
    pinnedEvents: Array.isArray(eventsOverride.pinnedEvents) ? eventsOverride.pinnedEvents : undefined,
  }

  return {
    hero,
    overview,
    hod,
    courses,
    faculty,
    events,
    visibility,
  }
}
