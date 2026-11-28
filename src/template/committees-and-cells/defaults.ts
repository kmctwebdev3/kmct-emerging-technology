import type { CommitteesAndCellsPageData } from './types'

const committeesHeroFallback = '/assets/committees/committees-hero.jpg'

export const committeesAndCellsDefaults: CommitteesAndCellsPageData = {
  visibility: {
    hero: true,
    committeesList: true,
  },
  hero: {
    title: 'Committees & Cells',
    description:
      'Explore the statutory committees, internal cells, and advisory bodies of KMCT College of Engineering, dedicated to maintaining academic governance, student welfare, institutional excellence, and holistic campus development.',
    backgroundImage: committeesHeroFallback,
    imageAlt: 'Committees and Cells - KMCT College of Engineering',
  },
  committeesList: {
    eyebrow: 'CAMPUS BODIES',
    title: 'Committees & Cells Directory',
    description:
      'Statutory committees and dedicated cells constituted in accordance with AICTE, UGC, and university regulations.',
    categories: [
      { id: 'all', label: 'All Bodies' },
      { id: 'statutory', label: 'Statutory' },
      { id: 'academic', label: 'Academic & Quality' },
      { id: 'welfare', label: 'Student Welfare' },
      { id: 'research', label: 'Research & Innovation' },
    ],
    items: [
      {
        id: 'anti-ragging-committee-1',
        title: 'Anti Ragging Committee',
        category: 'statutory',
        coordinatorLabel: 'COORDINATOR',
        coordinatorName: 'Dr. Shamla N K',
        coordinatorDesignation: 'Dean – KSB School of Business',
        modalEyebrow: '• GOVERNANCE & LEADERSHIP',
        modalTitle: 'Key Committee Members',
        modalDescription:
          'Structured two-column overview representing faculty leadership and academic committee appointments.',
        members: [
          {
            id: 'm-1',
            name: 'Dr. Rajesh Kumar Nair',
            designation: 'Professor & Faculty Coordinator',
          },
          {
            id: 'm-2',
            name: 'Dr. Aysha Nazreen',
            designation: 'Associate Professor',
          },
          {
            id: 'm-3',
            name: 'Dr. Sujith Varma',
            designation: 'Member Secretary & Assistant Professor',
          },
        ],
      },
      {
        id: 'internal-complaints-committee-1',
        title: 'Internal Complaints Committee (ICC)',
        category: 'statutory',
        coordinatorLabel: 'COORDINATOR',
        coordinatorName: 'Dr. Fathima Saleem',
        coordinatorDesignation: 'Associate Professor',
        modalEyebrow: '• GOVERNANCE & LEADERSHIP',
        modalTitle: 'Key Committee Members',
        modalDescription:
          'Constituted to address workplace and campus harassment, promoting equality and safety across departments.',
        members: [
          {
            id: 'm-4',
            name: 'Dr. Fathima Saleem',
            designation: 'Presiding Officer & Associate Professor',
          },
          {
            id: 'm-5',
            name: 'Prof. Meera Krishnan',
            designation: 'Faculty Member & Assistant Professor',
          },
          {
            id: 'm-6',
            name: 'Adv. K. P. Radhakrishnan',
            designation: 'External Legal Advisor & Member',
          },
        ],
      },
      {
        id: 'anti-ragging-squad',
        title: 'Anti Ragging Squad',
        category: 'statutory',
        coordinatorLabel: 'COORDINATOR',
        coordinatorName: 'Dr. Shamla N K',
        coordinatorDesignation: 'Dean – KSB School of Business',
        modalEyebrow: '• GOVERNANCE & LEADERSHIP',
        modalTitle: 'Key Committee Members',
        modalDescription:
          'Conducts surprise inspections and vigilance patrols across hostels, canteens, and academic zones.',
        members: [
          {
            id: 'm-7',
            name: 'Dr. Shamla N K',
            designation: 'Squad In-Charge & Dean',
          },
          {
            id: 'm-8',
            name: 'Prof. Arun Kumar',
            designation: 'Hostel Warden & Assistant Professor',
          },
          {
            id: 'm-9',
            name: 'Dr. Sujith Varma',
            designation: 'Faculty Member',
          },
        ],
      },
      {
        id: 'sc-st-committee',
        title: 'SC / ST Cell & Welfare Committee',
        category: 'statutory',
        coordinatorLabel: 'COORDINATOR',
        coordinatorName: 'Prof. Manoj K',
        coordinatorDesignation: 'Assistant Professor & Liaison Officer',
        modalEyebrow: '• STATUTORY CELL',
        modalTitle: 'SC / ST Cell Members',
        modalDescription:
          'Ensures equitable opportunities, welfare scholarships, and redressal of discrimination representations.',
        members: [
          {
            id: 'm-10',
            name: 'Prof. Manoj K',
            designation: 'Liaison Officer & Coordinator',
          },
          {
            id: 'm-11',
            name: 'Dr. V. Murugan',
            designation: 'Member Secretary & Assistant Professor',
          },
          {
            id: 'm-12',
            name: 'Smt. Latha K',
            designation: 'Administrative Staff Member',
          },
        ],
      },
      {
        id: 'internal-quality-assurance-cell',
        title: 'Internal Quality Assurance Cell (IQAC)',
        category: 'academic',
        coordinatorLabel: 'COORDINATOR',
        coordinatorName: 'Dr. Rajesh Kumar Nair',
        coordinatorDesignation: 'Professor & IQAC Director',
        modalEyebrow: '• QUALITY BENCHMARKING',
        modalTitle: 'IQAC Core Council',
        modalDescription:
          'Continuous enhancement of teaching-learning processes, institutional benchmarks, and academic accreditations.',
        members: [
          {
            id: 'm-13',
            name: 'Dr. Rajesh Kumar Nair',
            designation: 'Director / IQAC Coordinator',
          },
          {
            id: 'm-14',
            name: 'Dr. Fathima Saleem',
            designation: 'Senior Faculty Member',
          },
          {
            id: 'm-15',
            name: 'Er. Mohammed Haris',
            designation: 'Industry Representative & Alumni',
          },
        ],
      },
      {
        id: 'academic-council',
        title: 'Academic Advisory Committee',
        category: 'academic',
        coordinatorLabel: 'COORDINATOR',
        coordinatorName: 'Dr. Aysha Nazreen',
        coordinatorDesignation: 'Associate Professor & Academic Dean',
        modalEyebrow: '• ACADEMIC GOVERNANCE',
        modalTitle: 'Academic Committee Members',
        modalDescription:
          'Curriculum monitoring, internal academic audits, student mentoring oversight, and outcome assessment.',
        members: [
          {
            id: 'm-16',
            name: 'Dr. Aysha Nazreen',
            designation: 'Dean (Academics) & Chairperson',
          },
          {
            id: 'm-17',
            name: 'Prof. Preetha V',
            designation: 'HOD Representative',
          },
          {
            id: 'm-18',
            name: 'Dr. Sujith Varma',
            designation: 'Member Secretary',
          },
        ],
      },
      {
        id: 'library-committee',
        title: 'Library & Learning Resource Committee',
        category: 'academic',
        coordinatorLabel: 'COORDINATOR',
        coordinatorName: 'Prof. Haridas C',
        coordinatorDesignation: 'Chief Librarian',
        modalEyebrow: '• RESOURCE GOVERNANCE',
        modalTitle: 'Library Committee Members',
        modalDescription:
          'Formulates library acquisition policies, digital journal subscriptions, and resource utilization strategies.',
        members: [
          {
            id: 'm-19',
            name: 'Prof. Haridas C',
            designation: 'Convener & Chief Librarian',
          },
          {
            id: 'm-20',
            name: 'Dr. Shamla N K',
            designation: 'Faculty Representative',
          },
          {
            id: 'm-21',
            name: 'Sri. Vipin Kumar',
            designation: 'Technical Assistant',
          },
        ],
      },
      {
        id: 'training-and-placement-cell',
        title: 'Training & Placement Cell',
        category: 'welfare',
        coordinatorLabel: 'COORDINATOR',
        coordinatorName: 'Prof. Anand R',
        coordinatorDesignation: 'Head – Corporate Relations & Placements',
        modalEyebrow: '• CAREER READINESS',
        modalTitle: 'Placement Advisory Board',
        modalDescription:
          'Conducts corporate recruiting drives, technical workshops, mock interviews, and career counseling sessions.',
        members: [
          {
            id: 'm-22',
            name: 'Prof. Anand R',
            designation: 'Placement Officer',
          },
          {
            id: 'm-23',
            name: 'Prof. Deepa S',
            designation: 'Department Placement Coordinator',
          },
          {
            id: 'm-24',
            name: 'Mr. Rahul Krishnan',
            designation: 'Student Placement Secretary',
          },
        ],
      },
      {
        id: 'cultural-and-arts-committee',
        title: 'Cultural & Arts Committee',
        category: 'welfare',
        coordinatorLabel: 'COORDINATOR',
        coordinatorName: 'Prof. Sneha Menon',
        coordinatorDesignation: 'Assistant Professor & Cultural Officer',
        modalEyebrow: '• CAMPUS LIFE',
        modalTitle: 'Cultural Committee Members',
        modalDescription:
          'Orchestrates inter-college cultural festivals, fine arts competitions, and musical celebrations.',
        members: [
          {
            id: 'm-25',
            name: 'Prof. Sneha Menon',
            designation: 'Staff Advisor & Cultural Head',
          },
          {
            id: 'm-26',
            name: 'Prof. Manoj K',
            designation: 'Faculty Member',
          },
          {
            id: 'm-27',
            name: 'Ms. Gouri Mohan',
            designation: 'Student Cultural Convener',
          },
        ],
      },
      {
        id: 'institution-innovation-council',
        title: "Institution's Innovation Council (IIC)",
        category: 'research',
        coordinatorLabel: 'COORDINATOR',
        coordinatorName: 'Dr. Rajesh Kumar Nair',
        coordinatorDesignation: 'IIC President & Professor',
        modalEyebrow: '• MOE INNOVATION CELL',
        modalTitle: 'IIC Executive Council',
        modalDescription:
          'Promotes ideation hackathons, technology commercialization, and incubation under MoE directives.',
        members: [
          {
            id: 'm-28',
            name: 'Dr. Rajesh Kumar Nair',
            designation: 'President – IIC',
          },
          {
            id: 'm-29',
            name: 'Dr. Fathima Saleem',
            designation: 'Convener & Startup Coordinator',
          },
          {
            id: 'm-30',
            name: 'Er. Mohammed Haris',
            designation: 'Incubation Manager',
          },
        ],
      },
      {
        id: 'research-and-development-cell',
        title: 'Research & Development (R&D) Cell',
        category: 'research',
        coordinatorLabel: 'COORDINATOR',
        coordinatorName: 'Dr. Sujith Varma',
        coordinatorDesignation: 'Director (R&D) & Associate Professor',
        modalEyebrow: '• RESEARCH & PATENTS',
        modalTitle: 'R&D Advisory Committee',
        modalDescription:
          'Facilitates sponsored research grants, peer-reviewed journal publications, and intellectual property filings.',
        members: [
          {
            id: 'm-31',
            name: 'Dr. Sujith Varma',
            designation: 'Dean (Research) & Director',
          },
          {
            id: 'm-32',
            name: 'Dr. Aysha Nazreen',
            designation: 'IPR Coordinator',
          },
          {
            id: 'm-33',
            name: 'Dr. Rajesh Kumar Nair',
            designation: 'Senior Scientist & Consultant',
          },
        ],
      },
      {
        id: 'grievance-redressal-committee',
        title: 'Grievance Redressal Committee',
        category: 'statutory',
        coordinatorLabel: 'COORDINATOR',
        coordinatorName: 'Dr. Fathima Saleem',
        coordinatorDesignation: 'Associate Professor',
        modalEyebrow: '• GOVERNANCE & LEADERSHIP',
        modalTitle: 'Key Committee Members',
        modalDescription:
          'Ensures transparent, prompt, and impartial resolution of representations submitted by students and staff.',
        members: [
          {
            id: 'm-34',
            name: 'Dr. Shamla N K',
            designation: 'Committee Convener',
          },
          {
            id: 'm-35',
            name: 'Dr. Fathima Saleem',
            designation: 'Associate Professor & Member',
          },
          {
            id: 'm-36',
            name: 'Dr. Aysha Nazreen',
            designation: 'Member Secretary',
          },
        ],
      },
    ],
  },
}
