import type { DepartmentPageData } from './types'

const heroImg = '/assets/department/cse-hero-team.jpg'
const overviewImg = '/assets/department/cse-overview-lab.jpg'
const hodImg = '/assets/department/cse-hod-anjali.jpg'
const courseMtechImg = '/assets/department/cse-course-mtech.jpg'
const courseBtechImg = '/assets/department/cse-course-btech.jpg'
const courseDiplomaImg = '/assets/department/cse-course-diploma.jpg'
const courseLabImg = '/assets/department/cse-course-lab.jpg'
const facultyAnjali = '/assets/department/cse-faculty-anjali.jpg'
const facultyArun = '/assets/department/cse-faculty-arun.jpg'
const facultyNeethu = '/assets/department/cse-faculty-neethu.jpg'
const facultyAslam = '/assets/department/cse-faculty-aslam.jpg'
const facultyDeepa = '/assets/department/cse-faculty-deepa.jpg'
const facultyPriya = '/assets/department/cse-faculty-priya.jpg'
const facultyRahul = '/assets/department/cse-faculty-rahul.jpg'
const facultyVijay = '/assets/department/cse-faculty-vijay.jpg'
const faculty1 = '/assets/department/cse-faculty-1.jpg'
const faculty2 = '/assets/department/cse-faculty-2.jpg'
const faculty3 = '/assets/department/cse-faculty-3.jpg'
const faculty4 = '/assets/department/cse-faculty-4.jpg'
const eventHackathon = '/assets/department/cse-event-hackathon.jpg'
const eventGrad = '/assets/department/cse-event-grad.jpg'
const eventClinai = '/assets/department/cse-event-clinai.jpg'
const eventTechfest = '/assets/department/cse-course-lab.jpg'
const eventRobotics = '/assets/department/cse-overview-lab.jpg'
const eventCloud = '/assets/department/cse-hero-team.jpg'

export const departmentDefaults: DepartmentPageData = {
  visibility: {
    hero: true,
    overview: true,
    hod: true,
    courses: true,
    faculty: true,
    events: true,
  },
  hero: {
    title: 'Computer Science & Engineering',
    description:
      'Discover KMCT College of Engineering, where academic excellence, industry exposure, and innovative learning empower students to build successful careers and shape the future.',
    backgroundImage: heroImg,
    imageAlt: 'Computer Science & Engineering Department - KMCT',
    cta: {
      label: 'Start your journey',
      href: '#overview',
    },
  },
  overview: {
    eyebrow: '— ABOUT THE DEPARTMENT',
    title: 'An education built for a changing world.',
    description:
      'The Department of Computer Science and Engineering at KMCT College of Engineering prepares students to solve meaningful problems with technology. Our curriculum builds strong foundations in computing while encouraging experimentation across emerging fields.\n\nSupported by experienced faculty, advanced laboratories, and industry exposure, students grow into capable professionals with the technical depth, curiosity, and integrity to lead.',
    paragraphs: [
      'The Department of Computer Science and Engineering at KMCT College of Engineering prepares students to solve meaningful problems with technology. Our curriculum builds strong foundations in computing while encouraging experimentation across emerging fields.',
      'Supported by experienced faculty, advanced laboratories, and industry exposure, students grow into capable professionals with the technical depth, curiosity, and integrity to lead.',
    ],
    image: overviewImg,
    imageAlt: 'Students working in KMCT Computer Science Lab',
    imageBadge: 'Learning through collaboration',
    cta: {
      label: 'Explore programmes',
      href: '#courses',
    },
    button: {
      label: 'Explore programmes',
      href: '#courses',
    },
  },
  hod: {
    eyebrow: '— FROM THE HEAD OF DEPARTMENT',
    quote:
      'Our aim is not simply to teach technology, but to nurture the confidence, judgment, and imagination students need to create what comes next.',
    messages: [
      'The department brings together committed educators and ambitious learners in an environment where questions are welcomed and ideas become working solutions. We invite every student to learn deeply, collaborate generously, and build responsibly. The department brings together committed educators and ambitious learners in an environment where questions are welcomed and ideas become working solutions. We invite every student to learn deeply, collaborate generously, and build responsibly.',
    ],
    name: 'Dr. Anjali Krishnan',
    role: 'Professor & Head, Department of CSE',
    image: hodImg,
    imageAlt: 'Dr. Anjali Krishnan - Professor & Head, Department of CSE',
  },
  courses: {
    eyebrow: '— ACADEMIC PROGRAMMES',
    title: 'Courses offered.',
    subtitle:
      'Choose a pathway designed to turn strong fundamentals into confident, industry-ready expertise.',
    courses: [
      {
        id: 'mtech-cse',
        badge: 'POSTGRADUATE',
        title: 'M.Tech in Computer Science',
        duration: '2 years',
        seats: '18 seats',
        image: courseMtechImg,
        href: '/courses/mtech-cse',
      },
      {
        id: 'btech-cse',
        badge: 'UNDERGRADUATE',
        title: 'B.Tech in Computer Science',
        duration: '4 years',
        seats: '120 seats',
        image: courseBtechImg,
        href: '/courses/btech-cse',
      },
      {
        id: 'diploma-cse',
        badge: 'DIPLOMA',
        title: 'Diploma in Computer Engineering',
        duration: '3 years',
        seats: '60 seats',
        image: courseDiplomaImg,
        href: '/courses/diploma-cse',
      },
    ],
  },
  faculty: {
    eyebrow: '— OUR FACULTY',
    title: 'Learn from experienced minds.',
    subtitle: 'A dedicated academic community bringing together teaching, research, and industry perspective.',
    members: [
      // Slide 1 (8 members: 2 rows of 4)
      {
        id: 'faculty-anjali',
        name: 'Dr. Anjali Krishnan',
        role: 'Professor & Head',
        image: facultyAnjali,
        imageAlt: 'Dr. Anjali Krishnan - Professor & Head',
      },
      {
        id: 'faculty-arun',
        name: 'Dr. Arun Kumar P.',
        role: 'Professor',
        image: facultyArun,
        imageAlt: 'Dr. Arun Kumar P. - Professor',
      },
      {
        id: 'faculty-neethu',
        name: 'Prof. Neethu K. S.',
        role: 'Associate Professor',
        image: facultyNeethu,
        imageAlt: 'Prof. Neethu K. S. - Associate Professor',
      },
      {
        id: 'faculty-aslam',
        name: 'Prof. Mohammed Aslam',
        role: 'Associate Professor',
        image: facultyAslam,
        imageAlt: 'Prof. Mohammed Aslam - Associate Professor',
      },
      {
        id: 'faculty-deepa',
        name: 'Dr. Deepa V.',
        role: 'Associate Professor',
        image: facultyDeepa,
        imageAlt: 'Dr. Deepa V. - Associate Professor',
      },
      {
        id: 'faculty-priya',
        name: 'Prof. Priya K. Nair',
        role: 'Assistant Professor',
        image: facultyPriya,
        imageAlt: 'Prof. Priya K. Nair - Assistant Professor',
      },
      {
        id: 'faculty-rahul',
        name: 'Prof. Rahul M.',
        role: 'Assistant Professor',
        image: facultyRahul,
        imageAlt: 'Prof. Rahul M. - Assistant Professor',
      },
      {
        id: 'faculty-vijay',
        name: 'Dr. Rajesh Sharma',
        role: 'Associate Professor',
        image: facultyVijay,
        imageAlt: 'Dr. Rajesh Sharma - Associate Professor',
      },

      // Slide 2 (8 members: 2 rows of 4)
      {
        id: 'faculty-kavitha',
        name: 'Prof. Kavitha Raj',
        role: 'Assistant Professor',
        image: faculty1,
        imageAlt: 'Prof. Kavitha Raj - Assistant Professor',
      },
      {
        id: 'faculty-suresh',
        name: 'Prof. Suresh Babu',
        role: 'Assistant Professor',
        image: faculty2,
        imageAlt: 'Prof. Suresh Babu - Assistant Professor',
      },
      {
        id: 'faculty-reshma',
        name: 'Dr. Reshma Thomas',
        role: 'Associate Professor',
        image: faculty3,
        imageAlt: 'Dr. Reshma Thomas - Associate Professor',
      },
      {
        id: 'faculty-vishnu',
        name: 'Prof. Vishnu Prasad',
        role: 'Assistant Professor',
        image: faculty4,
        imageAlt: 'Prof. Vishnu Prasad - Assistant Professor',
      },
      {
        id: 'faculty-geetha',
        name: 'Dr. Geetha Varghese',
        role: 'Professor',
        image: facultyAnjali,
        imageAlt: 'Dr. Geetha Varghese - Professor',
      },
      {
        id: 'faculty-jishnu',
        name: 'Prof. Jishnu Narayanan',
        role: 'Assistant Professor',
        image: facultyArun,
        imageAlt: 'Prof. Jishnu Narayanan - Assistant Professor',
      },
      {
        id: 'faculty-fathima',
        name: 'Prof. Fathima Zahra',
        role: 'Assistant Professor',
        image: facultyNeethu,
        imageAlt: 'Prof. Fathima Zahra - Assistant Professor',
      },
      {
        id: 'faculty-akhil',
        name: 'Dr. Akhil Chandran',
        role: 'Assistant Professor',
        image: facultyAslam,
        imageAlt: 'Dr. Akhil Chandran - Assistant Professor',
      },

      // Slide 3 (8 members: 2 rows of 4)
      {
        id: 'faculty-sneha',
        name: 'Prof. Sneha Menon',
        role: 'Assistant Professor',
        image: facultyDeepa,
        imageAlt: 'Prof. Sneha Menon - Assistant Professor',
      },
      {
        id: 'faculty-harikrishnan',
        name: 'Prof. Harikrishnan S.',
        role: 'Assistant Professor',
        image: facultyPriya,
        imageAlt: 'Prof. Harikrishnan S. - Assistant Professor',
      },
      {
        id: 'faculty-manju',
        name: 'Dr. Manju S.',
        role: 'Associate Professor',
        image: facultyRahul,
        imageAlt: 'Dr. Manju S. - Associate Professor',
      },
      {
        id: 'faculty-shiju',
        name: 'Prof. Shiju Paul',
        role: 'Assistant Professor',
        image: facultyVijay,
        imageAlt: 'Prof. Shiju Paul - Assistant Professor',
      },
      {
        id: 'faculty-ananya',
        name: 'Prof. Ananya Das',
        role: 'Assistant Professor',
        image: faculty1,
        imageAlt: 'Prof. Ananya Das - Assistant Professor',
      },
      {
        id: 'faculty-bibin',
        name: 'Prof. Bibin Mathew',
        role: 'Assistant Professor',
        image: faculty2,
        imageAlt: 'Prof. Bibin Mathew - Assistant Professor',
      },
      {
        id: 'faculty-rakesh',
        name: 'Dr. Rakesh K.',
        role: 'Associate Professor',
        image: faculty3,
        imageAlt: 'Dr. Rakesh K. - Associate Professor',
      },
      {
        id: 'faculty-divya',
        name: 'Prof. Divya Mohan',
        role: 'Assistant Professor',
        image: faculty4,
        imageAlt: 'Prof. Divya Mohan - Assistant Professor',
      },
    ],
  },
  events: {
    eyebrow: '— News & Events',
    title: "What’s happening",
    viewAllLink: {
      label: 'View All',
      href: '/news-and-events',
    },
    events: [
      {
        id: 'event-1',
        badge: 'CAMPUS LIFE',
        date: 'MAY 15, 2026',
        title: 'MEMORA 2026 — A timeless union',
        excerpt:
          'The Department of CSE came together to celebrate friendships, milestones, and a chapter worth remembering.',
        image: eventGrad,
        href: '/events/memora-2026',
      },
      {
        id: 'event-2',
        badge: 'ACHIEVEMENT',
        date: 'APRIL 13, 2026',
        title: 'ClinAI 2026 celebrates student innovation',
        excerpt:
          'A continuing medical education programme exploring clinical intelligence through responsible artificial intelligence.',
        image: eventClinai,
        href: '/events/clinai-2026',
      },
      {
        id: 'event-3',
        badge: 'INNOVATION',
        date: 'MARCH 02, 2026',
        title: 'PROJECTX turns bold ideas into prototypes',
        excerpt:
          'Our annual ideathon brought makers, mentors, and technologists together for two days of ambitious problem-solving.',
        image: eventHackathon,
        href: '/events/projectx-ideathon',
      },
      {
        id: 'event-4',
        badge: 'HACKATHON',
        date: 'OCTOBER 14, 2026',
        title: 'TECHFEST 2026 — 48-Hour National Hackathon',
        excerpt:
          'Annual intercollegiate hackathon showcasing groundbreaking software, smart city solutions, and robotics architectures.',
        image: eventTechfest,
        href: '/events/techfest-2026',
      },
      {
        id: 'event-5',
        badge: 'WORKSHOP',
        date: 'OCTOBER 28, 2026',
        title: 'AI & Robotics Hands-on Lab and Drone Telemetry',
        excerpt:
          'Immersive hands-on workshop featuring ROS development, computer vision integration, edge computing, and real-time telemetry.',
        image: eventRobotics,
        href: '/events/robotics-hands-on-lab',
      },
      {
        id: 'event-6',
        badge: 'CONFERENCE',
        date: 'NOVEMBER 05, 2026',
        title: 'National Cloud Computing & Distributed Systems Summit',
        excerpt:
          'Keynote addresses from leading industry architects exploring hyperscale computing, serverless paradigms, and microservices.',
        image: eventCloud,
        href: '/events/cloud-computing-summit',
      },
    ],
  },
}
