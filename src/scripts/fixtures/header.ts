import type { RouteNamespaceValue } from '../../lib/routes/namespaces'

export interface HeaderPageLookup {
  slug: string
  urlNamespace?: RouteNamespaceValue | 'none'
}

export interface HeaderFixtureItem {
  label: string
  linkType?: 'internal' | 'external'
  url?: string
  pageLookup?: HeaderPageLookup
  children?: HeaderFixtureItem[]
}

export interface HeaderFixtureData {
  navigation: HeaderFixtureItem[]
  primaryCTA?: {
    label: string
    linkType: 'internal' | 'external'
    url?: string
    pageLookup?: HeaderPageLookup
  }
  utilityLinks?: {
    label: string
    linkType: 'internal' | 'external'
    url?: string
    pageLookup?: HeaderPageLookup
  }[]
  accreditationBadge?: {
    enabled: boolean
    title: string
    subtitle: string
  }
}

/**
 * Authoritative Canonical Header Fixture for KMCT College of Engineering.
 * Reflects the curated navigation hierarchy and submenus.
 * Used by `seedHeader()` in `src/scripts/seed.ts` to initialize fresh production/staging databases.
 */
export const headerFixture: HeaderFixtureData = {
  navigation: [
    {
      label: 'Home',
      linkType: 'external',
      url: '/',
    },
    {
      label: 'About',
      linkType: 'internal',
      pageLookup: { slug: 'about', urlNamespace: 'none' },
      children: [
        {
          label: 'Overview',
          linkType: 'internal',
          pageLookup: { slug: 'about', urlNamespace: 'none' },
        },
        {
          label: 'Governing Body',
          linkType: 'internal',
          pageLookup: { slug: 'board-of-governors', urlNamespace: 'about' },
        },
        {
          label: 'Alumni',
          linkType: 'internal',
          pageLookup: { slug: 'alumni', urlNamespace: 'about' },
        },
        {
          label: 'Principal',
          linkType: 'internal',
          children: [
            {
              label: 'Principal Desk',
              linkType: 'internal',
              pageLookup: { slug: 'principal-desk', urlNamespace: 'about/principal' },
            },
            {
              label: 'Principal Message',
              linkType: 'internal',
              pageLookup: { slug: 'principal-message', urlNamespace: 'about/principal' },
            },
          ],
        },
        {
          label: 'Our Institution',
          linkType: 'external',
          url: 'https://kmct.org/',
        },
      ],
    },
    {
      label: 'Academics',
      linkType: 'internal',
      children: [
        {
          label: 'UG Programmes',
          linkType: 'internal',
          children: [
            {
              label: 'B.Tech',
              linkType: 'internal',
              pageLookup: { slug: 'b-tech', urlNamespace: 'academics/ug' },
            },
            {
              label: 'BCA',
              linkType: 'internal',
              pageLookup: { slug: 'bca', urlNamespace: 'academics/ug' },
            },
            {
              label: 'BBA',
              linkType: 'internal',
              pageLookup: { slug: 'bba', urlNamespace: 'academics/ug' },
            },
          ],
        },
        {
          label: 'PG Programmes',
          linkType: 'internal',
          children: [
            {
              label: 'M.Tech',
              linkType: 'internal',
              pageLookup: { slug: 'm-tech', urlNamespace: 'academics/pg' },
            },
            {
              label: 'MCA',
              linkType: 'internal',
              pageLookup: { slug: 'mca', urlNamespace: 'academics/pg' },
            },
            {
              label: 'MBA',
              linkType: 'internal',
              pageLookup: { slug: 'mba', urlNamespace: 'academics/pg' },
            },
          ],
        },
        {
          label: 'Diploma',
          linkType: 'internal',
          children: [
            {
              label: 'Diploma in CSE',
              linkType: 'internal',
              pageLookup: { slug: 'diploma-in-cse', urlNamespace: 'academics/diploma' },
            },
            {
              label: 'Diploma in AI & ML',
              linkType: 'internal',
              pageLookup: { slug: 'diploma-in-ai-ml', urlNamespace: 'academics/diploma' },
            },
          ],
        },
        {
          label: 'Faculty',
          linkType: 'internal',
          pageLookup: { slug: 'faculty', urlNamespace: 'academics' },
        },
        {
          label: 'MOU',
          linkType: 'internal',
          pageLookup: { slug: 'mou', urlNamespace: 'academics' },
        },
      ],
    },
    {
      label: 'Admission',
      linkType: 'internal',
      pageLookup: { slug: 'admission', urlNamespace: 'none' },
    },
    {
      label: 'Departments',
      linkType: 'internal',
      pageLookup: { slug: 'computer-science-engineering', urlNamespace: 'departments' },
      children: [
        {
          label: 'Computer Science & Engineering',
          linkType: 'internal',
          pageLookup: { slug: 'computer-science-engineering', urlNamespace: 'departments' },
        },
        {
          label: 'Cyber Security',
          linkType: 'internal',
          pageLookup: { slug: 'computer-science-engineering-cyber-security', urlNamespace: 'departments' },
        },
        {
          label: 'AI & Data Science',
          linkType: 'internal',
          pageLookup: { slug: 'artificial-intelligence-data-science', urlNamespace: 'departments' },
        },
        {
          label: 'Electronics & Communication',
          linkType: 'internal',
          pageLookup: { slug: 'electronics-communication-engineering', urlNamespace: 'departments' },
        },
        {
          label: 'Computer Applications',
          linkType: 'internal',
          pageLookup: { slug: 'computer-applications', urlNamespace: 'departments' },
        },
      ],
    },
    {
      label: 'Student Life',
      linkType: 'internal',
      children: [
        {
          label: 'Facilities',
          linkType: 'internal',
          pageLookup: { slug: 'facilities', urlNamespace: 'none' },
        },
        {
          label: 'News & Events',
          linkType: 'internal',
          pageLookup: { slug: 'news-and-events', urlNamespace: 'none' },
        },
        {
          label: 'Clubs & Associations',
          linkType: 'internal',
          pageLookup: { slug: 'clubs-and-associations', urlNamespace: 'none' },
        },
        {
          label: 'Blogs',
          linkType: 'internal',
          pageLookup: { slug: 'blog', urlNamespace: 'none' },
        },
        {
          label: 'Gallery',
          linkType: 'internal',
          pageLookup: { slug: 'gallery', urlNamespace: 'none' },
        },
        {
          label: 'NSS',
          linkType: 'internal',
          pageLookup: { slug: 'nss', urlNamespace: 'none' },
        },
      ],
    },
    {
      label: 'Research',
      linkType: 'internal',
      children: [
        {
          label: 'R&D Cell',
          linkType: 'internal',
          pageLookup: { slug: 'research-and-development', urlNamespace: 'research' },
        },
        {
          label: 'Innovation Centre',
          linkType: 'internal',
          children: [
            {
              label: 'IIC',
              linkType: 'internal',
              pageLookup: { slug: 'iic', urlNamespace: 'research/innovation-centre' },
            },
            {
              label: 'IEDC',
              linkType: 'internal',
              pageLookup: { slug: 'iedc', urlNamespace: 'research/innovation-centre' },
            },
          ],
        },
      ],
    },
    {
      label: 'Placement',
      linkType: 'internal',
      pageLookup: { slug: 'placement', urlNamespace: 'none' },
    },
    {
      label: 'Contact',
      linkType: 'internal',
      pageLookup: { slug: 'contact', urlNamespace: 'none' },
    },
  ],
  primaryCTA: {
    label: 'Apply Now',
    linkType: 'internal',
    pageLookup: { slug: 'admission', urlNamespace: 'none' },
  },
  utilityLinks: [
    {
      label: 'Downloads',
      linkType: 'internal',
      pageLookup: { slug: 'downloads', urlNamespace: 'none' },
    },
    {
      label: 'Grievance',
      linkType: 'internal',
      pageLookup: { slug: 'grievance', urlNamespace: 'none' },
    },
    {
      label: 'Mandatory Disclosure',
      linkType: 'external',
      url: 'https://kmct.org/mandatory-disclosure',
    },
  ],
  accreditationBadge: {
    enabled: true,
    title: 'ISO 9001:2015',
    subtitle: 'Accredited',
  },
}
