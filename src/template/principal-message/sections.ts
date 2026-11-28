import type { SectionMeta } from '../types'

export const principalMessageSections: SectionMeta[] = [
  {
    id: 'hero',
    label: 'Hero Section',
    description: 'The main hero section at the top of the Principal Message page.',
  },
  {
    id: 'profileSummary',
    label: 'Profile Summary',
    description: 'Top card displaying the principal\'s photo, name, qualifications, and short intro.',
  },
  {
    id: 'messageContent',
    label: 'Detailed Message',
    description: 'Bottom card containing the long-form rich text message.',
  },
]
