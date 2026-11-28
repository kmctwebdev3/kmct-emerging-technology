import type { GroupField } from 'payload'
import { createHeroFields, createActiveSectionField } from '../shared/fields'
import { validateText } from '../shared/validators'
import { governingBodyDefaults } from './defaults'

export const governingBodyFields: GroupField = {
  name: 'governing-body',
  type: 'group',
  label: 'Governing Body Template Fields',
  admin: {
    condition: (data, siblingData) =>
      data?.template === 'governing-body' || siblingData?.template === 'governing-body',
    hideGutter: true,
  },
  fields: [
    createActiveSectionField(),
    createHeroFields({
      titlePlaceholder: governingBodyDefaults.hero?.title,
      descriptionPlaceholder: governingBodyDefaults.hero?.description,
      imageAltPlaceholder: governingBodyDefaults.hero?.imageAlt,
    }),
    {
      name: 'members',
      type: 'group',
      label: 'Members Section Content',
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'members',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show Members Section',
        },
        {
          name: 'heading',
          type: 'text',
          label: 'Section Heading',
          maxLength: 100,
          validate: validateText({ label: 'Heading', min: 3, max: 100 }),
          admin: {
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Section Description',
          maxLength: 600,
          validate: validateText({ label: 'Description', min: 10, max: 600 }),
          admin: {
            components: { Field: '@/admin/components/Fields/TextareaWithCounter#TextareaWithCounter' },
          },
        },
        {
          name: 'members',
          type: 'array',
          label: 'Members List',
          labels: {
            singular: 'Member',
            plural: 'Members',
          },
          fields: [
            {
              name: 'image',
              type: 'upload',
              relationTo: 'media',
              label: 'Member Photo',
            },
            {
              name: 'imageAlt',
              type: 'text',
              label: 'Image Alt Text',
              maxLength: 100,
            },
            {
              name: 'name',
              type: 'text',
              label: 'Name',
              required: true,
              maxLength: 20,
              validate: validateText({ label: 'Name', required: true, min: 3, max: 20 }),
              admin: {
                components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
              },
            },
            {
              name: 'role',
              type: 'text',
              label: 'Role / Title',
              required: true,
              maxLength: 30,
              validate: validateText({ label: 'Role / Title', required: true, min: 3, max: 30 }),
              admin: {
                components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
              },
            },
          ],
        },
      ],
    },
  ],
}
