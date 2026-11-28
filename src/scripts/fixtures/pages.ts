import type { RouteNamespaceValue } from '../../lib/routes/namespaces'
import type { TemplateKey } from '../../template/registry'

export interface PageFixture {
  title: string
  slug: string
  urlNamespace?: RouteNamespaceValue
  template: TemplateKey
}

/**
 * Authoritative Canonical Seed Fixtures for KMCT College of Engineering.
 * Reflects the exact 37 canonical pages and URL namespaces.
 * Used exclusively by `src/scripts/seed.ts` (npm run seed) to initialize fresh databases.
 */
export const pageFixtures: readonly PageFixture[] = [
  // --- Core & Institutional ---
  {
    title: 'About Us - KMCT College of Engineering',
    slug: 'about',
    template: 'about',
  },
  {
    title: 'Contact Us - KMCT College of Engineering',
    slug: 'contact',
    template: 'contact',
  },
  {
    title: 'Blogs & Articles - KMCT College of Engineering',
    slug: 'blog',
    template: 'blog',
  },
  {
    title: 'News & Events - KMCT College of Engineering',
    slug: 'news-and-events',
    template: 'news-and-events',
  },
  {
    title: 'Campus Gallery - KMCT College of Engineering',
    slug: 'gallery',
    template: 'gallery',
  },
  {
    title: 'Download Documents - KMCT',
    slug: 'downloads',
    template: 'downloads',
  },
  {
    title: 'Terms & Conditions - KMCT',
    slug: 'terms-and-conditions',
    template: 'legal',
  },

  // --- Leadership & Governance ---
  {
    title: 'Principal Desk - KMCT College of Engineering',
    slug: 'principal-desk',
    urlNamespace: 'about/principal',
    template: 'principal-desk',
  },
  {
    title: 'Principal Message - KMCT College of Engineering',
    slug: 'principal-message',
    urlNamespace: 'about/principal',
    template: 'principal-message',
  },
  {
    title: 'Governing Body - KMCT College of Engineering',
    slug: 'board-of-governors',
    urlNamespace: 'about',
    template: 'governing-body',
  },
  {
    title: 'Alumni - KMCT College of Engineering',
    slug: 'alumni',
    urlNamespace: 'about',
    template: 'alumni',
  },

  // --- Campus Facilities & Student Life ---
  {
    title: 'Facilities - KMCT College of Engineering',
    slug: 'facilities',
    template: 'facilities',
  },
  {
    title: 'Grievance Redressal Cell - KMCT',
    slug: 'grievance',
    template: 'grievance',
  },
  {
    title: 'Clubs & Associations - KMCT',
    slug: 'clubs-and-associations',
    template: 'clubs-and-associations',
  },

  // --- Admissions & Academics ---
  {
    title: 'Admission - KMCT College of Engineering',
    slug: 'admission',
    template: 'admission',
  },
  {
    title: 'Faculty - KMCT College of Engineering',
    slug: 'faculty',
    urlNamespace: 'academics',
    template: 'faculty',
  },
  {
    title: 'MoU - KMCT College of Engineering',
    slug: 'mou',
    urlNamespace: 'academics',
    template: 'mou',
  },

  // --- Academic Programs (UG, PG, Diploma) ---
  // Under Graduate (UG)
  {
    title: 'Bachelor of Technology (B.Tech) - KMCT',
    slug: 'b-tech',
    urlNamespace: 'academics/ug',
    template: 'academicprogram',
  },
  {
    title: 'Bachelor of Computer Applications (BCA) - KMCT',
    slug: 'bca',
    urlNamespace: 'academics/ug',
    template: 'academicprogram',
  },
  {
    title: 'Bachelor of Business Administration (BBA) - KMCT',
    slug: 'bba',
    urlNamespace: 'academics/ug',
    template: 'academicprogram',
  },

  // Post Graduate (PG)
  {
    title: 'Master of Technology (M.Tech) - KMCT',
    slug: 'm-tech',
    urlNamespace: 'academics/pg',
    template: 'academicprogram',
  },
  {
    title: 'Master of Computer Applications (MCA) - KMCT',
    slug: 'mca',
    urlNamespace: 'academics/pg',
    template: 'academicprogram',
  },
  {
    title: 'Master of Business Administration (MBA) - KMCT',
    slug: 'mba',
    urlNamespace: 'academics/pg',
    template: 'academicprogram',
  },

  // Diploma
  {
    title: 'Diploma in Computer Science & Engineering - KMCT',
    slug: 'diploma-in-cse',
    urlNamespace: 'academics/diploma',
    template: 'academicprogram',
  },
  {
    title: 'Diploma in AI & Machine Learning - KMCT',
    slug: 'diploma-in-ai-ml',
    urlNamespace: 'academics/diploma',
    template: 'academicprogram',
  },

  // --- Departments ---
  {
    title: 'Computer Science & Engineering - KMCT',
    slug: 'computer-science-engineering',
    urlNamespace: 'departments',
    template: 'department',
  },
  {
    title: 'CSE - Cyber Security - KMCT',
    slug: 'computer-science-engineering-cyber-security',
    urlNamespace: 'departments',
    template: 'department',
  },
  {
    title: 'AI & Data Science - KMCT',
    slug: 'artificial-intelligence-data-science',
    urlNamespace: 'departments',
    template: 'department',
  },
  {
    title: 'ECE - KMCT',
    slug: 'electronics-communication-engineering',
    urlNamespace: 'departments',
    template: 'department',
  },
  {
    title: 'Computer Application - KMCT',
    slug: 'computer-applications',
    urlNamespace: 'departments',
    template: 'department',
  },

  // --- Placement & Careers ---
  {
    title: 'Training & Placement Cell - KMCT',
    slug: 'placement',
    template: 'placement',
  },
  {
    title: 'Placed Students - KMCT',
    slug: 'students',
    urlNamespace: 'placement',
    template: 'placed-students',
  },

  // --- Research, Innovation & Cells ---
  {
    title: 'Committees & Cells - KMCT College of Engineering',
    slug: 'committees-and-cells',
    template: 'committees-and-cells',
  },
  {
    title: 'Research & Development (R&D) Cell - KMCT',
    slug: 'research-and-development',
    urlNamespace: 'research',
    template: 'research-and-development',
  },
  {
    title: 'Institution\'s Innovation Council (IIC) - KMCT',
    slug: 'iic',
    urlNamespace: 'research/innovation-centre',
    template: 'iic',
  },
  {
    title: 'IEDC Cell - KMCT',
    slug: 'iedc',
    urlNamespace: 'research/innovation-centre',
    template: 'iedc',
  },
  {
    title: 'National Service Scheme (NSS) - KMCT',
    slug: 'nss',
    template: 'nss',
  },
  {
    title: 'Internal Quality Assurance Cell (IQAC) - KMCT',
    slug: 'iqac',
    template: 'iqac',
  },
] as const
