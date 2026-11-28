import type { ResearchAndDevelopmentPageData } from './types'

const rdHeroFallback = '/assets/about/about-hero.jpg'
const rdOverviewFallback = '/assets/rnd/rnd-overview.jpg'

export const researchAndDevelopmentDefaults: ResearchAndDevelopmentPageData = {
  visibility: {
    hero: true,
    overview: true,
    objectives: true,
    faculty: true,
    highlights: true,
  },
  hero: {
    title: 'Research & Development (R&D) Cell',
    description:
      'Advancing scientific inquiry, technological innovation, and interdisciplinary research at KMCT College of Engineering. We empower faculty and students to translate groundbreaking ideas into high-impact solutions, publications, and patents.',
    backgroundImage: rdHeroFallback,
    imageAlt: 'Research & Development Cell - KMCT College of Engineering',
  },
  overview: {
    eyebrow: 'ABOUT THE R&D CELL',
    title: 'Driving Academic Excellence & Technology Translation',
    paragraphs: [
      'The Research and Development (R&D) Cell promotes a culture of research, innovation, and academic excellence within the institution. It encourages faculty members and students to explore new ideas, undertake research projects, and develop innovative solutions to real-world challenges. The cell supports research activities, interdisciplinary collaboration, publications, and industry partnerships, fostering an environment of continuous learning and technological advancement.',
      'By establishing strategic linkages with leading scientific laboratories, industrial consortia, and funding agencies, the cell accelerates the translation of theoretical inquiries into viable intellectual property, patented solutions, and published research with measurable social impact.',
    ],
    image: rdOverviewFallback,
    imageAlt: 'Research and Development Laboratory at KMCT College of Engineering',
  },
  objectives: {
    eyebrow: 'FOCUS AREAS',
    title: 'Our Objectives',
    items: [
      {
        number: '01',
        icon: 'search',
        title: 'Promote Research',
        description: 'Encourage funded projects, publications and patents among students and faculty.',
      },
      {
        number: '02',
        icon: 'lightbulb',
        title: 'Foster Innovation',
        description: 'Create space for ideas to become prototypes through workshops and challenges.',
      },
      {
        number: '03',
        icon: 'rocket',
        title: 'Support Entrepreneurship',
        description: 'Offer mentoring and incubation guidance for student-led ventures.',
      },
      {
        number: '04',
        icon: 'network',
        title: 'Build Industry Collaborations',
        description: 'Connect campus research with industry partners, experts and real-world problems.',
      },
    ],
  },
  faculty: {
    eyebrow: '-Faculty Coordinator',
    heading: 'Guide , Mentor , Inspire.',
    message:
      'Our dedicated faculty mentors encourage students to excel in sports while fostering discipline, teamwork, leadership, and personal growth.Our dedicated faculty mentors encourage students to excel in sports while fostering discipline, teamwork, leadership, and personal growth.',
    name: 'Dr. Afeefa K. M.',
    designation: 'Faculty In Charge',
    email: 'placement@college.edu',
    photo: '/assets/clubs/dr-afeefa.jpg',
  },
  highlights: {
    eyebrow: 'KEY HIGHLIGHTS',
    title: 'Captured Moments',
    items: [
      {
        title: 'Academic Collaboration',
        description:
          'Partnering with premier universities and scientific bodies for joint research initiatives, seminars, and knowledge sharing.',
        image: '/assets/mou/mou-academic-collaboration.jpg',
        imageAlt: 'Academic Collaboration',
      },
      {
        title: 'Research & Innovation',
        description:
          'Empowering faculty and scholars with state-of-the-art laboratory facilities to pioneer patents, publications, and products.',
        image: '/assets/mou/mou-research-innovation.jpg',
        imageAlt: 'Research & Innovation',
      },
      {
        title: 'Industry Engagement',
        description:
          'Creating opportunities for internships, placements, industrial visits and real-world exposure.',
        image: '/assets/mou/mou-industry-engagement.jpg',
        imageAlt: 'Industry Engagement',
      },
    ],
  },
}
