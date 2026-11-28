import type { GoverningBodyPageData } from './types'

export const governingBodyDefaults: GoverningBodyPageData = {
  hero: {
    title: 'Governing Body',
    description: 'Meet the visionaries guiding our institution towards excellence.',
    backgroundImage: '/assets/about/about-hero-fallback.png',
    imageAlt: 'Governing Body Hero Background',
  },
  members: {
    heading: 'Governing Body',
    description:
      'The Governing Body of KMCT National College of Pharmacy plays a pivotal role in shaping the institution\'s academic and administrative framework. The body is chaired by Dr. Navas KM, with Dr. Aysha Nazreen serving as the Special Invitee, and Dr. Sujith Varma as the Member Secretary. It also includes selected faculty members who serve as academic nominees, industry representatives, and ex-officio members, ensuring a diverse and well-rounded leadership.',
    members: [
      {
        id: 'member-1',
        name: 'Vanessa Kirby',
        role: 'Lead Blockchain',
        image: '/assets/about/about-hero-fallback.png',
        imageAlt: 'Vanessa Kirby',
      },
      {
        id: 'member-2',
        name: 'Sahjahan Sagor',
        role: 'Lead Blockchain',
        image: '/assets/about/about-hero-fallback.png',
        imageAlt: 'Sahjahan Sagor',
      },
      {
        id: 'member-3',
        name: 'Johan Smith',
        role: 'Lead Blockchain',
        image: '/assets/about/about-hero-fallback.png',
        imageAlt: 'Johan Smith',
      },
      {
        id: 'member-4',
        name: 'Jeson Smith',
        role: 'Lead Blockchain',
        image: '/assets/about/about-hero-fallback.png',
        imageAlt: 'Jeson Smith',
      },
    ],
  },
  visibility: {
    hero: true,
    members: true,
  },
}
