import type { AcademicProgramPageData } from './types'

export const academicProgramDefaults: AcademicProgramPageData = {
  visibility: {
    hero: true,
    overview: true,
    dimensions: true,
    outcomes: true,
    curriculum: true,
    syllabus: true,
    recruiters: true,
    cta: true,
  },
  hero: {
    title: 'Bachelor of Technology (B.Tech)',
    description:
      'A comprehensive four-year undergraduate engineering program affiliated with APJ Abdul Kalam Technological University and approved by AICTE, empowering students with rigorous core theory, modern laboratory hands-on training, and industry-oriented innovation.',
    backgroundImage: '/assets/department/cse-hero.jpg',
    imageAlt: 'Academic Program Hero Background',
  },
  overview: {
    eyebrow: '— PROGRAMME OVERVIEW',
    title: 'More Than Degree , A World Of Possibilities',
    paragraphs: [
      'As an engineering graduate, you need more than just theoretical concepts. Our curriculum empowers you to navigate complex technological challenges, master core engineering fundamentals, and discover the right trajectory to elevate your career. Designed in alignment with APJ Abdul Kalam Technological University and AICTE norms, this program bridges academic excellence with industry innovation.',
      'Through state-of-the-art incubation hubs, industry-partnered research labs, and dedicated mentorship from distinguished faculty, students gain the analytical depth and practical dexterity required to thrive in competitive global engineering landscapes.',
    ],
    image: '/assets/department/cse-overview.jpg',
    imageAlt: 'Students and faculty collaborating at KMCT College of Engineering',
    badgeText: 'Accredited by NBA & NAAC',
    ctaText: 'Explore Syllabus',
    ctaLink: '#syllabus',
  },
  dimensions: {
    eyebrow: '— CORE CURRICULAR FOCUS',
    title: 'Key learning dimensions',
    description:
      'A specialized training experience, from core technology principles to emerging frontiers.',
    dimensions: [
      {
        id: 'dim-1',
        number: '01',
        title: 'Programming & Software',
        description:
          'Mastery in algorithmic foundations, software engineering practices, system design & scalable enterprise engineering.',
        tags: ['PYTHON', 'DEVOPS', 'FULLSTACK'],
        icon: 'code',
      },
      {
        id: 'dim-2',
        number: '02',
        title: 'Artificial Intelligence',
        description:
          'Explore intelligent systems, machine learning models, natural language processing, and advanced neural architectures.',
        tags: ['ML/DL', 'NLP', 'PYTORCH'],
        icon: 'cpu',
      },
      {
        id: 'dim-3',
        number: '03',
        title: 'Data & Analytics',
        description:
          'Advanced data engineering pipelines, distributed database systems, and statistical predictive modeling.',
        tags: ['BIG DATA', 'SQL/ETL', 'APACHE'],
        icon: 'database',
      },
    ],
  },
  outcomes: {
    eyebrow: '• ACCREDITED FRAMEWORK',
    title: 'Program Outcomes',
    highlightWord: '(POs)',
    description:
      'Engineering Graduates will be equipped to apply comprehensive mathematical foundations, scientific inquiry, and modern multidisciplinary principles across high-impact professional engineering environments.',
    pos: [
      {
        id: 'po-1',
        number: '01',
        badge: 'CORE ENGINEERING',
        title: 'Engineering Knowledge',
        description:
          'Apply the knowledge of mathematics, science, engineering fundamentals, and an engineering specialization to the solution of complex engineering problems.',
      },
      {
        id: 'po-2',
        number: '02',
        badge: 'PROBLEM ANALYSIS',
        title: 'Problem Analysis',
        description:
          'Identify, formulate, review research literature, and analyze complex engineering problems reaching substantiated conclusions using first principles of mathematics and engineering sciences.',
      },
      {
        id: 'po-3',
        number: '03',
        badge: 'DESIGN & DEV',
        title: 'Design & Development',
        description:
          'Design solutions for complex engineering problems and design system components or processes that meet specified needs with appropriate consideration for public health and safety.',
      },
      {
        id: 'po-4',
        number: '04',
        badge: 'INVESTIGATION',
        title: 'Conduct Investigations',
        description:
          'Use research-based knowledge and research methods including design of experiments, analysis and interpretation of data, and synthesis of the information to provide valid conclusions.',
      },
      {
        id: 'po-5',
        number: '05',
        badge: 'MODERN TOOLS',
        title: 'Modern Tool Usage',
        description:
          'Create, select, and apply appropriate techniques, resources, and modern engineering and IT tools including prediction and modeling to complex engineering activities.',
      },
      {
        id: 'po-6',
        number: '06',
        badge: 'SOCIETAL IMPACT',
        title: 'The Engineer and Society',
        description:
          'Apply reasoning informed by contextual knowledge to assess societal, health, safety, legal, and cultural issues and consequent responsibilities relevant to professional engineering practice.',
      },
      {
        id: 'po-7',
        number: '07',
        badge: 'SUSTAINABILITY',
        title: 'Environment & Sustainability',
        description:
          'Understand the impact of professional engineering solutions in societal and environmental contexts, and demonstrate the knowledge of, and need for sustainable development.',
      },
      {
        id: 'po-8',
        number: '08',
        badge: 'PROFESSIONAL ETHICS',
        title: 'Ethics & Integrity',
        description:
          'Apply ethical principles and commit to professional ethics, responsibilities, and norms of engineering practice.',
      },
      {
        id: 'po-9',
        number: '09',
        badge: 'TEAM DYNAMICS',
        title: 'Individual & Team Work',
        description:
          'Function effectively as an individual, and as a member or leader in diverse teams, and in multidisciplinary settings.',
      },
      {
        id: 'po-10',
        number: '10',
        badge: 'COMMUNICATION',
        title: 'Communication Skills',
        description:
          'Communicate effectively on complex engineering activities with the engineering community and with society at large, such as comprehending and writing effective reports.',
      },
      {
        id: 'po-11',
        number: '11',
        badge: 'PROJECT MGMT',
        title: 'Project Management & Finance',
        description:
          'Demonstrate knowledge and understanding of engineering and management principles and apply these to one\'s own work, as a member and leader in a team.',
      },
      {
        id: 'po-12',
        number: '12',
        badge: 'LIFELONG LEARNING',
        title: 'Life-long Learning',
        description:
          'Recognize the need for, and have the preparation and ability to engage in independent and life-long learning in the broadest context of technological change.',
      },
    ],
    psos: [
      {
        id: 'pso-1',
        number: '01',
        badge: 'SYSTEM ARCHITECTURE',
        title: 'Software System Architecture',
        description:
          'Analyze, design, and implement complex software engineering architectures utilizing cutting-edge methodologies and modern software platforms.',
      },
      {
        id: 'pso-2',
        number: '02',
        badge: 'INTELLIGENT COMPUTING',
        title: 'Intelligent Computing Systems',
        description:
          'Develop algorithmic solutions and cognitive systems utilizing Machine Learning, Computer Vision, and distributed cloud computing frameworks.',
      },
      {
        id: 'pso-3',
        number: '03',
        badge: 'SECURE INFRASTRUCTURE',
        title: 'Cybersecurity & Networks',
        description:
          'Evaluate and safeguard enterprise computing infrastructure using modern cryptographic standards, ethical auditing, and secure protocols.',
      },
    ],
    peos: [
      {
        id: 'peo-1',
        number: '01',
        badge: 'CAREER EXCELLENCE',
        title: 'Professional Mastery',
        description:
          'Graduates will establish successful professional careers in computing industries, governmental institutions, or academia with recognized technical competence.',
      },
      {
        id: 'peo-2',
        number: '02',
        badge: 'HIGHER STUDIES & R&D',
        title: 'Advanced Research',
        description:
          'Graduates will pursue higher education and research in world-class institutions, contributing to breakthrough innovations in multidisciplinary engineering domains.',
      },
      {
        id: 'peo-3',
        number: '03',
        badge: 'LEADERSHIP & ETHICS',
        title: 'Ethical Leadership',
        description:
          'Graduates will demonstrate professional ethics, leadership qualities, effective teamwork, and positive societal impact throughout their professional endeavors.',
      },
    ],
  },
  curriculum: {
    eyebrow: '— CURRICULUM ARCHITECTURE',
    title: 'Curriculum',
    description:
      'KTU-regulated semester-wise scheme and comprehensive academic credit structure.',
    schemes: [
      {
        id: 'scheme-2024',
        regulationBadge: '• KTU 2024 REGULATION',
        title: '2024 Scheme',
        fileInfo: 'B.Tech in Computer Science & Engineering (PDF 2.4 MB)',
        downloadUrl: '/assets/documents/curriculum-2024.pdf',
      },
      {
        id: 'scheme-2019',
        regulationBadge: '• KTU 2019 REGULATION',
        title: '2019 Scheme',
        fileInfo: 'B.Tech in Computer Science & Engineering (PDF 1.8 MB)',
        downloadUrl: '/assets/documents/curriculum-2019.pdf',
      },
    ],
  },
  syllabus: {
    eyebrow: '— SYLLABUS —',
    title: 'Program Syllabus',
    description:
      'Download the complete and up-to-date university program syllabus approved by the Academic Council & APJ Abdul Kalam Technological University.',
    cardBadge: '• APJ ABDUL KALAM TECHNOLOGICAL UNIVERSITY',
    cardTitle: 'University Prescribed Syllabus',
    cardDescription:
      'Complete semester-wise detailed syllabus including core course modules, elective baskets, credit breakdowns, laboratory requirements, and continuous evaluation scheme.',
    downloadButtonText: 'Download Complete Syllabus',
    downloadUrl: '/assets/documents/syllabus-complete.pdf',
  },
  recruiters: {
    title: 'Recruiters',
    description: 'Top companies and global brands that hire our graduates.',
    recruiters: [
      { id: 'rec-1', name: 'Apple' },
      { id: 'rec-2', name: 'Spotify' },
      { id: 'rec-4', name: 'Adobe' },
      { id: 'rec-5', name: 'Airtel' },
      { id: 'rec-6', name: 'Google' },
      { id: 'rec-7', name: 'Microsoft' },
      { id: 'rec-8', name: 'TCS' },
    ],
  },
  cta: {
    title: 'Ready to lead the future?',
    description:
      'Applications for the academic year 2026–27 are now open. Secure your place among the next generation of technical leaders.',
    buttonText: 'Apply Now',
    buttonLink: '/admission',
  },
}
