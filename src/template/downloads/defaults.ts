import type { DownloadsPageData } from './types'
import type { DownloadItemData } from '@/components/sections/downloads'

const networkHeroFallback = '/assets/about/about-hero-fallback.png'

export const DEFAULT_DOWNLOADS_ITEMS: DownloadItemData[] = [
  {
    id: 'download-1',
    title: 'Academic Calendar 2024-25',
    description: 'Official schedule of academic activities, examinations, and college holidays.',
    publishDate: '2024-09-01T00:00:00.000Z',
    categoryName: 'Academic Calendar',
    categorySlug: 'academic-calendar',
    fileUrl: '#',
    fileType: 'PDF',
    fileSize: '1.2 MB',
    isFeatured: true,
  },
  {
    id: 'download-2',
    title: 'AICTE Mandatory Disclosures & Approval',
    description: 'Current academic year approval and regulatory disclosures mandated by AICTE.',
    publishDate: '2024-08-15T00:00:00.000Z',
    categoryName: 'Approvals & Accreditation',
    categorySlug: 'approvals',
    fileUrl: '#',
    fileType: 'PDF',
    fileSize: '2.5 MB',
    isFeatured: true,
  },
  {
    id: 'download-3',
    title: 'B.Tech Curriculum & Syllabi Regulations',
    description: 'Detailed syllabus and credit distribution structure for KTU undergraduate courses.',
    publishDate: '2024-07-20T00:00:00.000Z',
    categoryName: 'Syllabus & Regulations',
    categorySlug: 'syllabus',
    fileUrl: '#',
    fileType: 'PDF',
    fileSize: '3.1 MB',
    isFeatured: false,
  },
]

export const DEFAULT_DOWNLOADS_CATEGORIES = [
  { id: 'cat-cal', title: 'Academic Calendar', slug: 'academic-calendar' },
  { id: 'cat-app', title: 'Approvals & Accreditation', slug: 'approvals' },
  { id: 'cat-syl', title: 'Syllabus & Regulations', slug: 'syllabus' },
  { id: 'cat-cir', title: 'Circulars & Notices', slug: 'circulars' },
]

export const downloadsDefaults: DownloadsPageData = {
  visibility: {
    hero: false,
    downloadsList: true,
  },
  hero: {
    title: 'Official Documents & Resources',
    description:
      'Access official AICTE approvals, academic calendars, curriculum regulations, and university circulars.',
    backgroundImage: networkHeroFallback,
    imageAlt: 'Downloads Hero Background',
  },
  header: {
    eyebrow: 'OFFICIAL RESOURCES & CIRCULARS',
    title: 'Download Documents',
    allLabel: 'All Documents',
    searchPlaceholder: 'Search documents...',
  },
}
