import type { GroupField, Validate } from 'payload'
import { createHeroFields, createActiveSectionField } from '../shared/fields'
import { admissionDefaults } from './defaults'
import { CHARACTER_LIMITS } from '@/lib/constants/limits'

export const validateText = (options?: {
  label?: string
  min?: number
  max?: number
  required?: boolean
}): Validate => {
  return (value) => {
    if (value === undefined || value === null || value === '') {
      if (options?.required) return `${options?.label || 'This field'} is required.`
      return true
    }

    if (typeof value !== 'string')
      return `${options?.label || 'This field'} must be a valid text string.`

    const trimmed = value.trim()

    if (trimmed.length === 0) {
      if (options?.required) return `${options?.label || 'This field'} is required.`
      return true
    }

    if (options?.min !== undefined && trimmed.length < options.min) {
      return `${options?.label || 'This field'} must be at least ${options.min} characters.`
    }

    if (options?.max !== undefined && trimmed.length > options.max) {
      return `${options?.label || 'This field'} must be no more than ${options.max} characters.`
    }

    return true
  }
}

/**
 * Payload CMS editable Field definitions for Admission template.
 * Follows the project-wide SectionNavigator architecture matching About Us.
 */
export const admissionFields: GroupField = {
  name: 'admission',
  type: 'group',
  label: 'Admission Template Fields',
  admin: {
    condition: (data, siblingData) =>
      data?.template === 'admission' ||
      siblingData?.template === 'admission',
    description: 'Leave fields empty to inherit developer defaults.',
    hideGutter: true,
  },
  fields: [
    createActiveSectionField(),

    /* Section 1: Hero */
    createHeroFields({
      titlePlaceholder: admissionDefaults.hero?.title,
      descriptionPlaceholder: admissionDefaults.hero?.description,
      imageAltPlaceholder: admissionDefaults.hero?.imageAlt,
    }),

    /* Section 2: About Admissions Overview */
    {
      name: 'overview',
      type: 'group',
      label: 'About Admissions Overview Content',
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'overview',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show Overview Section',
          defaultValue: true,
        },
        {
          name: 'eyebrow',
          type: 'text',
          label: 'Eyebrow Tag',
          defaultValue: '— ABOUT ADMISSIONS',
        },
        {
          name: 'title',
          type: 'text',
          label: 'Headline',
          defaultValue: 'An education built for a changing world.',
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Narrative Description (Use double newlines for paragraphs)',
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: 'Feature Image',
        },
        {
          name: 'imageAlt',
          type: 'text',
          label: 'Feature Image Alt Text',
          maxLength: CHARACTER_LIMITS.IMAGE_ALT,
          validate: validateText({ label: 'Feature Image Alt Text', max: CHARACTER_LIMITS.IMAGE_ALT }),
          admin: {
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
        {
          name: 'buttonText',
          type: 'text',
          label: 'CTA Button Text',
          defaultValue: 'Explore programmes',
        },
        {
          name: 'buttonLink',
          type: 'text',
          label: 'CTA Button Link',
          defaultValue: '#seat-matrix',
        },
      ],
    },

    /* Section 3: 3-Step Process */
    {
      name: 'process',
      type: 'group',
      label: 'Admission Process Content',
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'process',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show Process Section',
          defaultValue: true,
        },
        {
          name: 'eyebrow',
          type: 'text',
          label: 'Eyebrow Tag',
          defaultValue: 'ADMISSION PROCESS',
        },
        {
          name: 'title',
          type: 'text',
          label: 'Headline',
          defaultValue: 'Three steps. One meaningful beginning.',
        },
        {
          name: 'steps',
          type: 'array',
          label: 'Process Steps',
          labels: {
            singular: 'Step',
            plural: 'Steps',
          },
          fields: [
            {
              name: 'step',
              type: 'text',
              label: 'Step Badge (e.g. 01)',
              maxLength: 10,
              admin: {
                components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
              },
            },
            {
              name: 'title',
              type: 'text',
              label: 'Step Title',
              maxLength: CHARACTER_LIMITS.CARD_TITLE,
              validate: validateText({ label: 'Step Title', max: CHARACTER_LIMITS.CARD_TITLE }),
              admin: {
                components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
              },
            },
            {
              name: 'description',
              type: 'textarea',
              label: 'Step Description',
              maxLength: CHARACTER_LIMITS.CARD_DESCRIPTION,
              validate: validateText({ label: 'Step Description', max: CHARACTER_LIMITS.CARD_DESCRIPTION }),
              admin: {
                components: { Field: '@/admin/components/Fields/TextareaWithCounter#TextareaWithCounter' },
              },
            },
          ],
        },
      ],
    },

    /* Section 4: Seat Matrix & Fees */
    {
      name: 'seatMatrix',
      type: 'group',
      label: 'Seat Matrix & Fee Schedule Content',
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'seatMatrix',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show Seat Matrix Section',
          defaultValue: true,
        },
        {
          name: 'eyebrow',
          type: 'text',
          label: 'Eyebrow Tag',
          defaultValue: 'FEE STRUCTURE',
        },
        {
          name: 'title',
          type: 'text',
          label: 'Headline',
          defaultValue: 'Three steps. One meaningful beginning.',
        },
        {
          name: 'cardBadge',
          type: 'text',
          label: 'Card Top Left Badge',
          defaultValue: 'FEE STRUCTURE & SCHOLARSHIPS',
        },
        {
          name: 'subBadge',
          type: 'text',
          label: 'Card Top Right Sub-Badge',
          defaultValue: 'PROGRAMME FEE DETAILS',
        },
        {
          name: 'footnote',
          type: 'text',
          label: 'Bottom Footnote',
          defaultValue: 'Indicative fee · scholarships may apply',
        },
        {
          name: 'academicYear',
          type: 'text',
          label: 'Academic Year Badge',
          defaultValue: '2025–26',
        },
        {
          name: 'programs',
          type: 'array',
          label: 'Programs & Fee Breakdown',
          labels: {
            singular: 'Program',
            plural: 'Programs',
          },
          fields: [
            {
              name: 'name',
              type: 'text',
              label: 'Program Name',
              required: true,
            },
            {
              name: 'duration',
              type: 'text',
              label: 'Duration',
              defaultValue: '3 years',
            },
            {
              name: 'totalIntake',
              type: 'number',
              label: 'Approved Intake',
              defaultValue: 80,
            },
            {
              name: 'annualFee',
              type: 'text',
              label: 'Annual Fee',
              defaultValue: '25,000',
            },
            {
              name: 'totalProgramFee',
              type: 'text',
              label: 'Total Program Fee',
              defaultValue: '₹1.20 lakh',
            },
            {
              name: 'programDetailsLink',
              type: 'text',
              label: 'Program Details Link',
              defaultValue: '/departments',
            },
            {
              name: 'feeRows',
              type: 'array',
              label: 'Category Scholarship & Fee Rows',
              labels: {
                singular: 'Fee Row',
                plural: 'Fee Rows',
              },
              fields: [
                {
                  name: 'category',
                  type: 'text',
                  label: 'Category Number',
                },
                {
                  name: 'cbseMark',
                  type: 'text',
                  label: '+2 CBSE/ISC (Maths) (PCM)',
                  defaultValue: '100%',
                },
                {
                  name: 'stateMark',
                  type: 'text',
                  label: '+2 State (Maths/CS) (PCM)',
                  defaultValue: '100%',
                },
                {
                  name: 'keamRank',
                  type: 'text',
                  label: 'KEAM Rank Range',
                  defaultValue: '1- 5000',
                },
                {
                  name: 'tuitionFee',
                  type: 'text',
                  label: 'Tuition Fee Per Year',
                  defaultValue: 'Nil',
                },
                {
                  name: 'tuitionFeeBoth',
                  type: 'text',
                  label: 'Tuition Fee (Mark & Rank)',
                  defaultValue: 'Nil',
                },
                {
                  name: 'specialFee',
                  type: 'text',
                  label: 'Special Fee (Yearly)',
                  defaultValue: '25000',
                },
                {
                  name: 'otherFee',
                  type: 'text',
                  label: 'Other Fee (One Time)',
                  defaultValue: '5000',
                },
              ],
            },
          ],
        },
      ],

    },

    /* Section 5: Eligibility & Requirements */
    {
      name: 'eligibility',
      type: 'group',
      label: 'Eligibility & Requirements Content',
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'eligibility',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show Eligibility Section',
          defaultValue: true,
        },
        {
          name: 'eyebrow',
          type: 'text',
          label: 'Eyebrow Tag',
          defaultValue: 'ELIGIBILITY',
        },
        {
          name: 'title',
          type: 'text',
          label: 'Headline',
          defaultValue: 'Three steps. One meaningful beginning.',
        },
        {
          name: 'levels',
          type: 'array',
          label: 'Program Levels (e.g. UG, PG, Diploma)',
          labels: {
            singular: 'Program Level',
            plural: 'Program Levels',
          },
          fields: [
            {
              name: 'level',
              type: 'text',
              label: 'Program Level Name (e.g. UG, PG, Diploma)',
              required: true,
            },
            {
              name: 'courses',
              type: 'array',
              label: 'Courses (e.g. B.Tech, M.Tech, MCA, Diploma)',
              labels: {
                singular: 'Course',
                plural: 'Courses',
              },
              fields: [
                {
                  name: 'courseName',
                  type: 'text',
                  label: 'Course Name (e.g. B.Tech, M.Tech, Diploma)',
                  required: true,
                },
                {
                  name: 'criteria',
                  type: 'array',
                  label: 'Eligibility Criteria Cards',
                  labels: {
                    singular: 'Criterion Card',
                    plural: 'Criteria Cards',
                  },
                  fields: [
                    {
                      name: 'number',
                      type: 'text',
                      label: 'Step Number (e.g. 01)',
                    },
                    {
                      name: 'title',
                      type: 'text',
                      label: 'Criteria Title',
                      maxLength: CHARACTER_LIMITS.CARD_TITLE,
                      validate: validateText({ label: 'Criteria Title', max: CHARACTER_LIMITS.CARD_TITLE }),
                      admin: {
                        components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
                      },
                    },
                    {
                      name: 'description',
                      type: 'textarea',
                      label: 'Criteria Description',
                      maxLength: CHARACTER_LIMITS.CARD_DESCRIPTION,
                      validate: validateText({ label: 'Criteria Description', max: CHARACTER_LIMITS.CARD_DESCRIPTION }),
                      admin: {
                        components: { Field: '@/admin/components/Fields/TextareaWithCounter#TextareaWithCounter' },
                      },
                    },
                    {
                      name: 'iconType',
                      type: 'select',
                      label: 'Icon Style',
                      options: [
                        { label: 'Academic Qualification', value: 'qualification' },
                        { label: 'Minimum Marks', value: 'marks' },
                        { label: 'Required Subjects', value: 'subjects' },
                        { label: 'Entrance Examination', value: 'entrance' },
                      ],
                      defaultValue: 'qualification',
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },

    /* Section 6: FAQs */
    {
      name: 'faqs',
      type: 'group',
      label: "FAQ's Section Content",
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'faqs',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show FAQs Section',
          defaultValue: true,
        },
        {
          name: 'eyebrow',
          type: 'text',
          label: 'Eyebrow Tag',
          defaultValue: 'NEED TO KNOW',
          maxLength: CHARACTER_LIMITS.EYEBROW,
          validate: validateText({ label: 'Eyebrow Tag', max: CHARACTER_LIMITS.EYEBROW }),
          admin: {
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
        {
          name: 'title',
          type: 'text',
          label: 'Headline',
          defaultValue: "FAQ's",
          maxLength: CHARACTER_LIMITS.TITLE,
          validate: validateText({ label: 'Headline', max: CHARACTER_LIMITS.TITLE }),
          admin: {
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
        {
          name: 'subtitle',
          type: 'textarea',
          label: 'Subtitle / Helper Text',
          maxLength: CHARACTER_LIMITS.SUBTITLE,
          validate: validateText({ label: 'Subtitle', max: CHARACTER_LIMITS.SUBTITLE }),
          admin: {
            components: { Field: '@/admin/components/Fields/TextareaWithCounter#TextareaWithCounter' },
          },
        },
        {
          name: 'items',
          type: 'array',
          label: 'FAQ Accordion Items',
          labels: {
            singular: 'FAQ Item',
            plural: 'FAQ Items',
          },
          fields: [
            {
              name: 'question',
              type: 'text',
              label: 'Question',
              required: true,
              maxLength: CHARACTER_LIMITS.FAQ_QUESTION,
              validate: validateText({ label: 'Question', required: true, max: CHARACTER_LIMITS.FAQ_QUESTION }),
              admin: {
                components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
              },
            },
            {
              name: 'answer',
              type: 'textarea',
              label: 'Answer',
              required: true,
              maxLength: CHARACTER_LIMITS.FAQ_ANSWER,
              validate: validateText({ label: 'Answer', required: true, max: CHARACTER_LIMITS.FAQ_ANSWER }),
              admin: {
                components: { Field: '@/admin/components/Fields/TextareaWithCounter#TextareaWithCounter' },
              },
            },
          ],
        },
      ],
    },

    /* Section 7: CTA Banner */
    {
      name: 'cta',
      type: 'group',
      label: 'CTA Banner Content',
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'cta',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show CTA Banner',
          defaultValue: true,
        },
        {
          name: 'title',
          type: 'text',
          label: 'Banner Title',
          defaultValue: 'Turn Your Ideas To Successfull Ventures',
          maxLength: CHARACTER_LIMITS.TITLE,
          validate: validateText({ label: 'Banner Title', max: CHARACTER_LIMITS.TITLE }),
          admin: {
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Banner Description',
          defaultValue:
            'Join the KMCT ecosystem today and get access to all the resources, mentorship, and funding you need to scale globally.',
          maxLength: CHARACTER_LIMITS.DESCRIPTION,
          validate: validateText({ label: 'Banner Description', max: CHARACTER_LIMITS.DESCRIPTION }),
          admin: {
            components: { Field: '@/admin/components/Fields/TextareaWithCounter#TextareaWithCounter' },
          },
        },
        {
          name: 'buttonText',
          type: 'text',
          label: 'Button Label',
          defaultValue: 'Apply Now',
          maxLength: CHARACTER_LIMITS.BUTTON,
          validate: validateText({ label: 'Button Label', max: CHARACTER_LIMITS.BUTTON }),
          admin: {
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
        {
          name: 'buttonLink',
          type: 'text',
          label: 'Button Destination',
          defaultValue: '/contact',
        },
      ],
    },
  ],
}
