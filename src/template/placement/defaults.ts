import type { PlacementPageData } from './types'

export const placementDefaults: PlacementPageData = {
  hero: {
    title: 'Shape Your Future In Engineering & Intelligent Technology',
    description:
      'Empowering engineering graduates with robust industry-oriented training, professional mentorship, and recruitment opportunities with top multinational corporations and tech leaders.',
    backgroundImage: null,
    imageAlt: 'Training & Placement Cell Hero Background',
  },
  overview: {
    eyebrow: 'CAREER & DEVELOPMENT',
    title: 'An education built for a changing world.',
    description:
      'From the moment you step onto our campus, the Training & Placement Cell works tirelessly to bridge the gap between academic theory and real-world industrial practice. We believe in nurturing well-rounded engineers who possess strong technical foundations, critical problem-solving skills, and executive communication capabilities.\n\nThrough personalized career counseling, industry certifications, cutting-edge technical bootcamps, and executive leadership workshops, our students develop the confidence and technical acumen required to thrive in top multinational corporations and tech innovators across the globe.',
    image: '/assets/placement/placement-intro.jpg',
    imageAlt: 'Engineering students at KMCT College of Engineering campus',
  },
  services: {
    eyebrow: 'ROLES OF THE CELL',
    title: 'Three steps. One meaningful beginning.',
    items: [
      {
        id: 'service-1',
        stepNumber: '01',
        icon: 'graduation',
        title: 'Campus Recruitment',
        description:
          'Organise full-cycle on-campus and virtual recruitment drives for leading multi-national enterprises.',
      },
      {
        id: 'service-2',
        stepNumber: '02',
        icon: 'code',
        title: 'Skill Enhancement',
        description:
          'Conduct comprehensive training on aptitude, soft communication skills, coding and technical proficiencies.',
      },
      {
        id: 'service-3',
        stepNumber: '03',
        icon: 'landmark',
        title: 'Internship Facilitation',
        description:
          'Facilitate corporate internships and real-world industrial projects for applied engineering exposure.',
      },
      {
        id: 'service-4',
        stepNumber: '04',
        icon: 'check',
        title: 'Career Counselling',
        description:
          'Provide one-on-one personalized advisory and trajectory mapping matching each student’s career aspirations.',
      },
      {
        id: 'service-5',
        stepNumber: '05',
        icon: 'cog',
        title: 'Mock Interview Rounds',
        description:
          'Arrange technical panels, resume polishing bootcamps, and rigorous behavioral mock interview drills.',
      },
      {
        id: 'service-6',
        stepNumber: '06',
        icon: 'hierarchy',
        title: 'Corporate Relations',
        description:
          'Build and foster enduring industry partnerships for academic collaboration and priority placement tie-ups.',
      },
      {
        id: 'service-7',
        stepNumber: '07',
        icon: 'cloud',
        title: 'Expert Talks & Seminars',
        description:
          'Coordinate high-impact seminars, webinars, and masterclasses conducted by distinguished corporate luminaries.',
      },
      {
        id: 'service-8',
        stepNumber: '08',
        icon: 'check',
        title: 'Performance Tracking',
        description:
          'Monitor individual student progression metrics, offer remedial assistance, and guide students continually.',
      },
      {
        id: 'service-9',
        stepNumber: '09',
        icon: 'graduation',
        title: 'Higher Education Support',
        description:
          'Equip ambitious graduates for national competitive exams (GATE/CAT) and prestigious global master’s admissions.',
      },
    ],
  },
  highlights: {
    eyebrow: 'HOW WE PREPARE STUDENTS',
    title: 'Three steps. One meaningful beginning.',
    items: [
      {
        id: 'highlight-1',
        stepNumber: '1',
        title: 'Aptitude training',
        description:
          'Quantitative, logical and verbal practice for company screening tests.',
      },
      {
        id: 'highlight-2',
        stepNumber: '2',
        title: 'Soft skills',
        description:
          'Communication, teamwork and presentation sessions for every batch.',
      },
      {
        id: 'highlight-3',
        stepNumber: '3',
        title: 'Technical readiness',
        description:
          'Domain and coding preparation guided by faculty and industry mentors.',
      },
      {
        id: 'highlight-4',
        stepNumber: '3',
        title: 'Technical readiness',
        description:
          'Domain and coding preparation guided by faculty and industry mentors.',
      },
    ],
  },
  process: {
    eyebrow: 'PLACEMENT PROCESS',
    title: 'From registration to offer.',
    steps: [
      {
        stepNumber: 'STEP 01',
        title: 'Registration'
      },
      {
        stepNumber: 'STEP 02',
        title: 'Training'
      },
      {
        stepNumber: 'STEP 03',
        title: 'Pre-Placement Talks'
      },
      {
        stepNumber: 'STEP 04',
        title: 'Interviews'
      },
      {
        stepNumber: 'STEP 05',
        title: 'Offer & Placement'
      },
    ],
  },
  placedStudents: {
    eyebrow: 'CAREER RECORDS',
    title: 'Where our graduates are building careers',
    subtitle: 'Meet some of the students who went from campus to leading companies.',
    showViewAll: true,
    viewAllText: 'View all placed students',
    viewAllHref: '/placement/students',
    displayLimit: 8,
    students: [
      {
        id: 'placed-1',
        name: 'Farhan K.',
        role: 'SOFTWARE ENGINEER',
        department: 'B.Tech CSE',
        batchYear: "BATCH '23",
        company: 'Infosys',
        package: '12 LPA',
        studentPhoto: '/assets/placement/student-farhan.jpg',
      },
      {
        id: 'placed-2',
        name: 'Sneha Nair',
        role: 'CLOUD ARCHITECT',
        department: 'B.Tech CSE',
        batchYear: "BATCH '23",
        company: 'TCS Digital',
        package: '14 LPA',
        studentPhoto: '/assets/placement/student-sneha.jpg',
      },
      {
        id: 'placed-3',
        name: 'Ananya P.',
        role: 'AI SPECIALIST',
        department: 'B.Tech AI & DS',
        batchYear: "BATCH '22",
        company: 'Cognizant',
        package: '10 LPA',
        studentPhoto: '/assets/placement/student-ananya.jpg',
      },
      {
        id: 'placed-4',
        name: 'Rahul Menon',
        role: 'VLSI ENGINEER',
        department: 'B.Tech ECE',
        batchYear: "BATCH '23",
        company: 'Bosch',
        package: '16 LPA',
        studentPhoto: '/assets/placement/student-rahul.jpg',
      },
      {
        id: 'placed-5',
        name: 'Fathima Zahra',
        role: 'STRUCTURAL ENG.',
        department: 'B.Tech CE',
        batchYear: "BATCH '22",
        company: 'L&T Const.',
        package: '9.5 LPA',
        studentPhoto: '/assets/placement/student-devika.jpg',
      },
      {
        id: 'placed-6',
        name: 'Gopika Raj',
        role: 'FULLSTACK DEV',
        department: 'B.Tech CSE',
        batchYear: "BATCH '23",
        company: 'Wipro',
        package: '11 LPA',
        studentPhoto: '/assets/placement/student-meera.jpg',
      },
      {
        id: 'placed-7',
        name: 'Aditya Menon',
        role: 'SYSTEMS ARCHITECT',
        department: 'B.Tech CSE',
        batchYear: "BATCH '23",
        company: 'TCS Digital',
        package: '14 LPA',
        studentPhoto: '/assets/placement/student-aditya.jpg',
      },
      {
        id: 'placed-8',
        name: 'Gokul Raj',
        role: 'SITE ENGINEER',
        department: 'B.Tech CE',
        batchYear: "BATCH '22",
        company: 'Zoho Corp',
        package: '10 LPA',
        studentPhoto: '/assets/placement/student-gokul.jpg',
      },
    ],
  },
  recruiters: {
    eyebrow: 'TOP RECRUITERS',
    title: 'Companies that hire from us',
    recruiters: [
      { name: 'Infosys', category: 'IT & Consulting' },
      { name: 'TCS', category: 'IT & Consulting' },
      { name: 'Wipro', category: 'IT & Consulting' },
      { name: 'Bosch', category: 'Engineering & Tech' },
      { name: 'UST', category: 'IT & Consulting' },
      { name: 'Cognizant', category: 'IT & Consulting' },
    ],
  },
  events: {
    eyebrow: '-RECRUITMENT & DRIVES-',
    title: 'Upcoming Placement Drives & Sessions',
    viewAllLink: {
      label: 'View all',
      href: '/news-and-events',
    },
    items: [
      {
        id: 'placement-event-1',
        badge: 'CAMPUS DRIVE',
        date: '15 NOV 2026',
        title: 'TCS Mega Recruitment Drive & Technical Assessment',
        description:
          'Comprehensive written assessment and interview rounds for final-year engineering graduates across all streams.',
        image: '/assets/placement/placement-training-1.jpg',
        href: '/news-and-events',
      },
      {
        id: 'placement-event-2',
        badge: 'BOOTCAMP',
        date: '28 NOV 2026',
        title: 'Full-Stack Technical Interview Masterclass',
        description:
          'Intensive interview preparation and mock coding rounds hosted by corporate tech leads and industry practitioners.',
        image: '/assets/placement/placement-training-2.jpg',
        href: '/news-and-events',
      },
      {
        id: 'placement-event-3',
        badge: 'SEMINAR',
        date: '10 DEC 2026',
        title: 'Global Career Horizons & Core Engineering Pathways',
        description:
          'Distinguished panel discussion exploring international careers, high-growth technology roles, and corporate readiness.',
        image: '/assets/placement/placement-training-3.jpg',
        href: '/news-and-events',
      },
    ],
  },
  team: {
    eyebrow: '-Faculty In-Charge-',
    title: 'Guide , Mentor , Inspire.',
    description:
      'Our dedicated faculty mentors encourage students to excel in sports while fostering discipline, teamwork, leadership, and personal growth.Our dedicated faculty mentors encourage students to excel in sports while fostering discipline, teamwork, leadership, and personal growth.',
    members: [
      {
        id: 'team-1',
        name: 'Dr. Afeefa K. M.',
        role: 'Placement Officer',
        email: 'placement@college.edu',
        image: '/assets/placement/dr-afeefa.jpg',
      },
      {
        id: 'team-2',
        name: 'Prof. Arun Kumar',
        role: 'Placement Coordinator',
        email: 'placement@college.edu',
        image: '/assets/placement/prof-arun-kumar.jpg',
      },
    ],
  },
  cta: {
    title: 'Turn Your Ideas To Successfull Ventures',
    description:
      'Join the KIIC ecosystem today and gain access to the resources, mentorship, and funding youneed to scale globally.',
    buttonText: 'Apply Now',
    buttonLink: '/admission',
  },
  visibility: {
    hero: true,
    overview: true,
    services: true,
    highlights: true,
    process: true,
    placedStudents: true,
    recruiters: true,
    events: true,
    team: true,
    cta: true,
  },
}
