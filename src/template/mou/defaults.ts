import type { MouPageData } from './types'

const mouHeroFallback = '/assets/mou/mou-hero.jpg'
const mouSigningFallback = '/assets/mou/mou-signing.jpg'
const mouCollabFallback = '/assets/mou/mou-academic-collaboration.jpg'
const mouResearchFallback = '/assets/mou/mou-research-innovation.jpg'
const mouIndustryFallback = '/assets/mou/mou-industry-engagement.jpg'
const mouGal1Fallback = '/assets/mou/mou-gallery-1.jpg'
const mouGal2Fallback = '/assets/mou/mou-gallery-2.jpg'
const mouGal3Fallback = '/assets/mou/mou-gallery-3.jpg'
const mouGal4Fallback = '/assets/mou/mou-gallery-4.jpg'
const mouGal5Fallback = '/assets/mou/mou-gallery-5.jpg'

export const mouDefaults: MouPageData = {
  visibility: {
    hero: true,
    mouIntroduction: true,
    highlights: true,
    cta: true,
    gallery: true,
  },
  hero: {
    title: 'MoU',
    description:
      'Discover KMCT College of Engineering, where academic excellence meets innovation and impactful collaborations. Explore how our partnerships empower minds, inspire ideas, and create endless possibilities.',
    backgroundImage: mouHeroFallback,
    imageAlt: 'MoU - KMCT College of Engineering',
  },
  mouIntroduction: {
    eyebrow: 'COLLABORATION',
    title: 'Memorandum of Understanding (MoU)',
    description:
      'Building strong partnerships is key to our mission. Our MoUs with renowned institutions and industry leaders pave the way for cutting-edge research, hands-on internships, and student development.\n\nBy building strong partnerships with leading institutions and industry leaders, we pave the way for cutting-edge research, hands-on internships, and student development.',
    image: mouSigningFallback,
    imageAlt: 'KMCT College of Engineering MoU Signing Ceremony',
  },
  highlights: {
    eyebrow: 'KEY HIGHLIGHTS',
    title: 'What Our MoUs Enable',
    items: [
      {
        id: 'academic-collaboration',
        title: 'Academic Collaboration',
        description:
          'Fostering joint academic programs, faculty exchanges, guest lectures, and student development initiatives with premier institutions.',
        image: mouCollabFallback,
        imageAlt: 'Academic Collaboration at KMCT College of Engineering',
      },
      {
        id: 'research-innovation',
        title: 'Research & Innovation',
        description:
          'Advancing high-impact collaborative research, funded laboratory projects, student patent creation, and incubation programs.',
        image: mouResearchFallback,
        imageAlt: 'Research and Innovation Labs at KMCT College of Engineering',
      },
      {
        id: 'industry-engagement',
        title: 'Industry Engagement',
        description:
          'Creating opportunities for internships, placements, industrial visits and real-world exposure.',
        image: mouIndustryFallback,
        imageAlt: 'Industry Engagement and Strategic Partnerships',
      },
    ],
  },
  cta: {
    title: 'Building Partnerships for Progress',
    description:
      'Explore our Memoranda of Understanding with academic institutions and industry partners that strengthen collaboration, knowledge sharing, and professional development.',
    buttonText: 'View →',
    buttonLink: '#',
  },
  gallery: {
    eyebrow: 'OUR MANAGEMENT',
    title: 'Gallery',
    images: [
      {
        id: 'gal-1',
        image: mouGal1Fallback,
        imageAlt: 'MoU Partnership Signing and Executive Handshake',
        title: 'Executive Partnership Handshake',
      },
      {
        id: 'gal-2',
        image: mouGal2Fallback,
        imageAlt: 'Student and Faculty Collaborative High Five',
        title: 'Collaborative Success',
      },
      {
        id: 'gal-3',
        image: mouGal3Fallback,
        imageAlt: 'Team Project Strategy Review',
        title: 'Project Analytics Review',
      },
      {
        id: 'gal-4',
        image: mouGal4Fallback,
        imageAlt: 'Industry Mentorship and Discussion',
        title: 'Industry Mentorship Discussion',
      },
      {
        id: 'gal-5',
        image: mouGal5Fallback,
        imageAlt: 'Corporate Growth Presentation and Review',
        title: 'Strategic Growth Presentation',
      },
    ],
  },
}
