import type { IedcPageData, IedcSectionsVisibility } from './types'
import type { HeroData } from '@/types/hero.types'
import { iedcDefaults } from './defaults'
import { resolveMediaField, resolveHeroData } from '../shared/resolve'

export function resolveIedcData(overrides?: Record<string, unknown> | null): IedcPageData {
  const raw =
    overrides && typeof overrides === 'object'
      ? ((overrides as Record<string, unknown>)['iedc'] ?? overrides)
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

  const visionMissionOverride = (
    rawOverrides.visionMission && typeof rawOverrides.visionMission === 'object'
      ? rawOverrides.visionMission
      : undefined
  ) as Record<string, unknown> | undefined

  const objectivesOverride = (
    rawOverrides.objectives && typeof rawOverrides.objectives === 'object'
      ? rawOverrides.objectives
      : undefined
  ) as Record<string, unknown> | undefined

  const activitiesOverride = (
    rawOverrides.activities && typeof rawOverrides.activities === 'object'
      ? rawOverrides.activities
      : undefined
  ) as Record<string, unknown> | undefined

  const facilitiesOverride = (
    rawOverrides.facilities && typeof rawOverrides.facilities === 'object'
      ? rawOverrides.facilities
      : undefined
  ) as Record<string, unknown> | undefined

  const bannerOverride = (
    rawOverrides.banner && typeof rawOverrides.banner === 'object'
      ? rawOverrides.banner
      : undefined
  ) as Record<string, unknown> | undefined

  const teamOverride = (
    rawOverrides.team && typeof rawOverrides.team === 'object'
      ? rawOverrides.team
      : undefined
  ) as Record<string, unknown> | undefined

  const galleryOverride = (
    rawOverrides.gallery && typeof rawOverrides.gallery === 'object'
      ? rawOverrides.gallery
      : undefined
  ) as Record<string, unknown> | undefined

  const visibility: IedcSectionsVisibility = {
    hero:
      typeof heroOverride?.enabled === 'boolean'
        ? heroOverride.enabled
        : iedcDefaults.visibility?.hero ?? true,
    overview:
      typeof overviewOverride?.enabled === 'boolean'
        ? overviewOverride.enabled
        : iedcDefaults.visibility?.overview ?? true,
    visionMission:
      typeof visionMissionOverride?.enabled === 'boolean'
        ? visionMissionOverride.enabled
        : iedcDefaults.visibility?.visionMission ?? true,
    objectives:
      typeof objectivesOverride?.enabled === 'boolean'
        ? objectivesOverride.enabled
        : iedcDefaults.visibility?.objectives ?? true,
    activities:
      typeof activitiesOverride?.enabled === 'boolean'
        ? activitiesOverride.enabled
        : iedcDefaults.visibility?.activities ?? true,
    facilities:
      typeof facilitiesOverride?.enabled === 'boolean'
        ? facilitiesOverride.enabled
        : iedcDefaults.visibility?.facilities ?? true,
    banner:
      typeof bannerOverride?.enabled === 'boolean'
        ? bannerOverride.enabled
        : iedcDefaults.visibility?.banner ?? true,
    team:
      typeof teamOverride?.enabled === 'boolean'
        ? teamOverride.enabled
        : iedcDefaults.visibility?.team ?? true,
    gallery:
      typeof galleryOverride?.enabled === 'boolean'
        ? galleryOverride.enabled
        : iedcDefaults.visibility?.gallery ?? true,
  }

  const hero = resolveHeroData(heroOverride, iedcDefaults.hero)

  const overview = {
    eyebrow:
      typeof overviewOverride?.eyebrow === 'string' && overviewOverride.eyebrow.trim()
        ? overviewOverride.eyebrow.trim()
        : iedcDefaults.overview?.eyebrow,
    title:
      typeof overviewOverride?.title === 'string' && overviewOverride.title.trim()
        ? overviewOverride.title.trim()
        : iedcDefaults.overview?.title || '',
    description:
      typeof overviewOverride?.description === 'string' && overviewOverride.description.trim()
        ? overviewOverride.description.trim()
        : iedcDefaults.overview?.description || '',
    image: resolveMediaField(overviewOverride?.image) ?? iedcDefaults.overview?.image,
    imageAlt:
      typeof overviewOverride?.imageAlt === 'string' && overviewOverride.imageAlt.trim()
        ? overviewOverride.imageAlt.trim()
        : iedcDefaults.overview?.imageAlt,
    imageBadge:
      typeof overviewOverride?.imageBadge === 'string' && overviewOverride.imageBadge.trim()
        ? overviewOverride.imageBadge.trim()
        : iedcDefaults.overview?.imageBadge,
    buttonText:
      typeof overviewOverride?.buttonText === 'string' && overviewOverride.buttonText.trim()
        ? overviewOverride.buttonText.trim()
        : iedcDefaults.overview?.buttonText,
    buttonLink:
      typeof overviewOverride?.buttonLink === 'string' && overviewOverride.buttonLink.trim()
        ? overviewOverride.buttonLink.trim()
        : iedcDefaults.overview?.buttonLink,
  }

  const rawVmItems = Array.isArray(visionMissionOverride?.items)
    ? visionMissionOverride.items
    : null
  const visionMission = {
    eyebrow:
      typeof visionMissionOverride?.eyebrow === 'string' && visionMissionOverride.eyebrow.trim()
        ? visionMissionOverride.eyebrow.trim()
        : iedcDefaults.visionMission?.eyebrow,
    title:
      typeof visionMissionOverride?.title === 'string' && visionMissionOverride.title.trim()
        ? visionMissionOverride.title.trim()
        : iedcDefaults.visionMission?.title || '',
    items:
      rawVmItems && rawVmItems.length > 0
        ? rawVmItems.map((item: any, idx: number) => {
            const fallback = iedcDefaults.visionMission?.items?.[idx]
            return {
              id: typeof item?.id === 'string' ? item.id : fallback?.id || `vm-${idx}`,
              title:
                typeof item?.title === 'string' && item.title.trim()
                  ? item.title.trim()
                  : fallback?.title || '',
              description:
                typeof item?.description === 'string' && item.description.trim()
                  ? item.description.trim()
                  : fallback?.description || '',
              icon: typeof item?.icon === 'string' ? item.icon : fallback?.icon,
            }
          })
        : iedcDefaults.visionMission?.items || [],
  }

  const rawObjItems = Array.isArray(objectivesOverride?.items) ? objectivesOverride.items : null
  const objectives = {
    eyebrow:
      typeof objectivesOverride?.eyebrow === 'string' && objectivesOverride.eyebrow.trim()
        ? objectivesOverride.eyebrow.trim()
        : iedcDefaults.objectives?.eyebrow,
    title:
      typeof objectivesOverride?.title === 'string' && objectivesOverride.title.trim()
        ? objectivesOverride.title.trim()
        : iedcDefaults.objectives?.title || '',
    items:
      rawObjItems && rawObjItems.length > 0
        ? rawObjItems.map((item: any, idx: number) => {
            const fallback = iedcDefaults.objectives?.items?.[idx]
            return {
              id: typeof item?.id === 'string' ? item.id : fallback?.id || `obj-${idx}`,
              title:
                typeof item?.title === 'string' && item.title.trim()
                  ? item.title.trim()
                  : fallback?.title || '',
              description:
                typeof item?.description === 'string' && item.description.trim()
                  ? item.description.trim()
                  : fallback?.description || '',
            }
          })
        : iedcDefaults.objectives?.items || [],
  }

  const rawActItems = Array.isArray(activitiesOverride?.items) ? activitiesOverride.items : null
  const rawActivitiesViewAll = activitiesOverride?.viewAllLink as { label?: string; href?: string } | undefined
  const resolvedActivityItems =
    rawActItems && rawActItems.length > 0
      ? rawActItems.map((item: any, idx: number) => {
          const fallback = iedcDefaults.activities?.items?.[idx]
          return {
            id: typeof item?.id === 'string' ? item.id : fallback?.id || `act-${idx}`,
            badge:
              typeof item?.badge === 'string' && item.badge.trim()
                ? item.badge.trim()
                : fallback?.badge,
            date:
              typeof item?.date === 'string' && item.date.trim()
                ? item.date.trim()
                : fallback?.date,
            title:
              typeof item?.title === 'string' && item.title.trim()
                ? item.title.trim()
                : fallback?.title || '',
            description:
              typeof item?.description === 'string' && item.description.trim()
                ? item.description.trim()
                : fallback?.description || '',
            image: resolveMediaField(item?.image) ?? fallback?.image ?? null,
            imageAlt:
              typeof item?.imageAlt === 'string' && item.imageAlt.trim()
                ? item.imageAlt.trim()
                : fallback?.imageAlt || item?.title || '',
            href:
              typeof item?.href === 'string' && item.href.trim()
                ? item.href.trim()
                : fallback?.href,
          }
        })
      : iedcDefaults.activities?.items || []

  const activities = {
    eyebrow:
      typeof activitiesOverride?.eyebrow === 'string' && activitiesOverride.eyebrow.trim()
        ? activitiesOverride.eyebrow.trim()
        : iedcDefaults.activities?.eyebrow,
    title:
      typeof activitiesOverride?.title === 'string' && activitiesOverride.title.trim()
        ? activitiesOverride.title.trim()
        : iedcDefaults.activities?.title || '',
    viewAllLink: {
      label:
        typeof rawActivitiesViewAll?.label === 'string' && rawActivitiesViewAll.label.trim()
          ? rawActivitiesViewAll.label.trim()
          : 'View all',
      href:
        typeof rawActivitiesViewAll?.href === 'string' && rawActivitiesViewAll.href.trim()
          ? rawActivitiesViewAll.href.trim()
          : '/news-and-events',
    },
    items: resolvedActivityItems,
    events: resolvedActivityItems,
    pinnedEvents: Array.isArray(activitiesOverride?.pinnedEvents) ? activitiesOverride.pinnedEvents : undefined,
  }

  const rawFacItems = Array.isArray(facilitiesOverride?.items) ? facilitiesOverride.items : null
  const facilities = {
    eyebrow:
      typeof facilitiesOverride?.eyebrow === 'string' && facilitiesOverride.eyebrow.trim()
        ? facilitiesOverride.eyebrow.trim()
        : iedcDefaults.facilities?.eyebrow,
    title:
      typeof facilitiesOverride?.title === 'string' && facilitiesOverride.title.trim()
        ? facilitiesOverride.title.trim()
        : iedcDefaults.facilities?.title || '',
    subtitle:
      typeof facilitiesOverride?.subtitle === 'string' && facilitiesOverride.subtitle.trim()
        ? facilitiesOverride.subtitle.trim()
        : iedcDefaults.facilities?.subtitle,
    items:
      rawFacItems && rawFacItems.length > 0
        ? rawFacItems.map((item: any, idx: number) => {
            const fallback = iedcDefaults.facilities?.items?.[idx]
            return {
              id: typeof item?.id === 'string' ? item.id : fallback?.id || `fac-${idx}`,
              title:
                typeof item?.title === 'string' && item.title.trim()
                  ? item.title.trim()
                  : fallback?.title || '',
              description:
                typeof item?.description === 'string' && item.description.trim()
                  ? item.description.trim()
                  : fallback?.description || '',
              image: resolveMediaField(item?.image) ?? fallback?.image ?? null,
              imageAlt:
                typeof item?.imageAlt === 'string' && item.imageAlt.trim()
                  ? item.imageAlt.trim()
                  : fallback?.imageAlt || item?.title || '',
              href: typeof item?.href === 'string' ? item.href : fallback?.href,
            }
          })
        : iedcDefaults.facilities?.items || [],
  }

  const banner = {
    eyebrow:
      typeof bannerOverride?.eyebrow === 'string' && bannerOverride.eyebrow.trim()
        ? bannerOverride.eyebrow.trim()
        : iedcDefaults.banner?.eyebrow,
    title:
      typeof bannerOverride?.title === 'string' && bannerOverride.title.trim()
        ? bannerOverride.title.trim()
        : iedcDefaults.banner?.title || '',
    description:
      typeof bannerOverride?.description === 'string' && bannerOverride.description.trim()
        ? bannerOverride.description.trim()
        : iedcDefaults.banner?.description,
  }

  const rawTeamMembers = Array.isArray(teamOverride?.members) ? teamOverride.members : null
  const team = {
    eyebrow:
      typeof teamOverride?.eyebrow === 'string' && teamOverride.eyebrow.trim()
        ? teamOverride.eyebrow.trim()
        : iedcDefaults.team?.eyebrow,
    title:
      typeof teamOverride?.title === 'string' && teamOverride.title.trim()
        ? teamOverride.title.trim()
        : iedcDefaults.team?.title || '',
    subtitle:
      typeof teamOverride?.subtitle === 'string' && teamOverride.subtitle.trim()
        ? teamOverride.subtitle.trim()
        : iedcDefaults.team?.subtitle,
    members:
      rawTeamMembers && rawTeamMembers.length > 0
        ? rawTeamMembers.map((item: any, idx: number) => {
            const fallback = iedcDefaults.team?.members?.[idx]
            return {
              id: typeof item?.id === 'string' ? item.id : fallback?.id || `member-${idx}`,
              name:
                typeof item?.name === 'string' && item.name.trim()
                  ? item.name.trim()
                  : fallback?.name || '',
              role:
                typeof item?.role === 'string' && item.role.trim()
                  ? item.role.trim()
                  : fallback?.role || '',
              department:
                typeof item?.department === 'string' && item.department.trim()
                  ? item.department.trim()
                  : fallback?.department,
              image: resolveMediaField(item?.image) ?? fallback?.image ?? null,
              imageAlt:
                typeof item?.imageAlt === 'string' && item.imageAlt.trim()
                  ? item.imageAlt.trim()
                  : fallback?.imageAlt || item?.name || '',
              linkedin:
                typeof item?.linkedin === 'string' && item.linkedin.trim()
                  ? item.linkedin.trim()
                  : fallback?.linkedin,
            }
          })
        : iedcDefaults.team?.members || [],
  }

  const rawGalleryImages = Array.isArray(galleryOverride?.images) ? galleryOverride.images : null
  const gallery = {
    eyebrow:
      typeof galleryOverride?.eyebrow === 'string' && galleryOverride.eyebrow.trim()
        ? galleryOverride.eyebrow.trim()
        : iedcDefaults.gallery?.eyebrow,
    title:
      typeof galleryOverride?.title === 'string' && galleryOverride.title.trim()
        ? galleryOverride.title.trim()
        : iedcDefaults.gallery?.title || '',
    subtitle:
      typeof galleryOverride?.subtitle === 'string' && galleryOverride.subtitle.trim()
        ? galleryOverride.subtitle.trim()
        : iedcDefaults.gallery?.subtitle,
    images:
      rawGalleryImages && rawGalleryImages.length > 0
        ? rawGalleryImages.map((img: any, idx: number) => {
            const fallback = iedcDefaults.gallery?.images?.[idx]
            return {
              id: typeof img?.id === 'string' ? img.id : fallback?.id || `gal-${idx}`,
              image: resolveMediaField(img?.image) ?? fallback?.image ?? null,
              imageAlt:
                typeof img?.imageAlt === 'string' && img.imageAlt.trim()
                  ? img.imageAlt.trim()
                  : fallback?.imageAlt || img?.title || '',
              title:
                typeof img?.title === 'string' && img.title.trim()
                  ? img.title.trim()
                  : fallback?.title || '',
              badge:
                typeof img?.badge === 'string' && img.badge.trim()
                  ? img.badge.trim()
                  : fallback?.badge,
            }
          })
        : iedcDefaults.gallery?.images || [],
  }

  return {
    hero,
    overview,
    visionMission,
    objectives,
    activities,
    facilities,
    banner,
    team,
    gallery,
    visibility,
  }
}
