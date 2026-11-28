import type { PlacedStudentsPageData } from './types'

export const placedStudentsDefaults: PlacedStudentsPageData = {
  hero: {
    title: 'Where Our Graduates Are Building Careers',
    description:
      'Meet the engineering graduates from KMCT who have secured successful career placements across leading multinational corporations, research organizations, and global technology leaders.',
    backgroundImage: null,
    imageAlt: 'Placed Students Directory Hero Background',
  },
  directory: {
    eyebrow: 'PLACED STUDENTS',
    title: 'All Placed Students',
    description:
      'Explore the complete directory of KMCT College of Engineering graduates recruited by top global enterprises, multinational corporations, and technology leaders.',
    itemsPerPage: 12,
  },
  visibility: {
    hero: true,
  },
}
