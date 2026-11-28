import type { GroupField } from 'payload'
import { validateText, validateUrlOrPath } from '../shared/validators'

/**
 * Payload CMS editable field schema for NssTemplate.
 * Mirrors the IIC architectural pattern with character limits and counter components.
 */
export const nssFields: GroupField = {
  name: 'nss',
  type: 'group',
  label: 'NSS Template Overrides',
  admin: {
    condition: (data, siblingData) =>
      data?.template === 'nss' || siblingData?.template === 'nss',
    description: 'Leave fields empty to inherit developer defaults.',
    hideGutter: true,
  },
  fields: [
    {
      name: 'activeSection',
      type: 'text',
      defaultValue: 'hero',
      admin: {
        components: {
          Field: '/admin/components/SectionNavigator/SectionNavigator#SectionNavigator',
        },
      },
    },

    /* 1. Hero Section */
    {
      name: 'hero',
      type: 'group',
      label: 'Hero Section Content',
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'hero',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show section',
          admin: {
            description: 'Uncheck to explicitly hide the Hero section on this page.',
          },
        },
        {
          name: 'title',
          label: 'Hero Title',
          type: 'text',
          maxLength: 120,
          validate: validateText({ label: 'Hero Title', min: 2, max: 120 }),
          admin: {
            placeholder: 'NSS',
            description: 'Main heading for the National Service Scheme (NSS) page hero.',
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
        {
          name: 'description',
          label: 'Hero Description',
          type: 'textarea',
          maxLength: 500,
          validate: validateText({ label: 'Hero Description', min: 10, max: 500 }),
          admin: {
            components: {
              Field: '@/admin/components/Fields/TextareaWithCounter#TextareaWithCounter',
            },
            description: 'Introductory description of NSS initiatives, youth leadership, and community service.',
          },
        },
        {
          name: 'backgroundImage',
          type: 'upload',
          relationTo: 'media',
          label: 'Hero Background Image',
          admin: {
            description: 'Background image representing NSS activities, volunteers, or community work.',
          },
        },
        {
          name: 'imageAlt',
          label: 'Background Image Alt Text',
          type: 'text',
          maxLength: 120,
          validate: validateText({ label: 'Image Alt Text', max: 120 }),
          admin: {
            placeholder: 'NSS Volunteers KMCT College of Engineering',
            description: 'Accessible description of the hero cover image.',
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
      ],
    },

    /* 2. Overview Section */
    {
      name: 'overview',
      type: 'group',
      label: 'NSS Overview Content',
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'overview',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show section',
          defaultValue: true,
          admin: {
            description: 'Uncheck to explicitly hide the NSS Overview section.',
          },
        },
        {
          name: 'eyebrow',
          label: 'Section Eyebrow',
          type: 'text',
          defaultValue: 'ABOUT NSS',
          maxLength: 80,
          validate: validateText({ label: 'Eyebrow', max: 80 }),
          admin: {
            placeholder: 'ABOUT NSS',
            description: 'Small uppercase subtitle tag above the main heading.',
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
        {
          name: 'title',
          label: 'Section Title',
          type: 'text',
          defaultValue: 'A platform for innovation and student–led problem solving',
          maxLength: 140,
          validate: validateText({ label: 'Section Title', min: 3, max: 140 }),
          admin: {
            placeholder: 'A platform for innovation and student–led problem solving',
            description: 'Main heading for the NSS Overview section.',
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
        {
          name: 'description',
          label: 'Section Narrative (Separate paragraphs with an empty line)',
          type: 'textarea',
          maxLength: 1500,
          validate: validateText({ label: 'Section Narrative', max: 1500 }),
          admin: {
            components: {
              Field: '@/admin/components/Fields/TextareaWithCounter#TextareaWithCounter',
            },
            description:
              'Main overview text describing NSS activities and community service. Paragraphs separated by blank lines will render cleanly.',
          },
        },
        {
          name: 'unitBadge',
          label: 'Unit Badge Tag (e.g. NSS Unit 710)',
          type: 'text',
          defaultValue: 'NSS Unit 710',
          maxLength: 60,
          validate: validateText({ label: 'Unit Badge Tag', max: 60 }),
          admin: {
            placeholder: 'NSS Unit 710',
            description: 'Unit badge tag displayed on the featured photo.',
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: 'Featured Photo',
          admin: {
            description: 'High-quality photograph of NSS community outreach or camp activities.',
          },
        },
        {
          name: 'imageAlt',
          label: 'Featured Photo Alt Text',
          type: 'text',
          maxLength: 120,
          validate: validateText({ label: 'Image Alt Text', max: 120 }),
          admin: {
            placeholder: 'NSS Medical and Community Outreach Camp',
            description: 'Descriptive alt text for the featured photo.',
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
      ],
    },

    /* 3. Motto Section */
    {
      name: 'motto',
      type: 'group',
      label: 'Our Motto Section',
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'motto',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show section',
          defaultValue: true,
          admin: {
            description: 'Uncheck to explicitly hide the Our Motto section.',
          },
        },
        {
          name: 'eyebrow',
          label: 'Section Eyebrow',
          type: 'text',
          defaultValue: 'OUR MOTTO',
          maxLength: 80,
          validate: validateText({ label: 'Eyebrow', max: 80 }),
          admin: {
            placeholder: 'OUR MOTTO',
            description: 'Small uppercase tag above the motto heading.',
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
        {
          name: 'title',
          label: 'Motto Title',
          type: 'text',
          defaultValue: 'NOT ME, BUT YOU',
          maxLength: 120,
          validate: validateText({ label: 'Motto Title', min: 2, max: 120 }),
          admin: {
            placeholder: 'NOT ME, BUT YOU',
            description: 'Main motto heading phrase.',
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
        {
          name: 'subtitle',
          label: 'Subtitle / Tagline',
          type: 'text',
          defaultValue: 'NSS — Service to the society for development and social equality',
          maxLength: 160,
          validate: validateText({ label: 'Subtitle', max: 160 }),
          admin: {
            placeholder: 'NSS — Service to the society for development and social equality',
            description: 'Tagline or subtitle displayed beneath the motto title.',
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
      ],
    },

    /* 4. Programme Officers Section */
    {
      name: 'programmeOfficers',
      type: 'group',
      label: 'Programme Officers Content',
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'programmeOfficers',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show section',
          defaultValue: true,
          admin: {
            description: 'Uncheck to explicitly hide the Programme Officers section.',
          },
        },
        {
          name: 'eyebrow',
          label: 'Section Eyebrow',
          type: 'text',
          defaultValue: 'PROGRAMME OFFICER',
          maxLength: 80,
          validate: validateText({ label: 'Eyebrow', max: 80 }),
          admin: {
            placeholder: 'PROGRAMME OFFICER',
            description: 'Small uppercase tag above the heading.',
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
        {
          name: 'title',
          label: 'Section Title',
          type: 'text',
          defaultValue: 'Programme Officer',
          maxLength: 120,
          validate: validateText({ label: 'Section Title', min: 2, max: 120 }),
          admin: {
            placeholder: 'Programme Officer',
            description: 'Main heading for the Programme Officers section.',
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
        {
          name: 'subtitle',
          label: 'Subtitle / Role Tagline',
          type: 'text',
          defaultValue: 'Programme Officer, NSS Unit 710',
          maxLength: 140,
          validate: validateText({ label: 'Subtitle', max: 140 }),
          admin: {
            placeholder: 'Programme Officer, NSS Unit 710',
            description: 'Subtitle or unit designation.',
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
        {
          name: 'description',
          label: 'Officer Narrative / Description',
          type: 'textarea',
          maxLength: 800,
          validate: validateText({ label: 'Description', max: 800 }),
          admin: {
            components: {
              Field: '@/admin/components/Fields/TextareaWithCounter#TextareaWithCounter',
            },
            description: 'Introductory bio or narrative about the Programme Officer and unit guidance.',
          },
        },
        {
          name: 'officers',
          type: 'array',
          label: 'Officers List',
          minRows: 1,
          maxRows: 6,
          labels: {
            singular: 'Officer',
            plural: 'Officers',
          },
          fields: [
            {
              name: 'name',
              type: 'text',
              label: 'Officer Name',
              required: true,
              maxLength: 100,
              validate: validateText({ label: 'Officer Name', min: 2, max: 100, required: true }),
              admin: {
                placeholder: 'Mr. Athul A. R.',
                description: 'Full name and title of the officer.',
                components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
              },
            },
            {
              name: 'role',
              type: 'text',
              label: 'Designation / Role',
              required: true,
              maxLength: 100,
              validate: validateText({ label: 'Role', min: 2, max: 100, required: true }),
              admin: {
                placeholder: 'PROGRAMME OFFICER',
                description: 'Designation or role in NSS.',
                components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
              },
            },
            {
              name: 'image',
              type: 'upload',
              relationTo: 'media',
              label: 'Photo',
              admin: {
                description: 'High-quality portrait photo of the officer.',
              },
            },
            {
              name: 'imageAlt',
              type: 'text',
              label: 'Photo Alt Text',
              maxLength: 120,
              validate: validateText({ label: 'Image Alt Text', max: 120 }),
              admin: {
                placeholder: 'Mr. Athul A. R. - Programme Officer',
                description: 'Accessible description of the officer photo.',
                components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
              },
            },
          ],
        },
      ],
    },

    /* 5. Committee Table */
    {
      name: 'committee',
      type: 'group',
      label: 'Committee Table Content',
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'committee',
        hideGutter: false,
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show section',
          defaultValue: true,
          admin: {
            description: 'Uncheck to explicitly hide the Committee Table section.',
          },
        },
        {
          name: 'eyebrow',
          label: 'Section Eyebrow',
          type: 'text',
          defaultValue: 'OBJECTIVES',
          maxLength: 80,
          validate: validateText({ label: 'Eyebrow', max: 80 }),
          admin: {
            placeholder: 'OBJECTIVES',
            description: 'Small uppercase tag above the committee table.',
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
        {
          name: 'title',
          label: 'Section Title',
          type: 'text',
          defaultValue: 'Committee Table',
          maxLength: 120,
          validate: validateText({ label: 'Section Title', min: 2, max: 120 }),
          admin: {
            placeholder: 'Committee Table',
            description: 'Main heading for the Committee Table section.',
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
        {
          name: 'members',
          type: 'array',
          label: 'Committee Members',
          minRows: 1,
          maxRows: 30,
          labels: {
            singular: 'Committee Member',
            plural: 'Committee Members',
          },
          fields: [
            {
              name: 'slNo',
              type: 'text',
              label: 'Sl No',
              maxLength: 10,
              admin: {
                placeholder: '01',
                components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
              },
            },
            {
              name: 'name',
              type: 'text',
              label: 'Member Name',
              required: true,
              maxLength: 100,
              validate: validateText({ label: 'Member Name', min: 2, max: 100, required: true }),
              admin: {
                placeholder: 'Mr. Athul A. R.',
                description: 'Full name of the committee member.',
                components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
              },
            },
            {
              name: 'designation',
              type: 'text',
              label: 'Designation',
              required: true,
              maxLength: 100,
              validate: validateText({ label: 'Designation', min: 2, max: 100, required: true }),
              admin: {
                placeholder: 'Programme Officer',
                description: 'Academic or institutional designation.',
                components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
              },
            },
            {
              name: 'role',
              type: 'text',
              label: 'Role / Committee Capacity',
              required: true,
              maxLength: 100,
              validate: validateText({ label: 'Role', min: 2, max: 100, required: true }),
              admin: {
                placeholder: 'Unit Coordinator',
                description: 'Role or responsibility within the committee.',
                components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
              },
            },
          ],
        },
      ],
    },

    /* 6. Events Section */
    {
      name: 'events',
      type: 'group',
      label: 'News and Events Content',
      admin: {
        condition: (_, siblingData) => siblingData?.activeSection === 'events',
        hideGutter: false,
        description:
          'Events displayed here are automatically populated from the News & Events collection tagged with NSS. To manage events, use the News & Events collection in the sidebar.',
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Show section',
          defaultValue: true,
          admin: {
            description: 'Uncheck to explicitly hide the Events section.',
          },
        },
        {
          name: 'eyebrow',
          label: 'Section Eyebrow',
          type: 'text',
          defaultValue: 'NEWS AND EVENTS',
          maxLength: 60,
          validate: validateText({ label: 'Eyebrow', max: 60 }),
          admin: {
            placeholder: 'NEWS AND EVENTS',
            description: 'Small uppercase tag above the events heading.',
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
        {
          name: 'title',
          label: 'Section Title',
          type: 'text',
          defaultValue: 'Latest from NSS',
          maxLength: 120,
          validate: validateText({ label: 'Section Title', min: 3, max: 120 }),
          admin: {
            placeholder: 'Latest from NSS',
            description: 'Main heading for the events carousel.',
            components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
          },
        },
        {
          name: 'viewAllLink',
          label: 'View All Events Link',
          type: 'group',
          fields: [
            {
              name: 'label',
              label: 'Link Text',
              type: 'text',
              defaultValue: 'View all',
              maxLength: 30,
              validate: validateText({ label: 'Link Text', max: 30 }),
              admin: {
                placeholder: 'View all',
                components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
              },
            },
            {
              name: 'href',
              label: 'Link URL',
              type: 'text',
              defaultValue: '/news-and-events',
              validate: validateUrlOrPath(),
            },
          ],
        },
        {
          name: 'pinnedEvents',
          label: 'Curated / Pinned Events (Optional)',
          type: 'relationship',
          relationTo: 'news-and-events',
          hasMany: true,
          maxRows: 8,
          admin: {
            description:
              'Leave empty to automatically display latest events tagged with NSS. Or select specific events to pin them in custom order.',
          },
        },
        {
          name: 'eventsPreview',
          type: 'ui',
          admin: {
            components: {
              Field: '@/admin/components/EventsShortcut/LinkedEventsPreview#LinkedEventsPreview',
            },
          },
        },
      ],
    },
  ],
}
