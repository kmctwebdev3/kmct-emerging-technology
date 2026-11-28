import type { FacilitiesPageData } from './types'

const facilityHero = '/assets/facilities/facility-hero.jpg'
const facilityLab1 = '/assets/facilities/facility-lab-1.jpg'
const facilityLab2 = '/assets/facilities/facility-lab-2.jpg'
const facilityLab3 = '/assets/facilities/facility-lab-3.jpg'
const facilityLab4 = '/assets/facilities/facility-lab-4.jpg'
const facilityLab5 = '/assets/facilities/facility-lab-5.jpg'
const facilityLab6 = '/assets/facilities/facility-lab-6.jpg'

export const facilitiesDefaults: FacilitiesPageData = {
  visibility: {
    hero: true,
    intro: true,
    facilities: true,
  },
  hero: {
    title: 'Facilities',
    description:
      'Discover KMCT College of Engineering, where academic excellence, industry exposure, and innovative learning empower students to build successful careers and shape the future.',
    backgroundImage: facilityHero,
    imageAlt: 'Facilities - KMCT College of Engineering',
  },
  intro: {
    eyebrow: '— ABOUT OUR FACILITIES',
    title: 'More Than Degree ,',
    highlightText: 'A World Of Possibilities',
    description:
      'At KMCT College of Engineering, we believe world-class infrastructure is the foundation of exceptional education. Our state-of-the-art laboratories, modern computing facilities, and dedicated research spaces empower students to transform curiosity into real-world innovation.\n\nFrom high-performance computing centers to precision engineering workshops, every facility is meticulously designed to support industry-aligned learning, collaborative research, and hands-on technical excellence.',
  },
  facilities: {
    items: [
      {
        id: 'facility-1',
        title: 'Science Lab',
        description:
          'Where curiosity meets experimentation. Dedicated spaces for practical learning and scientific discovery.',
        image: facilityLab1,
        gallery: [facilityLab1, facilityHero],
        imageAlt: 'Science Lab - KMCT College of Engineering',
        href: '#',
      },
      {
        id: 'facility-2',
        title: 'Computer Lab',
        description:
          'Where curiosity meets experimentation. Dedicated spaces for practical learning and scientific discovery.',
        image: facilityLab2,
        gallery: [facilityLab2, facilityLab1],
        imageAlt: 'Science Lab - KMCT College of Engineering',
        href: '#',
      },
      {
        id: 'facility-3',
        title: 'Science Lab',
        description:
          'Where curiosity meets experimentation. Dedicated spaces for practical learning and scientific discovery.',
        image: facilityLab3,
        gallery: [facilityLab3, facilityLab2],
        imageAlt: 'Science Lab - KMCT College of Engineering',
        href: '#',
      },
      {
        id: 'facility-4',
        title: 'Science Lab',
        description:
          'Where curiosity meets experimentation. Dedicated spaces for practical learning and scientific discovery.',
        image: facilityLab4,
        gallery: [facilityLab4, facilityLab3],
        imageAlt: 'Science Lab - KMCT College of Engineering',
        href: '#',
      },
      {
        id: 'facility-5',
        title: 'Science Lab',
        description:
          'Where curiosity meets experimentation. Dedicated spaces for practical learning and scientific discovery.',
        image: facilityLab5,
        gallery: [facilityLab5, facilityLab4],
        imageAlt: 'Science Lab - KMCT College of Engineering',
        href: '#',
      },
      {
        id: 'facility-6',
        title: 'Science Lab',
        description:
          'Where curiosity meets experimentation. Dedicated spaces for practical learning and scientific discovery.',
        image: facilityLab6,
        gallery: [facilityLab6, facilityLab5],
        imageAlt: 'Science Lab - KMCT College of Engineering',
        href: '#',
      },
    ],
  },
}
