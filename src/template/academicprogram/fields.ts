import type { GroupField, Validate } from 'payload'
import { createHeroFields, createActiveSectionField } from '../shared/fields'
import { academicProgramDefaults } from './defaults'
import { CHARACTER_LIMITS } from '@/lib/constants/limits'

/**
 * Validates text fields according to project-wide fallback-to-default architecture:
 * - Empty ("") or whitespace-only ("   ") values on optional fields return true (valid),
 *   allowing the page resolver to cleanly fall back to developer defaults.
 * - Non-empty strings are validated against min & max character constraints.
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

export const academicProgramFields: GroupField = {
  name: 'academicprogram',
  type: 'group',
  label: 'Academic Program Template Overrides',
  admin: {
    condition: (data) => data?.pageType === 'template' && data?.template === 'academicprogram',
    description: 'Leave fields empty to inherit developer defaults.',
    hideGutter: true,
  },
  fields: [
    createActiveSectionField(),

    /* Section 1: Hero */
    createHeroFields({
      titlePlaceholder: academicProgramDefaults.hero?.title,
      descriptionPlaceholder: academicProgramDefaults.hero?.description,
      imageAltPlaceholder: academicProgramDefaults.hero?.imageAlt,
    }),

    /* Section 2: Program Overview */
    {
      name: 'overview',
      type: 'group',
      label: 'Program Overview Content',
      admin: {
        condition: (data, siblingData) => siblingData?.activeSection === 'overview',
        hideGutter: false,
      },
      fields: [
        { name: 'enabled', type: 'checkbox', label: 'Show section', defaultValue: true },
        {
          name: 'eyebrow',
          label: 'Eyebrow Text',
          type: 'text',
          defaultValue: '— PROGRAMME OVERVIEW',
          maxLength: CHARACTER_LIMITS.EYEBROW,
          validate: validateText({ label: 'Eyebrow', max: CHARACTER_LIMITS.EYEBROW }),
          admin: {
            description: `Section category tag (max ${CHARACTER_LIMITS.EYEBROW} chars).`,
          },
        },
        {
          name: 'title',
          label: 'Title',
          type: 'text',
          defaultValue: 'More Than Degree , A World Of Possibilities',
          maxLength: CHARACTER_LIMITS.TITLE,
          validate: validateText({ label: 'Title', max: CHARACTER_LIMITS.TITLE }),
          admin: {
            description: `Section heading (max ${CHARACTER_LIMITS.TITLE} chars).`,
          },
        },
        {
          name: 'paragraphs',
          label: 'Overview Paragraphs',
          type: 'array',
          admin: {
            description: 'Narrative paragraphs for the program overview.',
          },
          fields: [
            {
              name: 'paragraph',
              type: 'textarea',
              label: 'Paragraph text',
              maxLength: CHARACTER_LIMITS.DESCRIPTION,
              validate: validateText({ label: 'Paragraph', max: CHARACTER_LIMITS.DESCRIPTION }),
              admin: {
                description: `Narrative body paragraph (max ${CHARACTER_LIMITS.DESCRIPTION} chars).`,
              },
            },
          ],
        },
        { name: 'image', label: 'Overview Image', type: 'upload', relationTo: 'media' },
        {
          name: 'imageAlt',
          label: 'Image Alt Text',
          type: 'text',
          maxLength: CHARACTER_LIMITS.IMAGE_ALT,
          validate: validateText({ label: 'Image Alt Text', max: CHARACTER_LIMITS.IMAGE_ALT }),
          admin: {
            description: `Accessible description for SEO and screen readers (max ${CHARACTER_LIMITS.IMAGE_ALT} chars).`,
          },
        },
        {
          name: 'badgeText',
          label: 'Image Badge Text',
          type: 'text',
          defaultValue: 'Accredited by NBA & NAAC',
          maxLength: 40,
          validate: validateText({ label: 'Image Badge', max: 40 }),
          admin: {
            description: 'Overlay badge on the feature image (max 40 chars).',
          },
        },
        {
          name: 'ctaText',
          label: 'CTA Button Text',
          type: 'text',
          defaultValue: 'Explore Syllabus',
          maxLength: CHARACTER_LIMITS.BUTTON,
          validate: validateText({ label: 'CTA Button Text', max: CHARACTER_LIMITS.BUTTON }),
          admin: {
            description: `Action button label (max ${CHARACTER_LIMITS.BUTTON} chars).`,
          },
        },
        {
          name: 'ctaLink',
          label: 'CTA Button Link',
          type: 'text',
          defaultValue: '#syllabus',
          admin: {
            description: 'Anchor or page link (e.g. #syllabus).',
          },
        },
      ],
    },

    /* Section 3: Key Learning Dimensions */
    {
      name: 'dimensions',
      type: 'group',
      label: 'Key Learning Dimensions Content',
      admin: {
        condition: (data, siblingData) => siblingData?.activeSection === 'dimensions',
        hideGutter: false,
      },
      fields: [
        { name: 'enabled', type: 'checkbox', label: 'Show section', defaultValue: true },
        {
          name: 'eyebrow',
          label: 'Eyebrow Text',
          type: 'text',
          defaultValue: '— CORE CURRICULAR FOCUS',
          maxLength: CHARACTER_LIMITS.EYEBROW,
          validate: validateText({ label: 'Eyebrow', max: CHARACTER_LIMITS.EYEBROW }),
          admin: {
            description: `Section category tag (max ${CHARACTER_LIMITS.EYEBROW} chars).`,
          },
        },
        {
          name: 'title',
          label: 'Title',
          type: 'text',
          defaultValue: 'Key learning dimensions',
          maxLength: CHARACTER_LIMITS.TITLE,
          validate: validateText({ label: 'Title', max: CHARACTER_LIMITS.TITLE }),
          admin: {
            description: `Section heading (max ${CHARACTER_LIMITS.TITLE} chars).`,
          },
        },
        {
          name: 'description',
          label: 'Description',
          type: 'textarea',
          maxLength: CHARACTER_LIMITS.DESCRIPTION,
          validate: validateText({ label: 'Description', max: CHARACTER_LIMITS.DESCRIPTION }),
          admin: {
            description: `Section description (max ${CHARACTER_LIMITS.DESCRIPTION} chars).`,
          },
        },
        {
          name: 'dimensions',
          label: 'Learning Dimension Cards',
          type: 'array',
          labels: {
            singular: 'Dimension Card',
            plural: 'Dimension Cards',
          },
          admin: {
            description: 'Add, reorder, or customize key learning dimension cards.',
          },
          fields: [
            {
              name: 'number',
              label: 'Sequence Number',
              type: 'text',
              defaultValue: '01',
              maxLength: 10,
              admin: {
                description: 'Card sequence badge (e.g. 01, 02).',
              },
            },
            {
              name: 'title',
              label: 'Dimension Title',
              type: 'text',
              maxLength: CHARACTER_LIMITS.CARD_TITLE,
              validate: validateText({ label: 'Dimension Title', max: CHARACTER_LIMITS.CARD_TITLE }),
              admin: {
                description: `Card title (max ${CHARACTER_LIMITS.CARD_TITLE} chars).`,
              },
            },
            {
              name: 'description',
              label: 'Dimension Description',
              type: 'textarea',
              maxLength: CHARACTER_LIMITS.CARD_DESCRIPTION,
              validate: validateText({ label: 'Dimension Description', max: CHARACTER_LIMITS.CARD_DESCRIPTION }),
              admin: {
                description: `Card description (max ${CHARACTER_LIMITS.CARD_DESCRIPTION} chars).`,
              },
            },
            {
              name: 'icon',
              label: 'Semantic Icon',
              type: 'select',
              defaultValue: 'code',
              options: [
                { label: 'Code (FiCode)', value: 'code' },
                { label: 'CPU / Processing (FiCpu)', value: 'cpu' },
                { label: 'Database & Analytics (FiDatabase)', value: 'database' },
                { label: 'Layers / Systems (FiLayers)', value: 'layers' },
              ],
            },
            {
              name: 'tags',
              label: 'Domain / Technology Tags',
              type: 'array',
              labels: {
                singular: 'Tag',
                plural: 'Tags',
              },
              admin: {
                description: 'Add pill tags for key skills (e.g. PYTHON, DEVOPS).',
              },
              fields: [
                {
                  name: 'tag',
                  label: 'Tag Name',
                  type: 'text',
                  maxLength: 20,
                  validate: validateText({ label: 'Tag', max: 20 }),
                  admin: {
                    description: 'Short tag text (max 20 chars).',
                  },
                },
              ],
            },
          ],
        },
      ],
    },

    /* Section 4: Program Outcomes */
    {
      name: 'outcomes',
      type: 'group',
      label: 'Program Outcomes (POs) Content',
      admin: {
        condition: (data, siblingData) => siblingData?.activeSection === 'outcomes',
        hideGutter: false,
      },
      fields: [
        { name: 'enabled', type: 'checkbox', label: 'Show section', defaultValue: true },
        {
          name: 'eyebrow',
          label: 'Eyebrow Text',
          type: 'text',
          defaultValue: '— COMPREHENSIVE GRADUATE ATTRIBUTES',
          maxLength: CHARACTER_LIMITS.EYEBROW,
          validate: validateText({ label: 'Eyebrow', max: CHARACTER_LIMITS.EYEBROW }),
          admin: {
            description: `Section category tag (max ${CHARACTER_LIMITS.EYEBROW} chars).`,
          },
        },
        {
          name: 'title',
          label: 'Title',
          type: 'text',
          defaultValue: 'Program Outcomes',
          maxLength: CHARACTER_LIMITS.TITLE,
          validate: validateText({ label: 'Title', max: CHARACTER_LIMITS.TITLE }),
          admin: {
            description: `Section heading (max ${CHARACTER_LIMITS.TITLE} chars).`,
          },
        },
        {
          name: 'highlightWord',
          label: 'Highlight Word',
          type: 'text',
          defaultValue: '(POs)',
          maxLength: 20,
          validate: validateText({ label: 'Highlight Word', max: 20 }),
          admin: {
            description: 'Abbreviation or highlighted label (max 20 chars).',
          },
        },
        {
          name: 'description',
          label: 'Description',
          type: 'textarea',
          maxLength: CHARACTER_LIMITS.DESCRIPTION,
          validate: validateText({ label: 'Description', max: CHARACTER_LIMITS.DESCRIPTION }),
          admin: {
            description: `Section overview description (max ${CHARACTER_LIMITS.DESCRIPTION} chars).`,
          },
        },
        {
          name: 'pos',
          label: 'Program Outcomes (POs) Cards',
          type: 'array',
          labels: {
            singular: 'PO Card',
            plural: 'PO Cards',
          },
          admin: {
            description: 'Add or customize Program Outcomes (PO 01 to PO 12).',
          },
          fields: [
            {
              name: 'number',
              label: 'Outcome Number',
              type: 'text',
              defaultValue: '01',
              maxLength: 10,
            },
            {
              name: 'badge',
              label: 'Domain Badge',
              type: 'text',
              defaultValue: 'CORE ENGINEERING',
              maxLength: 30,
              validate: validateText({ label: 'Domain Badge', max: 30 }),
            },
            {
              name: 'title',
              label: 'Outcome Title',
              type: 'text',
              maxLength: CHARACTER_LIMITS.CARD_TITLE,
              validate: validateText({ label: 'Outcome Title', max: CHARACTER_LIMITS.CARD_TITLE }),
              admin: {
                description: `Card title (max ${CHARACTER_LIMITS.CARD_TITLE} chars).`,
              },
            },
            {
              name: 'description',
              label: 'Outcome Description',
              type: 'textarea',
              maxLength: CHARACTER_LIMITS.CARD_DESCRIPTION,
              validate: validateText({ label: 'Outcome Description', max: CHARACTER_LIMITS.CARD_DESCRIPTION }),
              admin: {
                description: `Card description (max ${CHARACTER_LIMITS.CARD_DESCRIPTION} chars).`,
              },
            },
          ],
        },
        {
          name: 'psos',
          label: 'Program Specific Outcomes (PSOs) Cards',
          type: 'array',
          labels: {
            singular: 'PSO Card',
            plural: 'PSO Cards',
          },
          admin: {
            description: 'Add or customize Program Specific Outcomes.',
          },
          fields: [
            {
              name: 'number',
              label: 'Outcome Number',
              type: 'text',
              defaultValue: '01',
              maxLength: 10,
            },
            {
              name: 'badge',
              label: 'Domain Badge',
              type: 'text',
              defaultValue: 'SYSTEM ARCHITECTURE',
              maxLength: 30,
              validate: validateText({ label: 'Domain Badge', max: 30 }),
            },
            {
              name: 'title',
              label: 'Outcome Title',
              type: 'text',
              maxLength: CHARACTER_LIMITS.CARD_TITLE,
              validate: validateText({ label: 'Outcome Title', max: CHARACTER_LIMITS.CARD_TITLE }),
              admin: {
                description: `Card title (max ${CHARACTER_LIMITS.CARD_TITLE} chars).`,
              },
            },
            {
              name: 'description',
              label: 'Outcome Description',
              type: 'textarea',
              maxLength: CHARACTER_LIMITS.CARD_DESCRIPTION,
              validate: validateText({ label: 'Outcome Description', max: CHARACTER_LIMITS.CARD_DESCRIPTION }),
              admin: {
                description: `Card description (max ${CHARACTER_LIMITS.CARD_DESCRIPTION} chars).`,
              },
            },
          ],
        },
        {
          name: 'peos',
          label: 'Program Educational Objectives (PEOs) Cards',
          type: 'array',
          labels: {
            singular: 'PEO Card',
            plural: 'PEO Cards',
          },
          admin: {
            description: 'Add or customize Program Educational Objectives.',
          },
          fields: [
            {
              name: 'number',
              label: 'Outcome Number',
              type: 'text',
              defaultValue: '01',
              maxLength: 10,
            },
            {
              name: 'badge',
              label: 'Domain Badge',
              type: 'text',
              defaultValue: 'CAREER EXCELLENCE',
              maxLength: 30,
              validate: validateText({ label: 'Domain Badge', max: 30 }),
            },
            {
              name: 'title',
              label: 'Outcome Title',
              type: 'text',
              maxLength: CHARACTER_LIMITS.CARD_TITLE,
              validate: validateText({ label: 'Outcome Title', max: CHARACTER_LIMITS.CARD_TITLE }),
              admin: {
                description: `Card title (max ${CHARACTER_LIMITS.CARD_TITLE} chars).`,
              },
            },
            {
              name: 'description',
              label: 'Outcome Description',
              type: 'textarea',
              maxLength: CHARACTER_LIMITS.CARD_DESCRIPTION,
              validate: validateText({ label: 'Outcome Description', max: CHARACTER_LIMITS.CARD_DESCRIPTION }),
              admin: {
                description: `Card description (max ${CHARACTER_LIMITS.CARD_DESCRIPTION} chars).`,
              },
            },
          ],
        },
      ],
    },

    /* Section 5: Curriculum */
    {
      name: 'curriculum',
      type: 'group',
      label: 'Curriculum & Schemes Content',
      admin: {
        condition: (data, siblingData) => siblingData?.activeSection === 'curriculum',
        hideGutter: false,
      },
      fields: [
        { name: 'enabled', type: 'checkbox', label: 'Show section', defaultValue: true },
        {
          name: 'eyebrow',
          label: 'Eyebrow Text',
          type: 'text',
          defaultValue: '— CURRICULUM ARCHITECTURE',
          maxLength: CHARACTER_LIMITS.EYEBROW,
          validate: validateText({ label: 'Eyebrow', max: CHARACTER_LIMITS.EYEBROW }),
          admin: {
            description: `Section category tag (max ${CHARACTER_LIMITS.EYEBROW} chars).`,
          },
        },
        {
          name: 'title',
          label: 'Title',
          type: 'text',
          defaultValue: 'Curriculum',
          maxLength: CHARACTER_LIMITS.TITLE,
          validate: validateText({ label: 'Title', max: CHARACTER_LIMITS.TITLE }),
          admin: {
            description: `Section heading (max ${CHARACTER_LIMITS.TITLE} chars).`,
          },
        },
        {
          name: 'description',
          label: 'Description',
          type: 'textarea',
          maxLength: CHARACTER_LIMITS.DESCRIPTION,
          validate: validateText({ label: 'Description', max: CHARACTER_LIMITS.DESCRIPTION }),
          admin: {
            description: `Section overview description (max ${CHARACTER_LIMITS.DESCRIPTION} chars).`,
          },
        },
        {
          name: 'schemes',
          label: 'Curriculum Scheme Cards',
          type: 'array',
          labels: {
            singular: 'Scheme Card',
            plural: 'Scheme Cards',
          },
          admin: {
            description: 'Add, reorder, or customize KTU regulation schemes and documents.',
          },
          fields: [
            {
              name: 'regulationBadge',
              label: 'Regulation Badge',
              type: 'text',
              defaultValue: '• KTU 2024 REGULATION',
              maxLength: 40,
              validate: validateText({ label: 'Regulation Badge', max: 40 }),
              admin: {
                description: 'Regulation pill text (max 40 chars).',
              },
            },
            {
              name: 'title',
              label: 'Scheme Title',
              type: 'text',
              defaultValue: '2024 Scheme',
              maxLength: CHARACTER_LIMITS.CARD_TITLE,
              validate: validateText({ label: 'Scheme Title', max: CHARACTER_LIMITS.CARD_TITLE }),
              admin: {
                description: `Card title (max ${CHARACTER_LIMITS.CARD_TITLE} chars).`,
              },
            },
            {
              name: 'fileInfo',
              label: 'File & Program Information',
              type: 'text',
              defaultValue: 'B.Tech in Computer Science & Engineering (PDF 2.4 MB)',
              maxLength: 60,
              validate: validateText({ label: 'File Info', max: 60 }),
              admin: {
                description: 'Details and file size label (max 60 chars).',
              },
            },
            {
              name: 'downloadUrl',
              label: 'Download Link or Document Path',
              type: 'text',
              defaultValue: '/assets/documents/curriculum-2024.pdf',
              admin: {
                description: 'URL or path to the curriculum scheme PDF.',
              },
            },
          ],
        },
      ],
    },

    /* Section 6: Syllabus */
    {
      name: 'syllabus',
      type: 'group',
      label: 'Program Syllabus Content',
      admin: {
        condition: (data, siblingData) => siblingData?.activeSection === 'syllabus',
        hideGutter: false,
      },
      fields: [
        { name: 'enabled', type: 'checkbox', label: 'Show section', defaultValue: true },
        {
          name: 'eyebrow',
          label: 'Eyebrow Text',
          type: 'text',
          defaultValue: '— SYLLABUS —',
          maxLength: CHARACTER_LIMITS.EYEBROW,
          validate: validateText({ label: 'Eyebrow', max: CHARACTER_LIMITS.EYEBROW }),
          admin: {
            description: `Section category tag (max ${CHARACTER_LIMITS.EYEBROW} chars).`,
          },
        },
        {
          name: 'title',
          label: 'Title',
          type: 'text',
          defaultValue: 'Program Syllabus',
          maxLength: CHARACTER_LIMITS.TITLE,
          validate: validateText({ label: 'Title', max: CHARACTER_LIMITS.TITLE }),
          admin: {
            description: `Section heading (max ${CHARACTER_LIMITS.TITLE} chars).`,
          },
        },
        {
          name: 'description',
          label: 'Description',
          type: 'textarea',
          maxLength: CHARACTER_LIMITS.DESCRIPTION,
          validate: validateText({ label: 'Description', max: CHARACTER_LIMITS.DESCRIPTION }),
          admin: {
            description: `Section overview description (max ${CHARACTER_LIMITS.DESCRIPTION} chars).`,
          },
        },
        {
          name: 'cardBadge',
          label: 'Card Badge Text',
          type: 'text',
          defaultValue: '• APJ ABDUL KALAM TECHNOLOGICAL UNIVERSITY',
          maxLength: 50,
          validate: validateText({ label: 'Card Badge', max: 50 }),
          admin: {
            description: 'Affiliation / authority badge text (max 50 chars).',
          },
        },
        {
          name: 'cardTitle',
          label: 'Card Title',
          type: 'text',
          defaultValue: 'University Prescribed Syllabus',
          maxLength: CHARACTER_LIMITS.CARD_TITLE,
          validate: validateText({ label: 'Card Title', max: CHARACTER_LIMITS.CARD_TITLE }),
          admin: {
            description: `Card title (max ${CHARACTER_LIMITS.CARD_TITLE} chars).`,
          },
        },
        {
          name: 'cardDescription',
          label: 'Card Description',
          type: 'textarea',
          maxLength: CHARACTER_LIMITS.CARD_DESCRIPTION,
          validate: validateText({ label: 'Card Description', max: CHARACTER_LIMITS.CARD_DESCRIPTION }),
          admin: {
            description: `Card description (max ${CHARACTER_LIMITS.CARD_DESCRIPTION} chars).`,
          },
        },
        {
          name: 'downloadButtonText',
          label: 'Download Button Text',
          type: 'text',
          defaultValue: 'Download Complete Syllabus',
          maxLength: CHARACTER_LIMITS.BUTTON,
          validate: validateText({ label: 'Button Text', max: CHARACTER_LIMITS.BUTTON }),
          admin: {
            description: `Button label (max ${CHARACTER_LIMITS.BUTTON} chars).`,
          },
        },
        {
          name: 'downloadUrl',
          label: 'Download URL',
          type: 'text',
          defaultValue: '/assets/documents/syllabus-complete.pdf',
          admin: {
            description: 'URL or path to the complete syllabus PDF.',
          },
        },
      ],
    },

    /* Section 7: Recruiters */
    {
      name: 'recruiters',
      type: 'group',
      label: 'Recruiters Section Content',
      admin: {
        condition: (data, siblingData) => siblingData?.activeSection === 'recruiters',
        hideGutter: false,
      },
      fields: [
        { name: 'enabled', type: 'checkbox', label: 'Show section', defaultValue: true },
        {
          name: 'title',
          label: 'Title',
          type: 'text',
          defaultValue: 'Recruiters',
          maxLength: CHARACTER_LIMITS.TITLE,
          validate: validateText({ label: 'Title', max: CHARACTER_LIMITS.TITLE }),
          admin: {
            description: `Section heading (max ${CHARACTER_LIMITS.TITLE} chars).`,
          },
        },
        {
          name: 'description',
          label: 'Description',
          type: 'textarea',
          maxLength: CHARACTER_LIMITS.DESCRIPTION,
          validate: validateText({ label: 'Description', max: CHARACTER_LIMITS.DESCRIPTION }),
          admin: {
            description: `Section overview description (max ${CHARACTER_LIMITS.DESCRIPTION} chars).`,
          },
        },
        {
          name: 'recruiters',
          label: 'Recruiter Partner Cards',
          type: 'array',
          labels: {
            singular: 'Recruiter Card',
            plural: 'Recruiter Cards',
          },
          admin: {
            description: 'Add or customize placement partner brands for this academic program.',
          },
          fields: [
            {
              name: 'name',
              label: 'Company Name',
              type: 'text',
              maxLength: CHARACTER_LIMITS.CARD_TITLE,
              validate: validateText({ label: 'Company Name', max: CHARACTER_LIMITS.CARD_TITLE }),
              admin: {
                description: `Company name (max ${CHARACTER_LIMITS.CARD_TITLE} chars).`,
              },
            },
            {
              name: 'logo',
              label: 'Company Logo',
              type: 'upload',
              relationTo: 'media',
              admin: {
                description: 'Optional company logo asset from Media collection.',
              },
            },
          ],
        },
      ],
    },

    /* Section 8: Call to Action */
    {
      name: 'cta',
      type: 'group',
      label: 'Call to Action Content',
      admin: {
        condition: (data, siblingData) => siblingData?.activeSection === 'cta',
        hideGutter: false,
      },
      fields: [
        { name: 'enabled', type: 'checkbox', label: 'Show section', defaultValue: true },
        {
          name: 'title',
          label: 'Title',
          type: 'text',
          defaultValue: 'Ready to lead the future?',
          maxLength: CHARACTER_LIMITS.TITLE,
          validate: validateText({ label: 'Title', max: CHARACTER_LIMITS.TITLE }),
          admin: {
            description: `Section heading (max ${CHARACTER_LIMITS.TITLE} chars).`,
          },
        },
        {
          name: 'description',
          label: 'Description',
          type: 'textarea',
          maxLength: CHARACTER_LIMITS.DESCRIPTION,
          validate: validateText({ label: 'Description', max: CHARACTER_LIMITS.DESCRIPTION }),
          admin: {
            description: `Section callout description (max ${CHARACTER_LIMITS.DESCRIPTION} chars).`,
          },
        },
        {
          name: 'buttonText',
          label: 'Button Text',
          type: 'text',
          defaultValue: 'Apply Now',
          maxLength: CHARACTER_LIMITS.BUTTON,
          validate: validateText({ label: 'Button Text', max: CHARACTER_LIMITS.BUTTON }),
          admin: {
            description: `Button label (max ${CHARACTER_LIMITS.BUTTON} chars).`,
          },
        },
        {
          name: 'buttonLink',
          label: 'Button Link',
          type: 'text',
          defaultValue: '/admission',
          admin: {
            description: 'Destination URL (e.g. /admission).',
          },
        },
      ],
    },
  ],
}
