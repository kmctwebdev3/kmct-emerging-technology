import type { ContactPageData } from './types'
const contactHeroFallback = '/assets/about/about-hero-fallback.png'

export const contactDefaults: ContactPageData = {
  hero: {
    title: 'contact us',
    description:
      'Get in touch with the Innovation & Incubation Centre. Whether you have questions about our programs, want to explore collaboration opportunities, or simply want to say hello, our team is here to help. Reach out to us and become a part of our vibrant innovation ecosystem.',
    backgroundImage: contactHeroFallback,
    imageAlt: 'Contact Us Hero Background',
  },
  contactInfo: {
    phone: '+1 (212) 555-0198',
    email: 'solutions@lumina.com',
    address: '1221 Avenue of the Americas, Floor 42, NY',
    website: 'https://www.kiic.kmct.edu.in',
  },
  map: {
    showSection: true,
    heading: 'Innovation Hub',
    address: 'KMCT Campus, Academic Block A, Innovation Floor',
  },
}
