import type { GroupField, Validate } from 'payload'
import { createHeroFields, createEventsFields, createActiveSectionField } from '../shared/fields'
import { departmentDefaults } from './defaults'

/**
 * Validates text fields according to project-wide fallback-to-default architecture.
 */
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
 * Validates relative path (e.g. /courses/btech) or absolute URL.
 */
export const validateUrlOrPath = (options?: { required?: boolean }): Validate => {
  return (value) => {
    if (value === undefined || value === null || value === '') {
      if (options?.required) return 'Target link is required.'
      return true
    }
    if (typeof value !== 'string') return 'Target link must be a text string.'
    const trimmed = value.trim()
    if (trimmed.length === 0) {
      if (options?.required) return 'Target link is required.'
      return true
    }
    const isPath = trimmed.startsWith('/') || trimmed.startsWith('#')
    let isUrl = false
    try {
      new URL(trimmed)
      isUrl = true
    } catch (_e) {
      isUrl = false
    }
    if (!isPath && !isUrl) {
      return 'Target link must be a valid relative path (e.g. /courses/btech) or absolute URL.'
    }
    return true
  }
}

/**
 * Payload CMS editable field schema for DepartmentTemplate.
 */
export const departmentFields: GroupField = {
  name: 'department',
  type: 'group',
  label: 'Department Template Overrides',
  admin: {
    condition: (data) => data?.pageType === 'template' && data?.template === 'department',
    description: 'Leave fields empty to inherit developer defaults.',
    hideGutter: true,
  },
  fields: [
    // Dedicated Section Drill-down Navigation Controller
    createActiveSectionField(),

    /* 1. Hero Section */
    createHeroFields({
      titlePlaceholder: departmentDefaults.hero?.title,
      titleDescription:
        'Main department heading (leave empty for "Computer Science & Engineering").',
      descriptionPlaceholder: departmentDefaults.hero?.description,
      descriptionDescription: 'Department introductory subtitle (leave empty for default).',
      backgroundImageDescription: 'Background image representing the department.',
      imageAltPlaceholder: departmentDefaults.hero?.imageAlt,
      extraFields: [
        {
          name: 'cta',
          label: 'Hero Action Button',
          type: 'group',
          fields: [
            {
              name: 'label',
              label: 'Button Label',
              type: 'text',
              maxLength: 40,
            },
            {
              name: 'href',
              label: 'Button Link',
              type: 'text',
              validate: validateUrlOrPath(),
            },
          ],
        },
      ],
    }),

    /* 2. Department Overview Section */
    {
      name: 'overview',
      type: 'group',
      label: 'Department Overview Content',
      admin: {
        condition: (data, siblingData) => siblingData?.activeSection === 'overview',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show section',
          admin: {
            description: 'Uncheck to explicitly hide the Overview section on this page.',
          },
        },
        {
          name: 'eyebrow',
          label: 'Eyebrow',
          type: 'text',
          maxLength: 60,
          validate: validateText({ label: 'Eyebrow', min: 2, max: 60 }),
          admin: {
            description: 'Category label (leave empty for "-DEPARTMENT OVERVIEW").',
          },
        },
        {
          name: 'title',
          label: 'Headline',
          type: 'text',
          maxLength: 120,
          validate: validateText({ label: 'Headline', min: 3, max: 120 }),
          admin: {
            description: 'Overview headline (leave empty for "An education built for a changing world.").',
          },
        },
        {
          name: 'description',
          label: 'Overview Description (separate paragraphs with blank line)',
          type: 'textarea',
          maxLength: 2000,
          validate: validateText({ label: 'Description', min: 10, max: 2000 }),
          admin: {
            components: {
              Field: '@/admin/components/Fields/TextareaWithCounter#TextareaWithCounter',
            },
            description: 'Narrative content about the department curriculum, labs, and research.',
          },
        },
        {
          name: 'image',
          label: 'Feature Lab Photo',
          type: 'upload',
          relationTo: 'media',
          admin: {
            description: 'High-resolution photo showing students collaborating in labs.',
          },
        },
        {
          name: 'imageAlt',
          label: 'Feature Photo Alt Text',
          type: 'text',
          maxLength: 120,
        },
        {
          name: 'imageBadge',
          label: 'Photo Overlay Badge',
          type: 'text',
          maxLength: 60,
          admin: {
            description: 'Optional floating badge text on the photo (e.g. "Learning through collaboration").',
          },
        },
        {
          name: 'cta',
          label: 'Action Button',
          type: 'group',
          fields: [
            {
              name: 'label',
              label: 'Button Label',
              type: 'text',
              maxLength: 40,
            },
            {
              name: 'href',
              label: 'Button Link',
              type: 'text',
              validate: validateUrlOrPath(),
            },
          ],
        },
      ],
    },

    /* 3. HOD Message Section */
    {
      name: 'hod',
      type: 'group',
      label: 'HOD Message Content',
      admin: {
        condition: (data, siblingData) => siblingData?.activeSection === 'hod',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show section',
          admin: {
            description: 'Uncheck to explicitly hide the HOD Message section on this page.',
          },
        },
        {
          name: 'eyebrow',
          label: 'Eyebrow',
          type: 'text',
          maxLength: 60,
          validate: validateText({ label: 'Eyebrow', min: 2, max: 60 }),
          admin: {
            description: 'Badge/Category (leave empty for "— FROM THE HEAD OF DEPARTMENT").',
          },
        },
        {
          name: 'quote',
          label: 'Featured Quote / Headline',
          type: 'textarea',
          maxLength: 350,
          validate: validateText({ label: 'Featured Quote', min: 10, max: 350 }),
          admin: {
            description: 'Prominent quote displayed in large typography.',
          },
        },
        {
          name: 'message',
          label: 'Full Message (separate paragraphs with blank line)',
          type: 'textarea',
          maxLength: 2000,
          validate: validateText({ label: 'Full Message', min: 10, max: 2000 }),
          admin: {
            description: 'Extended welcome message and departmental vision from the HOD.',
          },
        },
        {
          name: 'name',
          label: 'HOD Name',
          type: 'text',
          maxLength: 80,
          validate: validateText({ label: 'HOD Name', min: 2, max: 80 }),
          admin: {
            description: 'Full name and honorific (e.g. "Dr. Anjali Krishnan").',
          },
        },
        {
          name: 'role',
          label: 'Designation / Title',
          type: 'text',
          maxLength: 120,
          validate: validateText({ label: 'Role', min: 2, max: 120 }),
          admin: {
            description: 'Official academic designation (e.g. "Head of the Department, CSE").',
          },
        },
        {
          name: 'image',
          label: 'HOD Portrait Photo',
          type: 'upload',
          relationTo: 'media',
          admin: {
            description: 'Professional portrait photo of the Head of Department.',
          },
        },
        {
          name: 'imageAlt',
          label: 'Portrait Alt Text',
          type: 'text',
          maxLength: 120,
        },
      ],
    },

    /* 4. Courses Offered Section */
    {
      name: 'courses',
      type: 'group',
      label: 'Courses Offered Content',
      admin: {
        condition: (data, siblingData) => siblingData?.activeSection === 'courses',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show section',
          admin: {
            description: 'Uncheck to explicitly hide the Courses Offered section on this page.',
          },
        },
        {
          name: 'eyebrow',
          label: 'Eyebrow',
          type: 'text',
          maxLength: 60,
          validate: validateText({ label: 'Eyebrow', min: 2, max: 60 }),
          admin: {
            description: 'Category label (leave empty for "-PROGRAMMES").',
          },
        },
        {
          name: 'title',
          label: 'Section Title',
          type: 'text',
          maxLength: 100,
          validate: validateText({ label: 'Section Title', min: 3, max: 100 }),
          admin: {
            description: 'Heading (leave empty for "Courses offered.").',
          },
        },
        {
          name: 'subtitle',
          label: 'Section Subtitle',
          type: 'textarea',
          maxLength: 300,
        },
        {
          name: 'items',
          type: 'array',
          label: 'Academic Programmes',
          fields: [
            {
              name: 'badge',
              label: 'Programme Level Badge (e.g. UNDERGRADUATE, POSTGRADUATE)',
              type: 'text',
              required: true,
            },
            {
              name: 'title',
              label: 'Course Name',
              type: 'text',
              required: true,
              maxLength: 100,
            },
            {
              name: 'duration',
              label: 'Duration & Mode (e.g. 4 Years | Full-time)',
              type: 'text',
              required: true,
            },
            {
              name: 'seats',
              label: 'Seats / Intake (e.g. 120 Seats)',
              type: 'text',
            },
            {
              name: 'description',
              label: 'Brief Description',
              type: 'textarea',
              maxLength: 300,
            },
            {
              name: 'image',
              label: 'Course Thumbnail',
              type: 'upload',
              relationTo: 'media',
            },
            {
              name: 'href',
              label: 'Details Page URL / Path',
              type: 'text',
              validate: validateUrlOrPath(),
            },
          ],
        },
      ],
    },

    /* 5. Our Faculty Section */
    {
      name: 'faculty',
      type: 'group',
      label: 'Faculty Directory Content',
      admin: {
        condition: (data, siblingData) => siblingData?.activeSection === 'faculty',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show section',
          admin: {
            description: 'Uncheck to explicitly hide the Faculty section on this page.',
          },
        },
        {
          name: 'eyebrow',
          label: 'Eyebrow',
          type: 'text',
          maxLength: 60,
          validate: validateText({ label: 'Eyebrow', min: 2, max: 60 }),
          admin: {
            description: 'Category label (leave empty for "-OUR FACULTY").',
          },
        },
        {
          name: 'title',
          label: 'Section Title',
          type: 'text',
          maxLength: 100,
          validate: validateText({ label: 'Section Title', min: 3, max: 100 }),
          admin: {
            description: 'Heading (leave empty for "Learn from experienced minds.").',
          },
        },
        {
          name: 'subtitle',
          label: 'Section Subtitle',
          type: 'textarea',
          maxLength: 300,
        },
        {
          name: 'members',
          type: 'array',
          label: 'Faculty Members',
          fields: [
            {
              name: 'name',
              label: 'Faculty Name',
              type: 'text',
              required: true,
              maxLength: 80,
            },
            {
              name: 'role',
              label: 'Designation (e.g. Professor & HOD)',
              type: 'text',
              required: true,
              maxLength: 80,
            },
            {
              name: 'qualification',
              label: 'Academic Qualification (e.g. Ph.D., M.Tech)',
              type: 'text',
              maxLength: 100,
            },
            {
              name: 'image',
              label: 'Portrait Photo',
              type: 'upload',
              relationTo: 'media',
            },
          ],
        },
      ],
    },

    /* 6. Department Events Section */
    createEventsFields({
      label: 'Department Events Content',
      tagDescription:
        'Events displayed here are automatically populated from the News & Events collection tagged with this department. To manage events, use the News & Events collection in the sidebar.',
      eyebrowPlaceholder: departmentDefaults.events?.eyebrow,
      titlePlaceholder: departmentDefaults.events?.title,
      pinnedDescription:
        'Leave empty to automatically display latest events tagged with this department. Or select specific events to pin them in custom order.',
    }),
  ],
}
