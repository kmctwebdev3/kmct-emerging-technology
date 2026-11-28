import type { GrievancePageData } from './types'

const heroImg = '/assets/grievance/grievance-hero-clean.jpg'
const gavelImg = '/assets/grievance/grievance-gavel.jpg'

export const grievanceDefaults: GrievancePageData = {
  visibility: {
    hero: true,
    overview: true,
    form: true,
  },
  hero: {
    title: 'Grievance',
    description:
      'Discover KMCT College of Engineering, where academic excellence, industry exposure, and innovative learning empower students to build successful careers and shape the future.',
    backgroundImage: heroImg,
    imageAlt: 'Grievance Redressal Cell - KMCT College of Engineering',
  },
  overview: {
    eyebrow: '— ABOUT THE CELL',
    title: 'A Transparent, Impartial & Fair Campus Environment',
    paragraphs: [
      'The Grievance Redressal Mechanism at KMCT College of Engineering is instituted to foster a responsive, accountable, and student-centric campus atmosphere. Guided by AICTE, UGC, and APJ Abdul Kalam Technological University statutory norms, our cells provide accessible, confidential, and prompt redressal of grievances relating to academic, administrative, and campus life issues.',
      'We maintain strict zero tolerance for any form of harassment, discrimination, or ragging. Every representation submitted through this portal is safeguarded by strict confidentiality, impartial enquiry committees, and a time-bound redressal framework.',
    ],
    image: gavelImg,
    imageAlt: 'Legal gavel and sound block representing grievance justice and fairness',
  },
  form: {
    cardTitle: 'We take every complaint seriously.',
    cardSubtitle: 'Fill in the form and it goes straight to the cell you choose.',
    contactEmail: 'sgc@kmctceet.org',
    steps: [
      {
        number: 1,
        title: 'Confidential',
        description: 'Only the cell handling it sees your details.',
      },
      {
        number: 2,
        title: 'Reaches the right people',
        description: 'Tick one or more grievance cells.',
      },
      {
        number: 3,
        title: 'Reference number',
        description: 'Use it to follow up on your complaint.',
      },
    ],
    departments: [
      'Computer Science & Engineering',
      'Electronics & Communication Engineering',
      'Mechanical Engineering',
      'Civil Engineering',
      'Artificial Intelligence & Data Science',
      'Basic Science & Humanities',
    ],
    courses: ['B.Tech', 'M.Tech', 'Diploma', 'MCA', 'PhD'],
    cells: [
      { id: 'student-grievance', label: 'Student Grievance Cell' },
      { id: 'women-icc', label: 'Internal Complaints Committee (ICC)' },
      { id: 'sc-st-cell', label: 'SC / ST Cell' },
      { id: 'anti-ragging', label: 'Anti-Ragging Committee' },
      { id: 'exam-grievance', label: 'Examination Grievance Cell' },
      { id: 'general-admin', label: 'General / Administration' },
    ],
    submitButtonText: 'Submit grievance',
  },
}
