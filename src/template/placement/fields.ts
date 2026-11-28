import type { GroupField } from 'payload'
import { createHeroFields, createEventsFields, createActiveSectionField } from '../shared/fields'
import { placementDefaults } from './defaults'
import { CHARACTER_LIMITS } from '@/lib/constants/limits'
import { validateText } from '../shared/validators'

export const placementFields: GroupField = {
  name: 'placement',
  type: 'group',
  label: 'Placement Template Overrides',
  admin: {
    condition: (data) => data?.pageType === 'template' && data?.template === 'placement',
    description: 'Leave fields empty to inherit developer defaults.',
    hideGutter: true,
  },
  fields: [
    createActiveSectionField(),

    /* 1. Hero Section */
    createHeroFields({
      titlePlaceholder: placementDefaults.hero?.title,
      descriptionPlaceholder: placementDefaults.hero?.description,
      imageAltPlaceholder: placementDefaults.hero?.imageAlt,
    }),

    /* 2. Overview */
    {
      name: 'overview',
      type: 'group',
      label: 'Overview & Philosophy Content',
      admin: {
        condition: (data, siblingData) => siblingData?.activeSection === 'overview',
        hideGutter: false,
      },
      fields: [
        { name: 'enabled', type: 'checkbox', label: 'Show section', defaultValue: true },
        { name: 'eyebrow', label: 'Eyebrow', type: 'text', defaultValue: 'CAREER & DEVELOPMENT' },
        { name: 'title', label: 'Title', type: 'text', defaultValue: 'An education built for a changing world.' },
        { name: 'description', label: 'Description (use double linebreaks for multiple paragraphs)', type: 'textarea' },
        { name: 'image', label: 'Feature Image', type: 'upload', relationTo: 'media' },
        { name: 'imageAlt', label: 'Image Alt Text', type: 'text' },
        {
          name: 'button',
          type: 'group',
          label: 'Action Button (Optional)',
          fields: [
            { name: 'label', type: 'text', label: 'Button Label' },
            { name: 'href', type: 'text', label: 'Button Link URL' },
          ],
        },
      ],
    },

    /* 3. Services */
    {
      name: 'services',
      type: 'group',
      label: 'Career Preparation Services Content',
      admin: {
        condition: (data, siblingData) => siblingData?.activeSection === 'services',
        hideGutter: false,
      },
      fields: [
        { name: 'enabled', type: 'checkbox', label: 'Show section', defaultValue: true },
        { name: 'eyebrow', label: 'Eyebrow', type: 'text', defaultValue: 'CAREER SERVICES' },
        { name: 'title', label: 'Title', type: 'text', defaultValue: 'Three stages. One meaningful beginning.' },
        { name: 'subtitle', label: 'Subtitle', type: 'textarea' },
        {
          name: 'items',
          label: 'Service Cards',
          type: 'array',
          fields: [
            {
              name: 'title',
              label: 'Service Title',
              type: 'text',
              required: true,
              maxLength: CHARACTER_LIMITS.CARD_TITLE,
              validate: validateText({ label: 'Service Title', required: true, max: CHARACTER_LIMITS.CARD_TITLE }),
              admin: {
                components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
              },
            },
            {
              name: 'description',
              label: 'Description',
              type: 'textarea',
              required: true,
              maxLength: CHARACTER_LIMITS.CARD_DESCRIPTION,
              validate: validateText({ label: 'Description', required: true, max: CHARACTER_LIMITS.CARD_DESCRIPTION }),
              admin: {
                components: { Field: '@/admin/components/Fields/TextareaWithCounter#TextareaWithCounter' },
              },
            },
          ],
        },
      ],
    },

    /* 4. Highlights */
    {
      name: 'highlights',
      type: 'group',
      label: 'Performance Highlights Content',
      admin: {
        condition: (data, siblingData) => siblingData?.activeSection === 'highlights',
        hideGutter: false,
      },
      fields: [
        { name: 'enabled', type: 'checkbox', label: 'Show section', defaultValue: true },
        { name: 'eyebrow', label: 'Eyebrow', type: 'text', defaultValue: 'KEY ACHIEVEMENTS' },
        { name: 'title', label: 'Title', type: 'text', defaultValue: 'Three pillars. One meaningful beginning.' },
        { name: 'subtitle', label: 'Subtitle', type: 'textarea' },
        {
          name: 'items',
          label: 'Highlight Metrics',
          type: 'array',
          fields: [
            { name: 'stepNumber', label: 'Index / Number', type: 'text', defaultValue: '01' },
            {
              name: 'value',
              label: 'Statistic Value (e.g. 32 LPA, 120+)',
              type: 'text',
              required: true,
              maxLength: CHARACTER_LIMITS.STAT_VALUE,
              validate: validateText({ label: 'Statistic Value', required: true, max: CHARACTER_LIMITS.STAT_VALUE }),
              admin: {
                components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
              },
            },
            {
              name: 'label',
              label: 'Metric Label',
              type: 'text',
              required: true,
              maxLength: CHARACTER_LIMITS.STAT_LABEL,
              validate: validateText({ label: 'Metric Label', required: true, max: CHARACTER_LIMITS.STAT_LABEL }),
              admin: {
                components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
              },
            },
          ],
        },
      ],
    },

    /* 5. Process */
    {
      name: 'process',
      type: 'group',
      label: 'Placement Process Content',
      admin: {
        condition: (data, siblingData) => siblingData?.activeSection === 'process',
        hideGutter: false,
      },
      fields: [
        { name: 'enabled', type: 'checkbox', label: 'Show section', defaultValue: true },
        { name: 'eyebrow', label: 'Eyebrow', type: 'text', defaultValue: 'PLACEMENT PROCESS' },
        { name: 'title', label: 'Title', type: 'text', defaultValue: 'From registration to offer.' },
        { name: 'subtitle', label: 'Subtitle', type: 'textarea' },
        {
          name: 'steps',
          label: 'Process Steps',
          type: 'array',
          fields: [
            { name: 'stepNumber', label: 'Step Number', type: 'text' },
            { name: 'title', label: 'Step Title', type: 'text', required: true },
            { name: 'description', label: 'Description', type: 'textarea', required: true },
          ],
        },
      ],
    },

    /* 6. Placed Students */
    {
      name: 'placedStudents',
      type: 'group',
      label: 'Placed Students Showcase Content',
      admin: {
        condition: (data, siblingData) => siblingData?.activeSection === 'placedStudents',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show section',
          defaultValue: true,
          admin: {
            description: 'Uncheck to hide the Placed Students Showcase section on this page.',
          },
        },
        {
          name: 'eyebrow',
          label: 'Eyebrow',
          type: 'text',
          defaultValue: 'PLACED STUDENTS',
          admin: {
            description: 'Top category tag (defaults to "PLACED STUDENTS").',
          },
        },
        {
          name: 'title',
          label: 'Section Heading',
          type: 'text',
          defaultValue: 'Where our graduates are building careers',
        },
        {
          name: 'subtitle',
          label: 'Section Subtitle',
          type: 'textarea',
          defaultValue: 'Meet some of the students who went from campus to leading companies.',
        },
        {
          type: 'row',
          fields: [
            {
              name: 'viewAllText',
              label: 'View All Button Text',
              type: 'text',
              defaultValue: 'View all placed students',
              admin: {
                width: '50%',
                description: 'Displayed automatically when total placed students exceed the showcase limit.',
              },
            },
            {
              name: 'viewAllPage',
              label: 'Destination Page (Optional)',
              type: 'relationship',
              relationTo: 'pages',
              admin: {
                width: '50%',
                description: 'Leave empty to automatically link to Placed Students Directory (/placement/students).',
              },
            },
          ],
        },
        {
          name: 'displayLimit',
          label: 'Showcase Student Limit',
          type: 'number',
          defaultValue: 8,
          min: 1,
          max: 24,
          admin: {
            description:
              'Maximum number of placed students to show on the landing page showcase (default: 8). Multiples of 4 are recommended for grid alignment.',
          },
        },
        {
          name: 'selectedStudents',
          label: 'Select Specific Placed Students (Optional)',
          type: 'relationship',
          relationTo: 'placed-students',
          hasMany: true,
          admin: {
            description:
              'Manually pick specific students from the Placed Students collection. Leave empty to automatically feature the top placed students up to the limit.',
          },
        },
      ],
    },

    /* 7. Recruiters */
    {
      name: 'recruiters',
      type: 'group',
      label: 'Companies That Hire Content',
      admin: {
        condition: (data, siblingData) => siblingData?.activeSection === 'recruiters',
        hideGutter: false,
      },
      fields: [
        { name: 'enabled', type: 'checkbox', label: 'Show section', defaultValue: true },
        { name: 'eyebrow', label: 'Eyebrow', type: 'text', defaultValue: 'OUR RECRUITERS' },
        { name: 'title', label: 'Title', type: 'text', defaultValue: 'Companies that hire from us' },
        { name: 'subtitle', label: 'Subtitle', type: 'textarea' },
        {
          name: 'recruiters',
          label: 'Recruiter Companies',
          type: 'array',
          fields: [
            { name: 'name', label: 'Company Name', type: 'text', required: true },
            { name: 'logo', label: 'Logo Image (Optional)', type: 'upload', relationTo: 'media' },
          ],
        },
      ],
    },

    /* 8. Events & Drives */
    createEventsFields({
      label: 'Placement Drives & Events Content',
      tagDescription:
        'Events displayed here are automatically populated from the News & Events collection tagged with Placement. To manage events, use the News & Events collection in the sidebar.',
      eyebrowPlaceholder: placementDefaults.events?.eyebrow,
      titlePlaceholder: placementDefaults.events?.title,
      pinnedDescription:
        'Leave empty to automatically display latest events tagged with Placement. Or select specific events to pin them in custom order.',
    }),

    /* 9. Team */
    {
      name: 'team',
      type: 'group',
      label: 'Placement Team Content',
      admin: {
        condition: (data, siblingData) => siblingData?.activeSection === 'team',
        hideGutter: false,
      },
      fields: [
        { name: 'enabled', type: 'checkbox', label: 'Show section', defaultValue: true },
        { name: 'eyebrow', label: 'Eyebrow', type: 'text', defaultValue: 'LEADERSHIP & MENTORSHIP' },
        { name: 'title', label: 'Title', type: 'text', defaultValue: 'Guide . Mentor . Inspire.' },
        { name: 'description', label: 'Description', type: 'textarea' },
        {
          name: 'members',
          label: 'Team Members',
          type: 'array',
          fields: [
            { name: 'name', label: 'Name', type: 'text', required: true },
            { name: 'role', label: 'Role / Designation', type: 'text', required: true },
            { name: 'department', label: 'Department / Cell', type: 'text' },
            { name: 'email', label: 'Email', type: 'text' },
            { name: 'image', label: 'Portrait Photo', type: 'upload', relationTo: 'media' },
          ],
        },
      ],
    },

    /* 10. CTA */
    {
      name: 'cta',
      type: 'group',
      label: 'Call to Action Banner Content',
      admin: {
        condition: (data, siblingData) => siblingData?.activeSection === 'cta',
        hideGutter: false,
      },
      fields: [
        { name: 'enabled', type: 'checkbox', label: 'Show section', defaultValue: true },
        { name: 'title', label: 'Title', type: 'text', defaultValue: 'TURN YOUR IDEAS TO SUCCESSFUL VENTURES' },
        { name: 'description', label: 'Description', type: 'textarea' },
        { name: 'buttonText', label: 'Button Text', type: 'text', defaultValue: 'Apply Now' },
        { name: 'buttonLink', label: 'Button Target Link', type: 'text', defaultValue: '/admission' },
      ],
    },
  ],
}
