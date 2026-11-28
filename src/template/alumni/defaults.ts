import type { AlumniPageData } from './types'

export const alumniDefaults: AlumniPageData = {
  visibility: {
    hero: true,
    overview: true,
    spotlight: true,
    events: true,
    gallery: true,
  },
  hero: {
    title: 'Alumni',
    description:
      'Discover KMCT College of Engineering, where academic excellence meets innovation and impactful collaborations. Explore how our partnerships empower minds, inspire ideas, and create endless possibilities.',
    backgroundImage: '/assets/alumni/alumni-hero.jpg',
    imageAlt: 'KMCT College of Engineering Alumni Network',
  },
  overview: {
    eyebrow: 'ABOUT OUR ASSOCIATION',
    title: 'A Rich Legacy of Excellence, Mentorship, and Leadership',
    description:
      'Since its inception, KMCT Group of Institutions has stood as a beacon of academic rigor and professional leadership in Northern Kerala. Our alumni network embodies this legacy across Medicine, Engineering, Pharmacy, Nursing, Law, and Management disciplines.\n\nWith our comprehensive alumni chapters stretching from the Middle East to North America and Europe, KMCT graduates continuously foster mutual career growth, offer student scholarships, and spearhead state-of-the-art philanthropic initiatives.',
    image: '/assets/alumni/alumni-convocation.jpg',
    imageAlt: 'KMCT Convocation Ceremony and Graduation Milestones',
    imageBadge: 'CONVOCATION & GRADUATION MILESTONES',
    stats: [
      {
        value: '20k+',
        label: 'ALUMNI WORLDWIDE',
      },
      {
        value: '150+',
        label: 'PARTNER CENTERS',
      },
      {
        value: '30+',
        label: 'YEARS OF HERITAGE',
      },
    ],
  },
  spotlight: {
    eyebrow: 'SPOTLIGHT',
    title: 'Notable Alumni Spotlight',
    subtitle:
      "Celebrating our relations — healthcare leaders shaping communities nationwide every day with KMCT's distinctive vision.",
    items: [
      {
        id: 'alumni-1',
        name: 'Anshad K',
        batch: 'B.Tech CSE — Batch 2017',
        role: 'Lead Cloud Solutions Architect',
        company: 'Amazon Web Services',
        image: '/assets/alumni/alumni-avatar-1.jpg',
        imageAlt: 'Anshad K - KMCT Alumni',
      },
      {
        id: 'alumni-2',
        name: 'Muhammed Nabeel',
        batch: 'B.Tech ME — Batch 2016',
        role: 'Senior Automation Engineer',
        company: 'Tesla Motors',
        image: '/assets/alumni/alumni-avatar-2.jpg',
        imageAlt: 'Muhammed Nabeel - KMCT Alumni',
      },
      {
        id: 'alumni-3',
        name: 'Sharafudheen',
        batch: 'B.Tech ECE — Batch 2018',
        role: 'Principal Firmware Engineer',
        company: 'Intel Corporation',
        image: '/assets/alumni/alumni-avatar-3.jpg',
        imageAlt: 'Sharafudheen - KMCT Alumni',
      },
      {
        id: 'alumni-4',
        name: 'Shahanas',
        batch: 'B.Tech CE — Batch 2019',
        role: 'Senior Structural Engineer',
        company: 'L&T Infrastructure',
        image: '/assets/alumni/alumni-avatar-4.jpg',
        imageAlt: 'Shahanas - KMCT Alumni',
      },
      {
        id: 'alumni-5',
        name: 'Fawas Ali',
        batch: 'B.Tech IT — Batch 2017',
        role: 'Co-Founder & CTO',
        company: 'NexaCore Technologies',
        image: '/assets/alumni/alumni-avatar-5.jpg',
        imageAlt: 'Fawas Ali - KMCT Alumni',
      },
    ],
  },
  events: {
    eyebrow: 'UPCOMING & PAST GATHERINGS',
    title: 'Alumni Events & Conferences',
    items: [
      {
        id: 'event-1',
        badge: 'CAMPUS LIFE',
        date: 'MAY 15, 2026',
        title: 'MEMORA 2026 — A timeless union',
        description:
          'The Department of CSE came together to celebrate friendships, milestones, and a chapter worth remembering.',
        image: '/assets/alumni/alumni-event-1.jpg',
        imageAlt: 'MEMORA 2026 A timeless union',
        href: '#events',
      },
      {
        id: 'event-2',
        badge: 'ACHIEVEMENT',
        date: 'APRIL 13, 2026',
        title: 'ClinAI 2026 celebrates student innovation',
        description:
          'A continuing medical education programme exploring clinical intelligence through responsible artificial intelligence.',
        image: '/assets/alumni/alumni-event-2.jpg',
        imageAlt: 'ClinAI 2026 celebrates student innovation',
        href: '#events',
      },
      {
        id: 'event-3',
        badge: 'INNOVATION',
        date: 'MARCH 02, 2026',
        title: 'PROJECTX turns bold ideas into prototypes',
        description:
          'Our annual ideathon brought makers, mentors, and technologists together for two days of ambitious problem-solving.',
        image: '/assets/alumni/alumni-event-3.jpg',
        imageAlt: 'PROJECTX turns bold ideas into prototypes',
        href: '#events',
      },
    ],
  },
  gallery: {
    eyebrow: 'GALLERY',
    title: 'Captured in Events & Memories',
    subtitle:
      'From college reunions to international chapters, explore memories shared by alumni across the globe.',
    images: [
      {
        id: 'gal-1',
        title: 'Convocation Ceremony Celebration',
        image: '/assets/alumni/alumni-gallery-1.jpg',
        imageAlt: 'Graduation Cap Toss Celebration',
        badge: 'CONVOCATION',
      },
      {
        id: 'gal-2',
        title: 'Alumni Chapter Academic Meeting',
        image: '/assets/alumni/alumni-gallery-2.jpg',
        imageAlt: 'Academic Meeting at KMCT',
        badge: 'ACADEMIC MEET',
      },
      {
        id: 'gal-3',
        title: 'Heritage Campus Architecture',
        image: '/assets/alumni/alumni-gallery-3.jpg',
        imageAlt: 'KMCT College Campus Architecture',
        badge: 'CAMPUS',
      },
      {
        id: 'gal-4',
        title: 'Graduation Day Memories',
        image: '/assets/alumni/alumni-gallery-4.jpg',
        imageAlt: 'Graduation Day Memories with Faculty',
        badge: 'GRADUATION',
      },
    ],
  },
}
