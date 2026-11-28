import type { ContactPageData } from './types'
import { contactDefaults } from './defaults'
import { resolveHeroData } from '../shared/resolve'

export const resolveContactData = (cmsData?: Partial<ContactPageData> | null): ContactPageData => {
  if (!cmsData) return contactDefaults

  return {
    hero: resolveHeroData(cmsData.hero, contactDefaults.hero),
    contactInfo: contactDefaults.contactInfo,
    map: {
      showSection: cmsData.map?.showSection ?? contactDefaults.map.showSection,
      heading: cmsData.map?.heading || contactDefaults.map.heading,
      address: cmsData.map?.address || contactDefaults.map.address,
      directionsUrl: cmsData.map?.directionsUrl,
      embedUrl: cmsData.map?.embedUrl,
    },
  }
}
