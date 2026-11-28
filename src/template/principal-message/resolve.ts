import type { PrincipalMessageData } from './types'
import { principalMessageDefaults } from './defaults'
import { resolveMediaField, resolveHeroData } from '../shared/resolve'

export function resolvePrincipalMessageData(cmsData?: any): PrincipalMessageData {
  const raw =
    cmsData && typeof cmsData === 'object'
      ? (cmsData['principal-message'] ?? cmsData.principalMessage ?? cmsData)
      : cmsData
  const data = (raw && typeof raw === 'object' ? raw : {}) as Record<string, any>

  return {
    hero: {
      enabled: data.hero?.enabled ?? principalMessageDefaults.hero.enabled,
      ...resolveHeroData(data.hero, principalMessageDefaults.hero),
    },
    profileSummary: {
      enabled: data.profileSummary?.enabled ?? principalMessageDefaults.profileSummary.enabled,
      image: resolveMediaField(data.profileSummary?.image) || principalMessageDefaults.profileSummary.image,
      eyebrow: data.profileSummary?.eyebrow || principalMessageDefaults.profileSummary.eyebrow,
      name: data.profileSummary?.name || principalMessageDefaults.profileSummary.name,
      role: data.profileSummary?.role || principalMessageDefaults.profileSummary.role,
      qualifications: data.profileSummary?.qualifications || principalMessageDefaults.profileSummary.qualifications,
      shortDescription: data.profileSummary?.shortDescription || principalMessageDefaults.profileSummary.shortDescription,
    },
    messageContent: {
      enabled: data.messageContent?.enabled ?? principalMessageDefaults.messageContent.enabled,
      title: data.messageContent?.title || principalMessageDefaults.messageContent.title,
      content: data.messageContent?.content || principalMessageDefaults.messageContent.content,
    },
    visibility: {
      hero: data.hero?.enabled ?? principalMessageDefaults.visibility.hero,
      profileSummary: data.profileSummary?.enabled ?? principalMessageDefaults.visibility.profileSummary,
      messageContent: data.messageContent?.enabled ?? principalMessageDefaults.visibility.messageContent,
    },
  }
}
