import type { GroupField } from 'payload'
import { createHeroFields, createActiveSectionField } from '../shared/fields'
import { placedStudentsDefaults } from './defaults'

export const placedStudentsFields: GroupField = {
  name: 'placedStudents',
  type: 'group',
  label: 'Placed Students Directory Template Overrides',
  admin: {
    condition: (data) => data?.pageType === 'template' && data?.template === 'placed-students',
    description: 'Leave fields empty to inherit developer defaults.',
    hideGutter: true,
  },
  fields: [
    createActiveSectionField(),
    createHeroFields({
      titlePlaceholder: placedStudentsDefaults.hero?.title,
      descriptionPlaceholder: placedStudentsDefaults.hero?.description,
      imageAltPlaceholder: placedStudentsDefaults.hero?.imageAlt,
    }),
    {
      name: 'directory',
      type: 'group',
      label: 'Directory & Pagination Content',
      admin: {
        condition: (data, siblingData) => siblingData?.activeSection === 'directory',
        hideGutter: false,
      },
      fields: [
        {
          name: 'eyebrow',
          label: 'Section Eyebrow',
          type: 'text',
          defaultValue: 'PLACED STUDENTS',
          admin: {
            description: 'Top category tag above the directory title.',
          },
        },
        {
          name: 'title',
          label: 'Section Title',
          type: 'text',
          defaultValue: 'All Placed Students',
          admin: {
            description: 'Main heading above the student cards grid.',
          },
        },
        {
          name: 'description',
          label: 'Section Description',
          type: 'textarea',
          defaultValue:
            'Explore the complete directory of KMCT College of Engineering graduates recruited by top global enterprises, multinational corporations, and technology leaders.',
          admin: {
            description: 'Descriptive narrative below the title.',
          },
        },
        {
          name: 'itemsPerPage',
          label: 'Students Per Page',
          type: 'number',
          defaultValue: 12,
          min: 4,
          max: 48,
          admin: {
            description:
              'Number of placed students to show per page before pagination (default: 12). Multiples of 4 are recommended for 4-column desktop grid alignment.',
          },
        },
      ],
    },
  ],
}
