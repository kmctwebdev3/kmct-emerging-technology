import type { GroupField } from 'payload'
import { createHeroFields, createActiveSectionField } from '../shared/fields'
import { clubsAndAssociationsDefaults } from './defaults'

export const clubsAndAssociationsFields: GroupField = {
  name: 'clubs-and-associations',
  type: 'group',
  label: 'Clubs & Associations Template Fields',
  admin: {
    condition: (data, siblingData) =>
      data?.template === 'clubs-and-associations' ||
      siblingData?.template === 'clubs-and-associations',
    hideGutter: true,
  },
  fields: [
    createActiveSectionField(),
    createHeroFields({
      titlePlaceholder: clubsAndAssociationsDefaults.hero?.title,
      descriptionPlaceholder: clubsAndAssociationsDefaults.hero?.description,
      imageAltPlaceholder: clubsAndAssociationsDefaults.hero?.imageAlt,
    }),
    {
      name: 'intro',
      type: 'group',
      label: 'Intro Header Content',
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'intro',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show Intro Section',
          defaultValue: true,
        },
        {
          name: 'eyebrow',
          type: 'text',
          label: 'Eyebrow Tag',
          defaultValue: '-CLUBS & ASSOCIATIONS-',
        },
        {
          name: 'headingPart1',
          type: 'text',
          label: 'Heading (First Part)',
          defaultValue: 'More Than Degree , ',
        },
        {
          name: 'headingHighlight',
          type: 'text',
          label: 'Heading (Highlighted Accent Text)',
          defaultValue: 'Beyond Classroom',
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Overview Description',
          defaultValue:
            'As a student, education goes far beyond the curriculum. Our student-driven clubs, associations, and forums empower you to explore passions, organize national-level events, master technical skills, and build lifelong friendships.',
        },
      ],
    },
  ],
}
