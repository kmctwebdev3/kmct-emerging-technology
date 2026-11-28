import type { GroupField } from 'payload'
import { createHeroFields, createActiveSectionField } from '../shared/fields'
import { validateText } from '../shared/validators'
import { committeesAndCellsDefaults } from './defaults'

/**
 * Payload CMS editable field schema for CommitteesAndCellsTemplate.
 * Mirrors the Department/MoU architectural pattern.
 */
export const committeesAndCellsFields: GroupField = {
  name: 'committees-and-cells',
  type: 'group',
  label: 'Committees & Cells Template Overrides',
  admin: {
    condition: (data, siblingData) =>
      data?.template === 'committees-and-cells' ||
      siblingData?.template === 'committees-and-cells',
    description: 'Leave fields empty to inherit developer defaults.',
    hideGutter: true,
  },
  fields: [
    // Dedicated Section Drill-down Navigation Controller
    createActiveSectionField(),

    /* 1. Hero Section */
    createHeroFields({
      titlePlaceholder: committeesAndCellsDefaults.hero?.title,
      descriptionPlaceholder: committeesAndCellsDefaults.hero?.description,
      imageAltPlaceholder: committeesAndCellsDefaults.hero?.imageAlt,
    }),

    /* 2. Committees & Cells Directory */
    {
      name: 'committeesList',
      type: 'group',
      label: 'Committees & Cells Directory Content',
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'committeesList',
        hideGutter: false,
        description:
          'Section heading and intro text. Individual committees and member rosters are managed in the "Committees & Cells" collection under Website & Academics.',
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show section',
          admin: {
            description: 'Uncheck to explicitly hide the Committees Directory section.',
          },
        },
        {
          name: 'eyebrow',
          label: 'Section Eyebrow',
          type: 'text',
          maxLength: 80,
          admin: {
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
        {
          name: 'title',
          label: 'Section Title',
          type: 'text',
          maxLength: 120,
          admin: {
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
        {
          name: 'description',
          label: 'Section Description',
          type: 'textarea',
          maxLength: 400,
          admin: {
            components: {
              Field: '@/admin/components/Fields/TextareaWithCounter#TextareaWithCounter',
            },
          },
        },
      ],
    },
  ],
}
