import type { IicPageData } from './types'

const iicHeroFallback = '/assets/about/about-hero.jpg'
const iicOverviewFallback = '/assets/iic/iic-overview.jpg'

export const iicDefaults: IicPageData = {
  visibility: {
    hero: true,
    overview: true,
    ecosystem: true,
    kiic: true,
    keyObjectives: true,
    events: true,
    faculty: true,
  },
  hero: {
    title: "Institution's Innovation Council (IIC)",
    description:
      "Fostering a vibrant culture of innovation, creative problem-solving, and technology-driven entrepreneurship at KMCT College of Engineering. Nurturing aspiring student innovators, hackathons, prototypes, and intellectual property development.",
    backgroundImage: iicHeroFallback,
    imageAlt: "Institution's Innovation Council (IIC) - KMCT College of Engineering",
  },
  overview: {
    eyebrow: '-OVERVIEW',
    title: 'A Platform for Innovation, Entrepreneurship and Student–Led Problem Solving',
    paragraphs: [
      "The Institution's Innovation Council (IIC) serves as a platform to nurture innovation, encourage entrepreneurship and empower students to turn ideas into real-world solutions. Through mentorship, industry collaboration and structured support, IIC helps build a vibrant ecosystem for creativity, research and impact–driven startups.",
      "The Institution's Innovation Council (IIC) serves as a platform to nurture innovation, encourage entrepreneurship and empower students to turn ideas into real-world solutions.",
    ],
    image: iicOverviewFallback,
    imageAlt: "Institution's Innovation Council Maker Space and Students",
    badges: [
      {
        icon: 'sliders',
        title: 'Encourage',
        subtitle: 'Innovation',
      },
      {
        icon: 'sparkle',
        title: 'Support',
        subtitle: 'Entrepreneurship',
      },
      {
        icon: 'globe',
        title: 'Create',
        subtitle: 'Real-World Impact',
      },
    ],
  },
  ecosystem: {
    eyebrow: 'WHY IIC',
    title: 'Building a Stronger Innovation Ecosystem',
    items: [
      {
        id: 'innovation-culture',
        icon: 'bulb',
        title: 'Innovation Culture',
        description: 'Encouraging creativity and new ideas.',
      },
      {
        id: 'mentorship',
        icon: 'mentorship',
        title: 'Mentorship',
        description: 'Guidance from experts and industry leaders.',
      },
      {
        id: 'startup-readiness',
        icon: 'startup',
        title: 'Startup Readiness',
        description: 'Preparing students for real-world challenges.',
      },
      {
        id: 'industry-connect',
        icon: 'industry',
        title: 'Industry Connect',
        description: 'Bridging academia and industry.',
      },
    ],
  },
  kiic: {
    eyebrow: '-KIIC',
    title: 'KIIC — KMCT Innovation & Incubation Centre',
    paragraphs: [
      'KIIC provides infrastructure, mentorship and resources to support early-stage ideas and transform them into sustainable ventures. It connects students, faculty and industry to foster innovation and entrepreneurship.KIIC provides infrastructure, mentorship and resources to support early-stage ideas and transform them into sustainable ventures. It connects students, faculty and industry to foster innovation and entrepreneurship.',
      'KIIC provides infrastructure, mentorship and resources to support early-stage ideas and transform them into sustainable ventures. It connects students, faculty and industry to foster innovation and entrepreneurship.KIIC provides infrastructure, mentorship and resources to support early-stage ideas and transform them into sustainable ventures. It connects students, faculty and industry to foster innovation and entrepreneurship.',
    ],
    image: '/assets/facilities/facility-lab-1.jpg',
    imageAlt: 'KMCT Innovation & Incubation Centre (KIIC) Computer Lab',
    button: {
      label: 'Explore KIIC ↗',
      href: 'https://kiic.kmct.edu.in',
      target: '_blank',
      showArrow: false,
    },
  },
  keyObjectives: {
    title: 'Our Key Objectives',
    items: [
      {
        id: 'foster-innovation',
        number: '01',
        title: 'Foster Innovation',
        description: 'Encourage creative thinking and solution-oriented mindset.',
      },
      {
        id: 'encourage-entrepreneurship',
        number: '02',
        title: 'Encourage Entrepreneurship',
        description: 'Support and mentor student startups and early-stage ideas.',
      },
      {
        id: 'support-prototyping',
        number: '03',
        title: 'Support Prototyping',
        description: 'Provide resources and facilities for product development.',
      },
      {
        id: 'connect-industry',
        number: '04',
        title: 'Connect with Industry',
        description: 'Facilitate collaborations and knowledge exchange.',
      },
      {
        id: 'build-ipr',
        number: '05',
        title: 'Build IPR Awareness',
        description: 'Promote intellectual property rights and IP management.',
      },
      {
        id: 'enable-startup',
        number: '06',
        title: 'Enable Startup Growth',
        description: 'Offer guidance, funding support and ecosystem access.',
      },
    ],
  },
  events: {
    eyebrow: '-EVENTS & WORKSHOPS',
    title: "What's happening in IIC",
    viewAllLink: {
      label: 'View all',
      href: '/news-and-events',
    },
    items: [
      {
        id: 'iic-default-1',
        badge: 'WORKSHOP',
        date: '18 MAR 2026',
        title: 'Design Thinking & Startup Ideation Bootcamp',
        description: 'Interactive workshop helping students transform innovative concepts into viable startup prototypes.',
        image: '/assets/facilities/facility-lab-1.jpg',
        href: '/news-and-events',
      },
      {
        id: 'iic-default-2',
        badge: 'HACKATHON',
        date: '05 APR 2026',
        title: 'KMCT Smart India Hackathon Internal Round',
        description: '36-hour internal hackathon evaluating student hardware and software problem statements.',
        image: '/assets/facilities/facility-lab-2.jpg',
        href: '/news-and-events',
      },
      {
        id: 'iic-default-3',
        badge: 'SEMINAR',
        date: '22 APR 2026',
        title: 'IPR & Patent Filing for Student Innovators',
        description: 'Comprehensive session by patent attorney on filing provisional patents for engineering projects.',
        image: '/assets/about/about-hero.jpg',
        href: '/news-and-events',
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
}
