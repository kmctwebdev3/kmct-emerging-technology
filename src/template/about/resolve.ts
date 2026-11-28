import type { Page } from '@/types/payload-types'
import type {
  AboutPageData,
  AboutHeroData,
  AboutIntroductionData,
  AboutStatsData,
  VisionMissionData,
  VisionMissionHeaderData,
  LeadershipData,
  OrganogramData,
  AboutSectionsVisibility,
} from './types'
import { aboutDefaults } from './defaults'
import { resolveMediaField, resolveHeroData } from '../shared/resolve'

/**
 * Resolves final About template data by merging admin overrides with developer defaults.
 * Explicitly resolves section visibility alongside content overrides.
 */
export function resolveAboutData(
  overrides?: Page['about'] | Record<string, unknown>,
): AboutPageData {
  const rawOverrides = ((overrides as any)?.about || overrides || {}) as Record<string, unknown>

  const heroOverride = (
    rawOverrides.hero && typeof rawOverrides.hero === 'object' ? rawOverrides.hero : undefined
  ) as Record<string, unknown> | undefined
  const introOverride = (
    rawOverrides.aboutIntroduction && typeof rawOverrides.aboutIntroduction === 'object'
      ? rawOverrides.aboutIntroduction
      : undefined
  ) as Record<string, unknown> | undefined
  const statsOverride = (
    rawOverrides.stats && typeof rawOverrides.stats === 'object'
      ? rawOverrides.stats
      : undefined
  ) as Record<string, unknown> | undefined
  const vmOverride = (
    rawOverrides.visionMission && typeof rawOverrides.visionMission === 'object'
      ? rawOverrides.visionMission
      : undefined
  ) as Record<string, unknown> | undefined
  const leadOverride = (
    rawOverrides.leadership && typeof rawOverrides.leadership === 'object'
      ? rawOverrides.leadership
      : undefined
  ) as Record<string, unknown> | undefined
  const organogramOverride = (
    rawOverrides.organogram && typeof rawOverrides.organogram === 'object'
      ? rawOverrides.organogram
      : undefined
  ) as Record<string, unknown> | undefined

  // 1. Resolve Section Visibility (Preserves explicit false values)
  const visibility: AboutSectionsVisibility = {
    hero:
      typeof heroOverride?.enabled === 'boolean'
        ? heroOverride?.enabled
        : (aboutDefaults.visibility?.hero ?? true),
    aboutIntroduction:
      typeof introOverride?.enabled === 'boolean'
        ? introOverride?.enabled
        : (aboutDefaults.visibility?.aboutIntroduction ?? true),
    stats:
      typeof statsOverride?.enabled === 'boolean'
        ? statsOverride?.enabled
        : (aboutDefaults.visibility?.stats ?? true),
    visionMission:
      typeof vmOverride?.enabled === 'boolean'
        ? vmOverride?.enabled
        : (aboutDefaults.visibility?.visionMission ?? true),
    leadership:
      typeof leadOverride?.enabled === 'boolean'
        ? leadOverride?.enabled
        : (aboutDefaults.visibility?.leadership ?? true),
    organogram:
      typeof organogramOverride?.enabled === 'boolean'
        ? organogramOverride?.enabled
        : (aboutDefaults.visibility?.organogram ?? true),
  }

  // 2. Section 1: Hero
  const hero = resolveHeroData(heroOverride, aboutDefaults.hero)

  // 3. Section 2: About Introduction
  const introButton = introOverride?.button as { label?: string; href?: string } | undefined
  const aboutIntroduction: AboutIntroductionData = {
    eyebrow:
      typeof introOverride?.eyebrow === 'string' && introOverride.eyebrow.trim().length > 0
        ? introOverride.eyebrow.trim()
        : aboutDefaults.aboutIntroduction.eyebrow,
    title:
      typeof introOverride?.title === 'string' && introOverride.title.trim().length > 0
        ? introOverride.title.trim()
        : aboutDefaults.aboutIntroduction.title,
    alignment:
      introOverride?.alignment === 'left' || introOverride?.alignment === 'center'
        ? introOverride.alignment
        : aboutDefaults.aboutIntroduction.alignment,
    description:
      typeof introOverride?.description === 'string' && introOverride.description.trim().length > 0
        ? introOverride.description.trim()
        : aboutDefaults.aboutIntroduction.description,
    button:
      introButton && typeof introButton.label === 'string' && introButton.label.trim().length > 0
        ? {
            label: introButton.label.trim(),
            href:
              typeof introButton.href === 'string' && introButton.href.trim().length > 0
                ? introButton.href.trim()
                : '#',
          }
        : undefined,
    image: resolveMediaField(introOverride?.image) ?? aboutDefaults.aboutIntroduction.image,
    imageAlt:
      typeof introOverride?.imageAlt === 'string' && introOverride.imageAlt.trim().length > 0
        ? introOverride.imageAlt.trim()
        : aboutDefaults.aboutIntroduction.imageAlt,
  }

  // 4. Section 3: Stats
  const rawStats = (Array.isArray(statsOverride?.items) ? statsOverride.items : statsOverride) as
    | Array<{ id?: string; value?: string; label?: string }>
    | undefined

  const stats: AboutStatsData =
    Array.isArray(rawStats) && rawStats.length > 0
      ? rawStats.map((item, idx) => ({
          id:
            typeof item.id === 'string' && item.id.trim().length > 0
              ? item.id.trim()
              : (aboutDefaults.stats?.[idx]?.id ?? `stat-${idx}`),
          value:
            typeof item.value === 'string' && item.value.trim().length > 0
              ? item.value.trim()
              : (aboutDefaults.stats?.[idx]?.value ?? '100+'),
          label:
            typeof item.label === 'string' && item.label.trim().length > 0
              ? item.label.trim()
              : (aboutDefaults.stats?.[idx]?.label ?? 'Metric'),
        }))
      : (aboutDefaults.stats ?? [])

  // 5. Section 4: Vision & Mission
  const rawVMGroup = vmOverride as Record<string, unknown> | undefined
  const rawVMItems = (
    Array.isArray(vmOverride)
      ? vmOverride
      : Array.isArray(rawVMGroup?.items)
      ? rawVMGroup.items
      : undefined
  ) as
    | Array<{
        id?: string
        title?: string
        description?: string
        icon?: string
      }>
    | undefined

  const visionMissionHeader: VisionMissionHeaderData = {
    eyebrow:
      typeof rawVMGroup?.eyebrow === 'string' && rawVMGroup.eyebrow.trim().length > 0
        ? rawVMGroup.eyebrow.trim()
        : (aboutDefaults.visionMissionHeader?.eyebrow ?? 'FACILITIES'),
    title:
      typeof rawVMGroup?.title === 'string' && rawVMGroup.title.trim().length > 0
        ? rawVMGroup.title.trim()
        : (aboutDefaults.visionMissionHeader?.title ?? 'Vision & Mission'),
  }

  const visionMission: VisionMissionData =
    Array.isArray(rawVMItems) && rawVMItems.length > 0
      ? rawVMItems.map((item, idx) => ({
          id:
            typeof item.id === 'string' && item.id.trim().length > 0
              ? item.id.trim()
              : (aboutDefaults.visionMission[idx]?.id ?? `vm-${idx}`),
          title:
            typeof item.title === 'string' && item.title.trim().length > 0
              ? item.title.trim()
              : (aboutDefaults.visionMission[idx]?.title ?? `Item ${idx + 1}`),
          description:
            typeof item.description === 'string' && item.description.trim().length > 0
              ? item.description.trim()
              : (aboutDefaults.visionMission[idx]?.description ?? ''),
          icon:
            typeof item.icon === 'string' && item.icon.trim().length > 0
              ? item.icon.trim()
              : (aboutDefaults.visionMission[idx]?.icon ?? 'eye'),
        }))
      : aboutDefaults.visionMission

  // 6. Section 5: Leadership
  const rawMembers = leadOverride?.members as
    | Array<{
        id?: string
        name?: string
        role?: string
        title?: string
        messages?: Array<{ message?: string } | string>
        image?: unknown
      }>
    | undefined

  const leadership: LeadershipData = {
    eyebrow:
      typeof leadOverride?.eyebrow === 'string' && leadOverride.eyebrow.trim().length > 0
        ? leadOverride.eyebrow.trim()
        : aboutDefaults.leadership.eyebrow,
    title:
      typeof leadOverride?.title === 'string' && leadOverride.title.trim().length > 0
        ? leadOverride.title.trim()
        : aboutDefaults.leadership.title,
    alignment:
      leadOverride?.alignment === 'left' || leadOverride?.alignment === 'center'
        ? leadOverride.alignment
        : aboutDefaults.leadership.alignment,
    members:
      Array.isArray(rawMembers) && rawMembers.length > 0
        ? rawMembers.map((m, idx) => ({
            id:
              typeof m.id === 'string' && m.id.trim().length > 0
                ? m.id.trim()
                : (aboutDefaults.leadership.members[idx]?.id ?? `leader-${idx}`),
            name:
              typeof m.name === 'string' && m.name.trim().length > 0
                ? m.name.trim()
                : (aboutDefaults.leadership.members[idx]?.name ?? `Member ${idx + 1}`),
            role:
              typeof m.role === 'string' && m.role.trim().length > 0
                ? m.role.trim()
                : (aboutDefaults.leadership.members[idx]?.role ?? 'Leadership'),
            title:
              typeof m.title === 'string' && m.title.trim().length > 0
                ? m.title.trim()
                : (aboutDefaults.leadership.members[idx]?.title ?? 'Leadership Message'),
            messages:
              Array.isArray(m.messages) && m.messages.length > 0
                ? m.messages
                    .map((msg) =>
                      typeof msg === 'string'
                        ? msg
                        : typeof msg?.message === 'string'
                        ? msg.message
                        : ''
                    )
                    .filter((msg) => msg.trim().length > 0)
                : (aboutDefaults.leadership.members[idx]?.messages ?? []),
            image:
              resolveMediaField(m.image) ??
              aboutDefaults.leadership.members[idx]?.image ??
              aboutDefaults.leadership.members[0].image,
          }))
        : aboutDefaults.leadership.members,
  }

  // 7. Section 6: Organogram
  const organogramBtn = organogramOverride?.button as { label?: string; href?: string } | undefined
  const organogramFileMedia = resolveMediaField(organogramOverride?.file)
  const organogramFileUrl =
    typeof organogramFileMedia === 'string'
      ? organogramFileMedia
      : organogramFileMedia && typeof organogramFileMedia === 'object' && 'src' in organogramFileMedia
      ? (organogramFileMedia as { src: string }).src
      : undefined

  const organogram: OrganogramData = {
    eyebrow:
      typeof organogramOverride?.eyebrow === 'string' && organogramOverride.eyebrow.trim().length > 0
        ? organogramOverride.eyebrow.trim()
        : (aboutDefaults.organogram?.eyebrow ?? '-COLLEGE STRUCTURE'),
    title:
      typeof organogramOverride?.title === 'string' && organogramOverride.title.trim().length > 0
        ? organogramOverride.title.trim()
        : (aboutDefaults.organogram?.title ?? 'Explore our organogram'),
    file: organogramFileUrl || null,
    button: {
      label:
        organogramBtn && typeof organogramBtn.label === 'string' && organogramBtn.label.trim().length > 0
          ? organogramBtn.label.trim()
          : (aboutDefaults.organogram?.button.label ?? 'Download Organogram'),
      href:
        organogramFileUrl ||
        (organogramBtn && typeof organogramBtn.href === 'string' && organogramBtn.href.trim().length > 0
          ? organogramBtn.href.trim()
          : (aboutDefaults.organogram?.button.href ?? '/organogram')),
    },
  }

  return {
    hero,
    aboutIntroduction,
    stats,
    visionMissionHeader,
    visionMission,
    leadership,
    organogram,
    visibility,
  }
}
