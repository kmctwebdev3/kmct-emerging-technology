import type { ContactPageData } from './types'
import { contactDefaults } from './defaults'
import ReusableHero from '@/components/reusable/ReusableHero'
import { ContactFormSection, ContactMapSection } from '@/components/sections/contact'
import type { SiteSettingsData } from '@/lib/globals/types'

export interface ContactTemplateProps {
  data: ContactPageData
  siteSettings?: SiteSettingsData
}

export function ContactTemplate({ data, siteSettings }: ContactTemplateProps) {
  const contactInfo = {
    phone: siteSettings?.contact?.phone || data?.contactInfo?.phone || contactDefaults.contactInfo.phone,
    email: siteSettings?.contact?.email || data?.contactInfo?.email || contactDefaults.contactInfo.email,
    address: siteSettings?.contact?.address || data?.contactInfo?.address || contactDefaults.contactInfo.address,
    website: siteSettings?.contact?.website || data?.contactInfo?.website || contactDefaults.contactInfo.website,
  }

  return (
    <main className="w-full overflow-hidden flex flex-col bg-white">
      {data?.hero && <ReusableHero data={data.hero} />}
      <ContactFormSection contactData={contactInfo} />
      {data?.map?.showSection && <ContactMapSection data={data.map} />}
    </main>
  )
}
