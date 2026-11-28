import type { GroupField } from 'payload'
import { createHeroFields, createActiveSectionField } from '../shared/fields'
import { validateText } from '../shared/validators'
import { principalMessageDefaults } from './defaults'

export const principalMessageFields: GroupField = {
  name: 'principal-message',
  type: 'group',
  label: 'Principal Message Template Fields',
  admin: {
    condition: (data, siblingData) =>
      data?.template === 'principal-message' || siblingData?.template === 'principal-message',
    hideGutter: true,
  },
  fields: [
    createActiveSectionField(),
    // HERO SECTION
    createHeroFields({
      titlePlaceholder: principalMessageDefaults.hero?.title,
      descriptionPlaceholder: principalMessageDefaults.hero?.description,
      imageAltPlaceholder: principalMessageDefaults.hero?.imageAlt,
    }),
    // PROFILE SUMMARY SECTION
    {
      name: 'profileSummary',
      type: 'group',
      label: 'Profile Summary',
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'profileSummary',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show Profile Summary',
          defaultValue: true,
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: 'Profile Image',
          required: true,
        },
        {
          name: 'eyebrow',
          type: 'text',
          label: 'Eyebrow',
          defaultValue: "PRINCIPAL'S DESK",
        },
        {
          name: 'name',
          type: 'text',
          label: 'Name',
          required: true,
        },
        {
          name: 'role',
          type: 'text',
          label: 'Role / Title',
        },
        {
          name: 'qualifications',
          type: 'text',
          label: 'Qualifications',
        },
        {
          name: 'shortDescription',
          type: 'textarea',
          label: 'Short Description',
        },
      ],
    },
    // MESSAGE CONTENT SECTION
    {
      name: 'messageContent',
      type: 'group',
      label: 'Message Content',
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'messageContent',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show Message Content',
          defaultValue: true,
        },
        {
          name: 'title',
          type: 'text',
          label: 'Section Title',
          defaultValue: 'About the Principal',
        },
        {
          name: 'content',
          type: 'richText',
          label: 'Message Content',
        },
      ],
    },
  ],
}
