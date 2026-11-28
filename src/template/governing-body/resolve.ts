import type { GoverningBodyPageData } from './types'
import { governingBodyDefaults } from './defaults'
import { resolveMediaField, resolveHeroData } from '../shared/resolve'

export const resolveGoverningBodyData = (cmsData?: any): GoverningBodyPageData => {
  if (!cmsData) return governingBodyDefaults

  return {
    hero: resolveHeroData(cmsData.hero, governingBodyDefaults.hero),
    members: {
      heading: cmsData.members?.heading || governingBodyDefaults.members.heading,
      description: cmsData.members?.description || governingBodyDefaults.members.description,
      members: Array.isArray(cmsData.members?.members) && cmsData.members.members.length > 0
        ? cmsData.members.members.map((member: any, idx: number) => ({
            id: member.id || `member-${idx}`,
            name: member.name || '',
            role: member.role || '',
            imageAlt: member.imageAlt || '',
            image: resolveMediaField(member.image),
          }))
        : governingBodyDefaults.members.members,
    },
    visibility: {
      hero:
        typeof cmsData.hero?.enabled === 'boolean'
          ? cmsData.hero.enabled
          : governingBodyDefaults.visibility.hero,
      members:
        typeof cmsData.members?.enabled === 'boolean'
          ? cmsData.members.enabled
          : governingBodyDefaults.visibility.members,
    },
  }
}
