import type { PrincipalDeskPageData } from './types'

export const principalDeskDefaults: PrincipalDeskPageData = {
  visibility: {
    hero: true,
    desk: true,
  },
  hero: {
    title: 'Principal Desk',
    description:
      'Discover KMCT College of Engineering, where academic excellence, industry exposure, and innovative learning empower students to build successful careers and shape the future.',
    backgroundImage: '/assets/about/principal-hero.jpg',
    imageAlt: 'KMCT College of Engineering Campus - Principal Desk',
  },
  desk: {
    photo: '/assets/about/principal-desk-portrait.jpg',
    photoAlt: 'Prof. Dr. Abdul Gafur M - Principal, KMCT College of Engineering',
    eyebrow: "FROM THE PRINCIPAL'S DESK",
    title: 'Welcome to a New Academic Year At KMCT IETM',
    byline: 'BY PROF. DR. ABDUL GAFUR M, - B.Tech, M.Tech, Ph.D, FIE, SM-IEEE - 2026-2027',
    paragraphs: [
      'We proudly witness our first batch of students preparing to graduate, a milestone that reflects how far we have come in our journey of shaping future-ready professionals. You are our torchbearers — the living embodiment of our core values, perseverance, and intellectual spirit. Another highlight this year will be the Pan-KMCT Arts Festival, where over two dozen sister institutions under the KMCT Group will come together in a celebration of creativity, culture, and camaraderie. This grand event will offer our students a vibrant platform to express themselves beyond classrooms and connect with peers from across the KMCT family.',
      'We proudly witness our first batch of students preparing to graduate, a milestone that reflects how far we have come in our journey of shaping future-ready professionals. You are our torchbearers — the living embodiment of our core values, perseverance, and intellectual spirit. Another highlight this year will be the Pan-KMCT Arts Festival, where over two dozen sister institutions under the KMCT Group will come together in a celebration of creativity, culture, and camaraderie. This grand event will offer our students a vibrant platform to express themselves beyond classrooms and connect with peers from across the KMCT family.',
      'Wishing you all a productive and fulfilling year ahead.',
    ],
    closingSalutation: 'Warm regards,',
    name: 'Dr. Abdul Gafur M',
    qualifications: 'B.Tech, M.Tech, Ph.D, FIE, SM-IEEE',
    badge: 'Principal',
  },
}
