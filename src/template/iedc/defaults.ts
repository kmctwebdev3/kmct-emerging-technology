import type { IedcPageData } from './types'

/**
 * Developer-owned default content for the IEDC (Innovation and Entrepreneurship Development Centre) Page template.
 * Matches the reference mockup with comprehensive startup incubator narratives.
 */
export const iedcDefaults: IedcPageData = {
  visibility: {
    hero: true,
    overview: true,
    visionMission: true,
    objectives: true,
    activities: true,
    facilities: true,
    banner: true,
    team: true,
    gallery: true,
  },
  hero: {
    title: 'Where Students Ideas Become Ventures',
    description:
      "KMCT's incubator powers early-stage student founders from prototype to seed funding.",
    backgroundImage: '/assets/iedc/iedc-hero.jpg',
    imageAlt: 'Where Students Ideas Become Ventures - KMCT IEDC',
  },
  overview: {
    eyebrow: 'OVERVIEW',
    title: 'A platform for innovation and student-led problem solving',
    description:
      "KMCT's Innovation and Entrepreneurship Development Centre (IEDC) is a flagship initiative funded by Kerala Startup Mission to promote institutional entrepreneurship culture among engineering students. Through bootcamps, maker spaces, and faculty mentoring, we equip aspiring student founders to transform promising technical concepts into viable commercial startups.",
    image: '/assets/iedc/iedc-overview.jpg',
    imageAlt: 'KMCT IEDC Prototyping Laboratory and Makerspace',
    imageBadge: 'KSUM Affiliated',
  },
  visionMission: {
    eyebrow: 'FACILITIES',
    title: 'Vision & Mission',
    items: [
      {
        id: 'vision',
        title: 'Our Vision',
        description:
          'To build a vibrant startup ecosystem inside KMCT that produces globally competitive technopreneurs solving high-impact problems.',
        icon: 'eye',
      },
      {
        id: 'mission',
        title: 'Our Mission',
        description:
          'To incubate student-driven ventures with pre-seed funding, intellectual property mentorship, and strategic industry networks.',
        icon: 'eye',
      },
    ],
  },
  objectives: {
    eyebrow: 'OBJECTIVES',
    title: 'What we aim to achieve',
    items: [
      {
        id: 'obj-1',
        title: 'Foster entrepreneurial mindset',
        description:
          'Train students through hands-on hackathons and venture design sprints.',
      },
      {
        id: 'obj-2',
        title: 'Pre-incubation workspace',
        description:
          'Offer round-the-clock prototyping labs and software developer toolkits.',
      },
      {
        id: 'obj-3',
        title: 'Connect with industry',
        description:
          'Bridge student ventures to corporate mentors, angel networks, and VCs.',
      },
      {
        id: 'obj-4',
        title: 'IP and patent assistance',
        description:
          'Guide student innovators with filing provisional patents and copyright registration.',
      },
      {
        id: 'obj-5',
        title: 'Fundable venture readiness',
        description:
          'Prepare business decks, go-to-market strategies, and prototype validation.',
      },
      {
        id: 'obj-6',
        title: 'KSUM grant access',
        description:
          'Facilitate direct applications to Kerala Startup Mission student seed funding schemes.',
      },
    ],
  },
  activities: {
    eyebrow: 'NEWS AND EVENTS',
    title: 'Latest from IEDC',
    items: [
      {
        id: 'event-1',
        badge: 'CAMPUS LIFE',
        date: 'MAY 15, 2026',
        title: 'MEMORA 2026 — A timeless union',
        description:
          'The Department of CSE came together to celebrate friendships, milestones, and a chapter worth remembering.',
        image: '/assets/iedc/iedc-event-1.jpg',
        imageAlt: 'MEMORA 2026 — A timeless union',
        href: '#events',
      },
      {
        id: 'event-2',
        badge: 'ACHIEVEMENT',
        date: 'APRIL 13, 2026',
        title: 'ClinAI 2026 celebrates student innovation',
        description:
          'A continuing medical education programme exploring clinical intelligence through responsible artificial intelligence.',
        image: '/assets/iedc/iedc-event-2.jpg',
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
        image: '/assets/iedc/iedc-event-3.jpg',
        imageAlt: 'PROJECTX turns bold ideas into prototypes',
        href: '#events',
      },
    ],
  },
  facilities: {
    eyebrow: 'FACILITIES',
    title: 'Awards & Achievements',
    subtitle:
      'Modern infrastructure and world-class facilities to support your learning, growth and overall well-being.',
    items: [
      {
        id: 'award-1',
        title: 'National Research Excellence Award',
        description:
          'Recognizing outstanding contributions to sustainable technology research.',
        image: '/assets/iedc/iedc-facility-1.jpg',
        imageAlt: 'National Research Excellence Award Presentation',
      },
      {
        id: 'award-2',
        title: 'Championship Victory in Inter',
        description: 'Our varsity team secures the gold in the regional finals.',
        image: '/assets/iedc/iedc-facility-2.jpg',
        imageAlt: 'Championship Victory in Inter Collegiate Competition',
      },
      {
        id: 'award-3',
        title: 'Social Impact Leadership Award',
        description:
          'Honoring our student volunteers for their dedication to local literacy programs.',
        image: '/assets/iedc/iedc-facility-3.jpg',
        imageAlt: 'Social Impact Leadership Award Ceremony',
      },
    ],
  },

  team: {
    eyebrow: 'OUR PEOPLE',
    title: 'Meet Our Team',
    subtitle:
      'Dedicated educators and professionals working together for a better tomorrow Dedicated educators and professionals working together for a better tomorrow..',
    members: [
      {
        id: 'member-1',
        name: 'Dr. Ahmed Bilal',
        role: 'Nodal Officer - IEDC',
        department: 'Department of Mechanical Eng.',
        image: '/assets/iedc/iedc-member-1.jpg',
        imageAlt: 'Dr. Ahmed Bilal - Nodal Officer',
      },
      {
        id: 'member-2',
        name: 'Prof. Sophia Martin',
        role: 'Assistant Nodal Officer',
        department: 'Department of Computer Science',
        image: '/assets/iedc/iedc-member-2.jpg',
        imageAlt: 'Prof. Sophia Martin - Assistant Nodal Officer',
      },
      {
        id: 'member-3',
        name: 'Er. Rahul Prasad',
        role: 'Incubation Manager',
        department: 'Innovation & Tech Transfer',
        image: '/assets/iedc/iedc-member-3.jpg',
        imageAlt: 'Er. Rahul Prasad - Incubation Manager',
      },
      {
        id: 'member-4',
        name: 'Ms. Neha Nair',
        role: 'Chief Executive Officer (Student)',
        department: 'Electronics & Comm. Eng.',
        image: '/assets/iedc/iedc-member-4.jpg',
        imageAlt: 'Ms. Neha Nair - Student CEO',
      },
      {
        id: 'member-5',
        name: 'Prof. Kevin Brooks',
        role: 'IPR & Patent Coordinator',
        department: 'Intellectual Property Cell',
        image: '/assets/iedc/iedc-member-5.jpg',
        imageAlt: 'Prof. Kevin Brooks - IPR Coordinator',
      },
      {
        id: 'member-6',
        name: 'Er. Arun Kumar',
        role: 'Technology Lead',
        department: 'Robotics & IoT Lab',
        image: '/assets/iedc/iedc-member-6.jpg',
        imageAlt: 'Er. Arun Kumar - Technology Lead',
      },
      {
        id: 'member-7',
        name: 'Ms. Ananya Menon',
        role: 'Creative & Branding Lead',
        department: 'Media & Communications',
        image: '/assets/iedc/iedc-member-7.jpg',
        imageAlt: 'Ms. Ananya Menon - Creative Lead',
      },
      {
        id: 'member-8',
        name: 'Mr. David Paul',
        role: 'Finance & Grant Lead',
        department: 'Finance Operations',
        image: '/assets/iedc/iedc-member-8.jpg',
        imageAlt: 'Mr. David Paul - Finance Lead',
      },
    ],
  },
  gallery: {
    eyebrow: 'GALLERY',
    title: 'Captured in Events & Memories',
    subtitle:
      'From unforgettable convocation ceremonies to lively sports matches and campus reunions.',
    images: [
      {
        id: 'gal-1',
        title: 'Joyous Hat Toss Milestone',
        image: '/assets/iedc/iedc-gallery-1.jpg',
        imageAlt: 'Joyous Hat Toss Milestone',
      },
      {
        id: 'gal-2',
        title: 'Annual Convocation Ceremony',
        image: '/assets/iedc/iedc-gallery-2.jpg',
        imageAlt: 'Annual Convocation Ceremony',
      },
      {
        id: 'gal-3',
        title: 'Campus Nostalgia & Grounds',
        image: '/assets/iedc/iedc-gallery-3.jpg',
        imageAlt: 'Campus Nostalgia & Grounds',
      },
      {
        id: 'gal-4',
        title: 'Honoring Scholastic Fellowship',
        image: '/assets/iedc/iedc-gallery-4.jpg',
        imageAlt: 'Honoring Scholastic Fellowship',
      },
    ],
  },
}
