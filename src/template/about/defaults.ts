import type { AboutPageData } from './types'

const aboutHeroFallback = '/assets/about/about-hero.jpg'
const aboutIntroFallback = '/assets/about/about-intro-v2.jpg'
const leaderChairman = '/assets/about/leader-chairman-v2.jpg'
const leaderPrincipal = '/assets/about/leader-principal-v2.jpg'

/**
 * Developer-owned default content for the About Page template.
 * Matches the KMCT College of Engineering About Page architecture.
 */
export const aboutDefaults: AboutPageData = {
  visibility: {
    hero: true,
    aboutIntroduction: true,
    stats: true,
    visionMission: true,
    leadership: true,
    organogram: true,
  },
  hero: {
    title: 'Engineering the Future Through Knowledge & Innovation.',
    description:
      'KMCT COLLEGE OF ENGINEERING empowers students with hands-on education, cutting-edge research, and industry-aligned skills to shape the future.',
    backgroundImage: aboutHeroFallback,
    imageAlt: 'Engineering the Future Through Knowledge & Innovation - KMCT',
  },
  aboutIntroduction: {
    eyebrow: 'About Business Coaching',
    title: 'Hear what people are saying About career Management.',
    alignment: 'left',
    description:
      'As a Business Coach, Mark not only understands the nuances necessary to navigate the hiring cycle but can help discover right path to a rewarding career or assistance in "moving up" the ladder. His program is custom to the needs of each of his Career Coaching clients. As a Business Coach, Mark not only understands the nuances necessary to navigate the hiring cycle but can help discover right\n\npath to a rewarding career or assistance in "moving up" the ladder. His program is custom to the needs of each of his Career Coaching clients. As a Business Coach, Mark not only understands the nuances necessary to navigate the hiring cycle but can help discover right path to a rewarding career or assistance in "moving up" the ladder.',
    image: aboutIntroFallback,
    imageAlt: 'Hear what people are saying About career Management - KMCT',
  },
  stats: [
    {
      id: 'stat-years',
      value: '16+',
      label: 'YEARS OF EXCELLENCE',
    },
    {
      id: 'stat-students',
      value: '991+',
      label: 'ACTIVE STUDENTS',
    },
    {
      id: 'stat-global-1',
      value: '196+',
      label: 'GLOBAL RECRUITERS',
    },
    {
      id: 'stat-global-2',
      value: '196+',
      label: 'GLOBAL RECRUITERS',
    },
  ],
  visionMissionHeader: {
    eyebrow: 'VISION & MISSION',
    title: 'Vision & Mission',
  },
  visionMission: [
    {
      id: 'vision',
      title: 'Our Vision',
      description:
        'To mould competent healthcare professionals with leadership qualities through quality education, practice, and research.',
      icon: 'eye',
    },
    {
      id: 'mission',
      title: 'Our Mission',
      description:
        'To mould competent healthcare professionals with leadership qualities through quality education, practice, and research.',
      icon: 'eye',
    },
  ],
  leadership: {
    eyebrow: 'LEADERSHIP',
    title: 'Leadership Messages',
    alignment: 'center',
    members: [
      {
        id: 'mark-smith-chairman',
        name: 'Mark smith',
        role: 'Chairman',
        title: 'Leadership Message',
        image: leaderChairman,
        messages: [
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore',
          'magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.Lorem ipsum dolor sit amet , consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.',
        ],
      },
      {
        id: 'mark-smith-leader-2',
        name: 'Mark smith',
        role: 'Chairman',
        title: 'Leadership Message',
        image: leaderPrincipal,
        messages: [
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore',
          'magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.Lorem ipsum dolor sit amet , consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.',
        ],
      },
    ],
  },
  organogram: {
    eyebrow: '-COLLEGE STRUCTURE',
    title: 'Explore our organogram',
    button: {
      label: 'Download Organogram',
      href: '/organogram',
    },
  },
}
