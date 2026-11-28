import type { NssPageData } from './types'

export const nssDefaults: NssPageData = {
  hero: {
    title: 'NSS',
    description:
      'KMCT College of Engineering, NSS Technical Cell Unit No. 250 fosters youth leadership, community engagement, and civic responsibility among engineering students through transformative social initiatives.',
    backgroundImage: '/assets/nss/nss-hero.jpg',
    imageAlt: 'NSS Volunteers KMCT College of Engineering',
  },
  overview: {
    eyebrow: 'ABOUT NSS',
    title: 'A platform for innovation and student–led problem solving',
    paragraphs: [
      'The National Service Scheme (NSS) was launched in 1969 during the birth centenary year of Mahatma Gandhi. Its primary objective is personality development of students through community service. The motto of NSS, "Not Me, But You," reflects the spirit of selfless service, mutual respect, and social responsibility. NSS provides students with opportunities to interact with the community, develop leadership qualities, understand the dignity of labour, and enhance their cultural and artistic talents. Through active participation in community service, students develop essential life skills, social awareness, and a sense of civic responsibility while contributing to nation-building.',
      'The unit conducts various community outreach programmes, environmental initiatives, health awareness campaigns, and charitable activities to promote social welfare and sustainable community development.',
    ],
    image: '/assets/nss/nss-overview.jpg',
    imageAlt: 'NSS Medical and Community Outreach Camp',
    unitBadge: 'NSS Unit 710',
  },
  motto: {
    eyebrow: 'OUR MOTTO',
    title: 'NOT ME, BUT YOU',
    subtitle: 'NSS — Service to the society for development and social equality',
  },
  programmeOfficers: {
    eyebrow: 'PROGRAMME OFFICER',
    title: 'Programme Officer',
    subtitle: 'Programme Officer, NSS Unit 710',
    description:
      'Mr. Athul A. R. leads NSS Unit 710 at KMCT IETM as Programme Officer and Unit Coordinator, guiding student volunteers in their service activities. (Add a short professional introduction when confirmed.)',
    officers: [
      {
        id: '1',
        name: 'Mr. Athul A. R.',
        role: 'PROGRAMME OFFICER',
        image: '/assets/nss/nss-officer-1.jpg',
        imageAlt: 'Mr. Athul A. R. - Programme Officer',
      },
      {
        id: '2',
        name: 'Mr. Athul A. R.',
        role: 'PROGRAMME OFFICER',
        image: '/assets/nss/nss-officer-2.jpg',
        imageAlt: 'Mr. Athul A. R. - Programme Officer',
      },
    ],
  },
  committee: {
    eyebrow: 'OBJECTIVES',
    title: 'Committee Table',
    members: [
      {
        id: '1',
        slNo: '01',
        name: 'Mr. Athul A. R.',
        designation: 'Programme Officer',
        role: 'Unit Coordinator',
      },
      {
        id: '2',
        slNo: '02',
        name: 'Mr. Athul A. R.',
        designation: 'Programme Officer',
        role: 'Unit Coordinator',
      },
      {
        id: '3',
        slNo: '03',
        name: 'Mr. Athul A. R.',
        designation: 'Programme Officer',
        role: 'Unit Coordinator',
      },
      {
        id: '4',
        slNo: '04',
        name: 'Mr. Athul A. R.',
        designation: 'Programme Officer',
        role: 'Unit Coordinator',
      },
      {
        id: '5',
        slNo: '05',
        name: 'Mr. Athul A. R.',
        designation: 'Programme Officer',
        role: 'Unit Coordinator',
      },
      {
        id: '6',
        slNo: '06',
        name: 'Mr. Athul A. R.',
        designation: 'Programme Officer',
        role: 'Unit Coordinator',
      },
      {
        id: '7',
        slNo: '07',
        name: 'Mr. Athul A. R.',
        designation: 'Programme Officer',
        role: 'Unit Coordinator',
      },
      {
        id: '8',
        slNo: '08',
        name: 'Mr. Athul A. R.',
        designation: 'Programme Officer',
        role: 'Unit Coordinator',
      },
    ],
  },
  events: {
    eyebrow: 'NEWS AND EVENTS',
    title: 'Latest from NSS',
    viewAllLink: {
      label: 'View all',
      href: '/news-and-events',
    },
    events: [
      {
        id: '1',
        badge: 'CAMPUS LIFE',
        date: 'MAY 15, 2026',
        title: 'MEMORA 2026 — A timeless union',
        description:
          'The Department of CSE came together to celebrate friendships, milestones, and a chapter worth remembering.',
        image: '/assets/nss/nss-event-1.jpg',
        imageAlt: 'NSS Volunteers Tree Planting Drive',
      },
      {
        id: '2',
        badge: 'ACHIEVEMENT',
        date: 'APRIL 13, 2026',
        title: 'ClinAI 2026 celebrates student innovation',
        description:
          'A continuing medical education programme exploring clinical intelligence through responsible artificial intelligence.',
        image: '/assets/nss/nss-event-2.jpg',
        imageAlt: 'NSS Volunteers Village Cleanliness Drive',
      },
      {
        id: '3',
        badge: 'INNOVATION',
        date: 'MARCH 02, 2026',
        title: 'PROJECTX turns bold ideas into prototypes',
        description:
          'Our annual ideathon brought makers, mentors, and technologists together for two days of ambitious problem-solving.',
        image: '/assets/nss/nss-event-3.jpg',
        imageAlt: 'NSS Free Medical and Health Awareness Camp',
      },
    ],
    items: [
      {
        id: '1',
        badge: 'CAMPUS LIFE',
        date: 'MAY 15, 2026',
        title: 'MEMORA 2026 — A timeless union',
        description:
          'The Department of CSE came together to celebrate friendships, milestones, and a chapter worth remembering.',
        image: '/assets/nss/nss-event-1.jpg',
        imageAlt: 'NSS Volunteers Tree Planting Drive',
      },
      {
        id: '2',
        badge: 'ACHIEVEMENT',
        date: 'APRIL 13, 2026',
        title: 'ClinAI 2026 celebrates student innovation',
        description:
          'A continuing medical education programme exploring clinical intelligence through responsible artificial intelligence.',
        image: '/assets/nss/nss-event-2.jpg',
        imageAlt: 'NSS Volunteers Village Cleanliness Drive',
      },
      {
        id: '3',
        badge: 'INNOVATION',
        date: 'MARCH 02, 2026',
        title: 'PROJECTX turns bold ideas into prototypes',
        description:
          'Our annual ideathon brought makers, mentors, and technologists together for two days of ambitious problem-solving.',
        image: '/assets/nss/nss-event-3.jpg',
        imageAlt: 'NSS Free Medical and Health Awareness Camp',
      },
    ],
  },
  visibility: {
    hero: true,
    overview: true,
    motto: true,
    programmeOfficers: true,
    committee: true,
    events: true,
  },
}
