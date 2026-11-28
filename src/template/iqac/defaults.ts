import type { IqacPageData } from './types'

export const iqacDefaults: IqacPageData = {
  hero: {
    title: 'Internal Quality Assurance Cell (IQAC)',
    description:
      'Driving institutional excellence, quality benchmarks, and continuous academic enrichment at KMCT College of Engineering and Emerging Technology.',
    backgroundImage: '/assets/about/about-hero-fallback.png',
    imageAlt: 'KMCT College of Engineering IQAC Laboratory and Research Wing',
  },
  coordinator: {
    eyebrow: 'LEADERSHIP',
    title: 'IQAC Coordinator',
    name: 'Dr. Rajesh Kumar Nair',
    designation: 'Professor & Dean (Quality Assurance)',
    role: 'IQAC COORDINATOR',
    message:
      'The Internal Quality Assurance Cell (IQAC) of KMCT CEET is committed to fostering academic excellence, innovation, and continuous improvement. We work collaboratively with faculty, students, and administration to uphold the highest quality benchmarks. By institutionalizing regular academic audits, modern pedagogical practices, and stakeholder feedback systems, we ensure that our engineering education remains future-ready, ethical, and industry-aligned.',
    image: '/assets/faculty/faculty-placeholder.jpg',
    imageAlt: 'Dr. Rajesh Kumar Nair - IQAC Coordinator',
  },
  stats: [
    {
      id: 'stat-1',
      value: '02',
      label: 'NBA ACCREDITED PROGRAMMES',
    },
    {
      id: 'stat-2',
      value: '08',
      label: 'ACADEMIC DEPARTMENTS',
    },
    {
      id: 'stat-3',
      value: '84%',
      label: 'OUTCOME COMPLIANCE RATE',
    },
    {
      id: 'stat-4',
      value: '08',
      label: 'INSTITUTIONAL CELLS MONITORED',
    },
    {
      id: 'stat-5',
      value: '01',
      label: 'CENTRAL NAAC STEERING CELL',
    },
  ],
  about: {
    eyebrow: 'OVERVIEW',
    title: 'About the IQAC',
    paragraphs: [
      'The Internal Quality Assurance Cell (IQAC) of KMCT College of Engineering and Emerging Technology was established in accordance with the National Assessment and Accreditation Council (NAAC) guidelines. The cell serves as a catalytic agent to consciously, consistently, and catalytically improve the academic and administrative performance of the institution.',
      'Through structured monitoring, stakeholder feedback mechanisms, and academic audits, the IQAC facilitates quality consciousness and ensures that institutional resources are systematically mobilized for student-centric outcomes.',
    ],
    quote: {
      text: 'Quality is not an act, it is a habit. IQAC acts as a catalyst for institutional growth by fostering continuous self-evaluation and systemic quality enhancements.',
      author: 'Aristotle / NAAC Quality Principle',
      role: 'Institutional Quality Benchmark',
    },
  },
  composition: {
    eyebrow: 'GOVERNANCE',
    title: 'IQAC Composition & Governance',
    description:
      'In strict adherence to NAAC guidelines, the IQAC brings together institutional leaders, distinguished academicians, industry captains, and student representatives to guide quality policy.',
    members: [
      {
        id: 'member-1',
        role: 'Chairperson',
        name: 'Dr. S. E. V. Shanmuganathan',
        designation: 'Principal, KMCT CEET',
        department: 'Institutional Head',
      },
      {
        id: 'member-2',
        role: 'IQAC Coordinator',
        name: 'Dr. Rajesh Kumar Nair',
        designation: 'Professor, Dept. of Mechanical Engineering',
        department: 'IQAC Directorate',
      },
      {
        id: 'member-3',
        role: 'Senior Administrative Officer',
        name: 'Er. Sujith Varma',
        designation: 'Administrative Officer & Registrar',
        department: 'Administration',
      },
      {
        id: 'member-4',
        role: 'Teacher Representative (UG)',
        name: 'Prof. Preetha V.',
        designation: 'Associate Professor & HoD',
        department: 'Computer Science & Engineering',
      },
      {
        id: 'member-5',
        role: 'Teacher Representative (PG/R&D)',
        name: 'Dr. Fathima Saleem',
        designation: 'Professor & Dean (Research)',
        department: 'Electronics & Communication',
      },
      {
        id: 'member-6',
        role: 'Management Representative',
        name: 'Dr. K. M. Mehboob',
        designation: 'Executive Trustee',
        department: 'KMCT Group of Institutions',
      },
      {
        id: 'member-7',
        role: 'Nominee from Local Society',
        name: 'Adv. M. K. Narayanan',
        designation: 'Prominent Legal Counsel & Social Worker',
        department: 'Civil Society',
      },
      {
        id: 'member-8',
        role: 'Nominee from Employers / Industry',
        name: 'Er. Mohammed Haris',
        designation: 'Director, Calicut Innovation Hub',
        department: 'Industry Partner',
      },
      {
        id: 'member-9',
        role: 'Student Representative',
        name: 'Adithya K. S.',
        designation: 'General Secretary, Student Council',
        department: 'Student Body',
      },
      {
        id: 'member-10',
        role: 'Alumni Representative',
        name: 'Er. Neha Parveen',
        designation: 'Senior Technical Lead, UST Global',
        department: 'Alumni Network',
      },
    ],
  },
  auditFramework: {
    eyebrow: 'QUALITY ASSURANCE',
    title: 'Audit Framework & Cycles',
    description:
      'A multi-tiered audit mechanism designed to ensure continuous academic monitoring, procedural compliance, and environmental stewardship across all departments.',
    cards: [
      {
        id: 'audit-1',
        title: 'Internal Academic Audit',
        subtitle: 'Semester-End Evaluation',
        frequency: 'Bi-Annual (End of Every Semester)',
        description:
          'Structured verification of teaching-learning processes, syllabus completion, and assessment uniformity.',
        points: [
          'Course file scrutiny, CO-PO attainment verification, and syllabus completion review',
          'Internal assessment evaluation standards and student feedback tracking',
          'Laboratory readiness, logbooks, and experimental outcome mapping',
        ],
        hasHeaderBar: true,
      },
      {
        id: 'audit-2',
        title: 'External Academic Audit',
        subtitle: 'Independent Peer Review',
        frequency: 'Annual Review',
        description:
          'Comprehensive evaluation by external senior academic experts from premier institutions and universities.',
        points: [
          'Evaluation by senior academic experts from premier universities and NITs',
          'Review of question papers, evaluation metrics, and research publications',
          'Strategic gap analysis and corrective action recommendations',
        ],
        hasHeaderBar: true,
      },
      {
        id: 'audit-3',
        title: 'Administrative Audit',
        subtitle: 'Operations & Process Oversight',
        frequency: 'Annual Verification',
        description:
          'Assessment of administrative units, office automation, statutory registers, and service delivery efficiency.',
        points: [
          'Verification of office automation, administrative records, and compliance files',
          'Service delivery timelines, grievance redressal, and stakeholder documentation',
          'Standard Operating Procedures (SOP) compliance across all administrative units',
        ],
        hasHeaderBar: true,
      },
      {
        id: 'audit-4',
        title: 'Energy & Green Audit',
        subtitle: 'Ecological & Campus Sustainability',
        frequency: 'Annual Environmental Audit',
        description:
          'Monitoring ecological indicators, energy conservation, carbon footprint, and resource management.',
        points: [
          'Campus carbon footprint measurement and solar power optimization analysis',
          'Solid, liquid, and e-waste management protocol certification',
          'Water conservation, rainwater harvesting, and biodiversity index monitoring',
        ],
        hasHeaderBar: true,
      },
    ],
  },
  coreFramework: {
    eyebrow: 'CONTINUOUS IMPROVEMENT',
    title: 'IQAC Core Framework',
    description:
      'Our operational framework adheres to the Plan-Do-Check-Act (PDCA) methodology, ensuring all educational and infrastructural initiatives achieve measurable outcomes.',
    items: [
      {
        id: 'item-1',
        number: '01',
        title: 'Continuous Quality Improvement (CQI) Process',
        objective:
          'Systematic pedagogical enhancements, benchmark curriculum gap analysis, and faculty competence development through verifiable metrics.',
        scope:
          'Academic departments, curriculum enrichment committees, and student learning centres.',
        reviewFrequency: 'Quarterly review meetings with documented action-taken reports.',
        linkText: 'View CQI Guidelines',
        linkHref: '/downloads',
      },
      {
        id: 'item-2',
        number: '02',
        title: 'Academic Monitoring & Stakeholder Feedback System',
        objective:
          'Comprehensive 360-degree feedback loops engaging students, parents, alumni, and recruiting partners to refine academic delivery.',
        scope: 'All undergraduate and postgraduate programmes under KMCT CEET.',
        reviewFrequency: 'Conducted mid-semester and end-semester across all courses.',
        linkText: 'View Feedback Policy',
        linkHref: '/downloads',
      },
    ],
  },
  initiatives: {
    eyebrow: 'INITIATIVES',
    title: 'Faculty Engagement & Quality Initiatives',
    description:
      'Comprehensive developmental programs spearheaded by the IQAC to empower educators, catalyze research, and elevate student learning.',
    initiatives: [
      {
        id: 'init-1',
        title: 'Research & Publications Support',
        description:
          'Seed funding, conference travel grants, and incentives for high-impact Scopus/SCI indexed journal publications.',
        icon: 'FiBookOpen',
      },
      {
        id: 'init-2',
        title: 'Faculty Development Programs',
        description:
          'Regular national and international FDPs on emerging technologies, AI pedagogy, and advanced research methodologies.',
        icon: 'FiAward',
      },
      {
        id: 'init-3',
        title: 'Outcome-Based Education (OBE)',
        description:
          'Rigorous workshops on Bloom taxonomy-aligned question paper setting, rubrics formulation, and direct/indirect attainment measurement.',
        icon: 'FiTarget',
      },
      {
        id: 'init-4',
        title: 'Student Mentoring System',
        description:
          'Structured 1:20 mentor-mentee ratio providing academic counseling, psychological well-being, and career guidance.',
        icon: 'FiUsers',
      },
      {
        id: 'init-5',
        title: 'Green Campus Initiatives',
        description:
          'Promoting solar energy adoption, zero-single-use-plastic campus, paperless governance, and organic waste composting.',
        icon: 'FiGlobe',
      },
      {
        id: 'init-6',
        title: 'Stakeholder Feedback Loops',
        description:
          'Automated digital feedback mechanisms covering curriculum relevance, course delivery, infrastructure, and campus facilities.',
        icon: 'FiBarChart2',
      },
      {
        id: 'init-7',
        title: 'Industry-Academia MoUs',
        description:
          'Fostering industrial collaborations, corporate internships, live projects, and joint consultancy assignments.',
        icon: 'FiBriefcase',
      },
      {
        id: 'init-8',
        title: 'Annual Quality Reports (AQAR)',
        description:
          'Timely preparation and submission of comprehensive AQAR reports in compliance with NAAC quality mandates.',
        icon: 'FiFileText',
      },
    ],
  },
  cta: {
    eyebrow: 'QUALITY ASSURANCE CELL',
    title: 'Internal Quality Assurance Cell (IQAC)',
    description:
      'Ensuring excellence in engineering education through continuous quality enhancement and systemic institutional development.',
    contactEmail: 'iqac@kmctceet.org',
    contactPhone: '+91 495 2288500',
    button: {
      label: 'Download IQAC Report / AQAR',
      href: '/downloads',
    },
    secondaryButton: {
      label: 'Contact IQAC Cell',
      href: 'mailto:iqac@kmctceet.org',
    },
  },
  visibility: {
    hero: true,
    coordinator: true,
    stats: true,
    about: true,
    composition: true,
    auditFramework: true,
    coreFramework: true,
    initiatives: true,
    cta: true,
  },
}

