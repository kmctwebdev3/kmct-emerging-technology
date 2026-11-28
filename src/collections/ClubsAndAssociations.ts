import type { CollectionConfig } from 'payload'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { isAdminOrEditor } from '../access'
import { slugify } from '../lib/slug/slugify'
import { createTrackChangedMediaHook, createTrackDeletedMediaHook } from '../lib/media/media.service'
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate'

export const ClubsAndAssociations: CollectionConfig = {
  slug: 'clubs-and-associations',
  labels: {
    singular: 'Club / Association',
    plural: 'Clubs & Associations',
  },
  admin: {
    group: 'Website & Academics',
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'order', '_status'],
    livePreview: {
      url: ({ data }) => {
        const slug = data?.slug || 'arts-club'
        return `${process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'}/clubs-and-associations/${slug}`
      },
    },
  },
  versions: {
    drafts: true,
    maxPerDoc: 5,
  },
  access: {
    read: () => true,
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdminOrEditor,
  },
  hooks: {
    afterChange: [revalidateAfterChange, createTrackChangedMediaHook('clubs-and-associations')],
    afterDelete: [revalidateAfterDelete, createTrackDeletedMediaHook('clubs-and-associations')],
  },
  fields: [
    {
      name: 'title',
      label: 'Club / Association Name',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      label: 'Slug',
      type: 'text',
      required: true,
      index: true,
      admin: {
        position: 'sidebar',
        description: 'Auto-generated from title if left empty.',
      },
      hooks: {
        beforeValidate: [
          ({ value, data }) => {
            if (value && typeof value === 'string') {
              return slugify(value)
            }
            if (data?.title && typeof data.title === 'string') {
              return slugify(data.title)
            }
            return value
          },
        ],
      },
    },
    {
      name: 'category',
      label: 'Category',
      type: 'select',
      options: [
        { label: 'Cultural & Arts', value: 'cultural' },
        { label: 'Technical & Innovation', value: 'technical' },
        { label: 'Sports & Fitness', value: 'sports' },
        { label: 'Student Welfare & Governance', value: 'welfare' },
        { label: 'Academic & Professional', value: 'academic' },
        { label: 'Social Outreach (NSS / NCC)', value: 'social' },
      ],
      defaultValue: 'cultural',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'order',
      label: 'Display Order',
      type: 'number',
      defaultValue: 0,
      admin: {
        position: 'sidebar',
        description: 'Controls display priority in the grid (e.g. 1, 2, 3).',
      },
    },
    {
      name: 'cardImage',
      label: 'Grid Card Image',
      type: 'upload',
      relationTo: 'media',
      required: true,
      admin: {
        description: 'Image displayed on the main Clubs & Associations grid card.',
      },
    },
    {
      name: 'shortDescription',
      label: 'Card Short Summary',
      type: 'textarea',
      required: true,
      admin: {
        description: 'Brief 1-2 sentence description shown on the grid card.',
      },
    },
    {
      name: 'coverImage',
      label: 'Hero Background Image',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Large cover image used in the details page hero (falls back to Card Image if empty).',
      },
    },
    /* --- Details Page Section 1: Overview --- */
    {
      name: 'overview',
      label: 'Club Overview Section',
      type: 'group',
      fields: [
        {
          name: 'eyebrow',
          label: 'Eyebrow',
          type: 'text',
          admin: {
            placeholder: 'e.g. -ARTS CLUB-',
          },
        },
        {
          name: 'tagline',
          label: 'Tagline / Subtitle',
          type: 'text',
          admin: {
            placeholder: 'e.g. A space to learn, grow and explore',
          },
        },
        {
          name: 'description',
          label: 'Overview Description (Paragraphs)',
          type: 'richText',
          editor: lexicalEditor(),
        },
        {
          name: 'featuredImage',
          label: 'Overview Featured Image',
          type: 'upload',
          relationTo: 'media',
          admin: {
            description: 'Image on the right side of the overview section with decorative accent backdrop (falls back to Card Image).',
          },
        },
      ],
    },
    /* --- Details Page Section 2: Club Activities --- */
    {
      name: 'activities',
      label: 'Club Activities & Events',
      type: 'array',
      labels: {
        singular: 'Activity',
        plural: 'Activities',
      },
      fields: [
        {
          name: 'title',
          label: 'Activity Title',
          type: 'text',
          required: true,
        },
        {
          name: 'subtitle',
          label: 'Subtitle / Track (Optional)',
          type: 'text',
        },
        {
          name: 'image',
          label: 'Activity Photo',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
      ],
    },
    /* --- Details Page Section 3: Faculty In-Charge --- */
    {
      name: 'facultyInCharge',
      label: 'Faculty In-Charge Section',
      type: 'group',
      fields: [
        {
          name: 'eyebrow',
          label: 'Eyebrow',
          type: 'text',
          defaultValue: '-Faculty In-Charge-',
        },
        {
          name: 'heading',
          label: 'Heading',
          type: 'text',
          defaultValue: 'Guide , Mentor , Inspire.',
        },
        {
          name: 'message',
          label: 'Mentorship Message / Description',
          type: 'textarea',
          defaultValue:
            'Our dedicated faculty mentors encourage students to excel in sports while fostering discipline, teamwork, leadership, and personal growth.',
        },
        {
          name: 'name',
          label: 'Faculty Name',
          type: 'text',
          required: true,
          admin: {
            placeholder: 'e.g. Dr. Afeefa K. M.',
          },
        },
        {
          name: 'designation',
          label: 'Designation / Title',
          type: 'text',
          defaultValue: 'Faculty In Charge',
        },
        {
          name: 'email',
          label: 'Contact Email',
          type: 'text',
          admin: {
            placeholder: 'e.g. placement@college.edu',
          },
        },
        {
          name: 'photo',
          label: 'Faculty Portrait Photo',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
      ],
    },
    /* --- Details Page Section 4: Committee PDF Banner --- */
    {
      name: 'committeeDocument',
      label: 'Committee PDF Banner',
      type: 'group',
      fields: [
        {
          name: 'enabled',
          label: 'Show Committee PDF Banner',
          type: 'checkbox',
          defaultValue: true,
        },
        {
          name: 'eyebrow',
          label: 'Eyebrow',
          type: 'text',
          defaultValue: '-COLLEGE STRUCTURE-',
        },
        {
          name: 'title',
          label: 'Document Title',
          type: 'text',
          defaultValue: 'Commitee PDF',
        },
        {
          name: 'pdf',
          label: 'Committee PDF Document',
          type: 'upload',
          relationTo: 'media',
        },
      ],
    },
  ],
}
