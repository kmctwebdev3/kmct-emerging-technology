import type { ClubsAndAssociationsPageData } from './types'

export const DEFAULT_CLUBS = [
  {
    title: 'Arts Club',
    slug: 'arts-club',
    shortDescription:
      'Explore your creativity, express your talent and be a part of our vibrant arts and culture community.',
    cardImage: '/assets/clubs/arts-activity-2.jpg',
    coverImage: '/assets/clubs/arts-hero.jpg',
    category: 'cultural',
    overview: {
      eyebrow: '-ARTS CLUB-',
      tagline: 'A space to learn, grow and explore',
      description:
        'Our library is a well-stocked and peaceful space with a wide collection of books, journals and digital resources. It provides a comfortable environment for all students to read, research and enhance their knowledge.Our library is a well-stocked and peaceful space with a wide collection of books, journals and digital resources. It provides a comfortable environment for all students to read, research and enhance their knowledge.',
      featuredImage: '/assets/clubs/arts-overview-dancer.jpg',
    },
    activities: [
      {
        id: 'act-1',
        title: 'Oppana',
        subtitle: 'Vigyan & Prerna Yoga',
        image: '/assets/clubs/arts-activity-1.jpg',
      },
      {
        id: 'act-2',
        title: 'Oppana',
        subtitle: 'Vigyan & Prerna Yoga',
        image: '/assets/clubs/arts-activity-2.jpg',
      },
      {
        id: 'act-3',
        title: 'Oppana',
        subtitle: 'Vigyan & Prerna Yoga',
        image: '/assets/clubs/arts-activity-3.jpg',
      },
    ],
    facultyInCharge: {
      eyebrow: '-Faculty In-Charge-',
      heading: 'Guide , Mentor , Inspire.',
      message:
        'Our dedicated faculty mentors encourage students to excel in sports while fostering discipline, teamwork, leadership, and personal growth.Our dedicated faculty mentors encourage students to excel in sports while fostering discipline, teamwork, leadership, and personal growth.',
      name: 'Dr. Afeefa K. M.',
      designation: 'Faculty In Charge',
      email: 'placement@college.edu',
      photo: '/assets/clubs/dr-afeefa.jpg',
    },
    committeeDocument: {
      enabled: true,
      eyebrow: 'COLLEGE STRUCTURE',
      title: 'Commitee PDF',
      pdf: '#',
    },
  },
  {
    title: 'Sports Club',
    slug: 'sports-club',
    shortDescription:
      'Stay active, build teamwork and experience the thrill of competition on and off the field.',
    cardImage: '/assets/facilities/facility-hero.jpg',
    coverImage: '/assets/facilities/facility-hero.jpg',
    category: 'sports',
    overview: {
      eyebrow: '-SPORTS CLUB-',
      tagline: 'Strength, discipline and team spirit',
      description:
        'The Sports Club at KMCT provides world-class sporting infrastructure and coaching across football, cricket, basketball, volleyball, athletics, and indoor games to nurture champions.',
      featuredImage: '/assets/facilities/facility-hero.jpg',
    },
    activities: [
      {
        id: 'sports-1',
        title: 'Annual Sports Meet',
        subtitle: 'Inter-College Championship',
        image: '/assets/facilities/facility-hero.jpg',
      },
      {
        id: 'sports-2',
        title: 'Football Tournament',
        subtitle: 'State League',
        image: '/assets/department/cse-event-hackathon.jpg',
      },
      {
        id: 'sports-3',
        title: 'Athletics Meet',
        subtitle: 'Track & Field',
        image: '/assets/department/cse-event-clinai.jpg',
      },
    ],
    facultyInCharge: {
      eyebrow: '-Faculty In-Charge-',
      heading: 'Guide , Mentor , Inspire.',
      message:
        'Our dedicated faculty mentors encourage students to excel in sports while fostering discipline, teamwork, leadership, and personal growth.',
      name: 'Dr. Abeebak .M',
      designation: 'Faculty In Charge',
      email: 'sports@kmct.edu',
      photo: '/assets/department/cse-faculty-neethu.jpg',
    },
    committeeDocument: {
      enabled: true,
      eyebrow: 'COLLEGE STRUCTURE',
      title: 'Commitee PDF',
      pdf: '#',
    },
  },
  {
    title: 'Tech Club',
    slug: 'tech-club',
    shortDescription:
      'Turn your ideas into innovative solutions with coding, design and emerging technology projects.',
    cardImage: '/assets/department/cse-course-lab.jpg',
    coverImage: '/assets/department/cse-course-lab.jpg',
    category: 'technical',
    overview: {
      eyebrow: '-TECH CLUB-',
      tagline: 'Code, Innovate, Disrupt',
      description:
        'A student-led technical hub organizing hackathons, open-source workshops, AI/ML bootcamps, and robotics competitions to prepare future-ready engineers.',
      featuredImage: '/assets/department/cse-course-lab.jpg',
    },
    activities: [
      {
        id: 'tech-1',
        title: 'Hackathon 2026',
        subtitle: '36-hour Code Challenge',
        image: '/assets/department/cse-event-hackathon.jpg',
      },
      {
        id: 'tech-2',
        title: 'AI Robotics Workshop',
        subtitle: 'Hands-on Building',
        image: '/assets/department/cse-course-lab.jpg',
      },
      {
        id: 'tech-3',
        title: 'Web3 & Cloud Summit',
        subtitle: 'Tech Talks',
        image: '/assets/department/cse-event-clinai.jpg',
      },
    ],
    facultyInCharge: {
      eyebrow: '-Faculty In-Charge-',
      heading: 'Guide , Mentor , Inspire.',
      message:
        'Guiding young minds toward excellence in technical innovation, product development, and research.',
      name: 'Dr. Abeebak .M',
      designation: 'Faculty In Charge',
      email: 'techclub@kmct.edu',
      photo: '/assets/department/cse-faculty-neethu.jpg',
    },
    committeeDocument: {
      enabled: true,
      eyebrow: 'COLLEGE STRUCTURE',
      title: 'Commitee PDF',
      pdf: '#',
    },
  },
  {
    title: 'Student Council',
    slug: 'student-council',
    shortDescription:
      'Be heard, take action and make a difference in your campus community through leadership and service.',
    cardImage: '/assets/department/cse-event-hackathon.jpg',
    coverImage: '/assets/department/cse-event-hackathon.jpg',
    category: 'welfare',
    overview: {
      eyebrow: '-STUDENT COUNCIL-',
      tagline: 'Leadership, advocacy and student voice',
      description:
        'The KMCT Student Council represents student interests, organizes college festivals, leads campus community initiatives, and builds bridges between students and administration.',
      featuredImage: '/assets/department/cse-event-hackathon.jpg',
    },
    activities: [
      {
        id: 'sc-1',
        title: 'Campus Leadership Summit',
        subtitle: 'Student Welfare',
        image: '/assets/department/cse-event-hackathon.jpg',
      },
      {
        id: 'sc-2',
        title: 'Community Outreach',
        subtitle: 'Social Initiative',
        image: '/assets/department/cse-event-clinai.jpg',
      },
      {
        id: 'sc-3',
        title: 'Student Assembly',
        subtitle: 'Council Governance',
        image: '/assets/department/cse-event-grad.jpg',
      },
    ],
    facultyInCharge: {
      eyebrow: '-Faculty In-Charge-',
      heading: 'Guide , Mentor , Inspire.',
      message:
        'Empowering leaders of tomorrow through student governance and democratic participation.',
      name: 'Dr. Abeebak .M',
      designation: 'Faculty In Charge',
      email: 'studentcouncil@kmct.edu',
      photo: '/assets/department/cse-faculty-neethu.jpg',
    },
    committeeDocument: {
      enabled: true,
      eyebrow: 'COLLEGE STRUCTURE',
      title: 'Commitee PDF',
      pdf: '#',
    },
  },
  {
    title: 'Academic Forum',
    slug: 'academic-forum',
    shortDescription:
      'Engage in thought-provoking discussions, workshops and seminars with experts and peers.',
    cardImage: '/assets/facilities/facility-lab-1.jpg',
    coverImage: '/assets/facilities/facility-lab-1.jpg',
    category: 'academic',
    overview: {
      eyebrow: '-ACADEMIC FORUM-',
      tagline: 'Scholarly discussions and research seminars',
      description:
        'The Academic Forum bridges classroom learning and scholarly inquiry, hosting peer seminars, research presentations, and interdisciplinary colloquiums.',
      featuredImage: '/assets/facilities/facility-lab-1.jpg',
    },
    activities: [
      {
        id: 'af-1',
        title: 'Research Colloquium',
        subtitle: 'Paper Presentations',
        image: '/assets/facilities/facility-lab-1.jpg',
      },
      {
        id: 'af-2',
        title: 'Distinguished Lecture',
        subtitle: 'Global Speakers',
        image: '/assets/facilities/facility-lab-2.jpg',
      },
      {
        id: 'af-3',
        title: 'Science Forum',
        subtitle: 'Debates & Discussions',
        image: '/assets/department/cse-event-grad.jpg',
      },
    ],
    facultyInCharge: {
      eyebrow: '-Faculty In-Charge-',
      heading: 'Guide , Mentor , Inspire.',
      message:
        'Fostering a spirit of rigorous academic inquiry, scientific curiosity, and scholarly writing.',
      name: 'Dr. Abeebak .M',
      designation: 'Faculty In Charge',
      email: 'academicforum@kmct.edu',
      photo: '/assets/department/cse-faculty-neethu.jpg',
    },
    committeeDocument: {
      enabled: true,
      eyebrow: 'COLLEGE STRUCTURE',
      title: 'Commitee PDF',
      pdf: '#',
    },
  },
  {
    title: 'Workshop & Events',
    slug: 'workshop-and-events',
    shortDescription:
      'Participate in hands-on workshops, industry talks and exciting events that open new opportunities.',
    cardImage: '/assets/facilities/facility-lab-2.jpg',
    coverImage: '/assets/facilities/facility-lab-2.jpg',
    category: 'technical',
    overview: {
      eyebrow: '-WORKSHOP & EVENTS-',
      tagline: 'Practical skills and industry immersions',
      description:
        'Connecting students directly with industry experts through weekend intensives, masterclasses, certification bootcamps, and professional networking sessions.',
      featuredImage: '/assets/facilities/facility-lab-2.jpg',
    },
    activities: [
      {
        id: 'we-1',
        title: 'Industry Bootcamp',
        subtitle: 'Hands-on Learning',
        image: '/assets/facilities/facility-lab-2.jpg',
      },
      {
        id: 'we-2',
        title: 'IoT & Embedded Systems',
        subtitle: 'Practical Lab Session',
        image: '/assets/facilities/facility-lab-3.jpg',
      },
      {
        id: 'we-3',
        title: 'Career Acceleration',
        subtitle: 'Industry Interaction',
        image: '/assets/department/cse-event-grad.jpg',
      },
    ],
    facultyInCharge: {
      eyebrow: '-Faculty In-Charge-',
      heading: 'Guide , Mentor , Inspire.',
      message:
        'Mentoring students to translate conceptual knowledge into market-ready professional execution.',
      name: 'Dr. Abeebak .M',
      designation: 'Faculty In Charge',
      email: 'workshops@kmct.edu',
      photo: '/assets/department/cse-faculty-neethu.jpg',
    },
    committeeDocument: {
      enabled: true,
      eyebrow: 'COLLEGE STRUCTURE',
      title: 'Commitee PDF',
      pdf: '#',
    },
  },
]

export const clubsAndAssociationsDefaults: ClubsAndAssociationsPageData = {
  hero: {
    title: 'Clubs and Associations',
    description:
      'Discover KMCT College of Engineering, where academic excellence, industry exposure, and innovative learning empower students to build successful careers and shape the future.',
    backgroundImage: '/assets/about/about-hero.jpg',
    imageAlt: 'Clubs and Associations Hero Background',
  },
  intro: {
    eyebrow: '-CLUBS & ASSOCIATIONS-',
    headingPart1: 'More Than Degree , ',
    headingHighlight: 'Beyond Classroom',
    description:
      'As a student, education goes far beyond the curriculum. Our student-driven clubs, associations, and forums empower you to explore passions, organize national-level events, master technical skills, and build lifelong friendships.',
  },
  visibility: {
    hero: true,
    intro: true,
  },
}
