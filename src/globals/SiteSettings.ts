import type { GlobalConfig, GlobalAfterChangeHook } from 'payload'
import { isAdminOrEditor } from '../access'
import { createLinkField } from '../lib/links/fields'
import { iconOptions } from '../lib/icons/options'
import { TAGS } from '../lib/cache/tags'
import { revalidateGlobalAfterChange } from '../hooks/revalidate'


const validateAbsoluteUrl = (value: unknown) => {
  if (!value || typeof value !== 'string' || value.trim() === '') return true
  try {
    new URL(value)
    return true
  } catch (_e) {
    return 'Please enter a valid absolute URL (e.g. https://example.com).'
  }
}

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site Settings',
  access: {
    read: isAdminOrEditor,
    update: isAdminOrEditor,
  },
  hooks: {
    afterChange: [revalidateGlobalAfterChange(TAGS.siteSettings)],
  },
  admin: {
    group: 'System & Settings',
    description: 'Central source of truth for site identity, root page, contact information, social profiles, and global actions.',
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Site Identity',
          fields: [
            {
              name: 'siteName',
              label: 'Site Name',
              type: 'text',
              admin: {
                description: 'The canonical website / brand name (e.g. My Website).',
              },
            },
            {
              name: 'logo',
              label: 'Primary Logo',
              type: 'upload',
              relationTo: 'media',
              admin: {
                description: 'Select the primary brand logo asset from Media collection.',
              },
            },
            {
              name: 'favicon',
              label: 'Favicon Asset',
              type: 'upload',
              relationTo: 'media',
              admin: {
                description: 'Select the favicon asset from Media collection.',
              },
            },
          ],
        },
        {
          label: 'Website',
          fields: [
            {
              name: 'rootPage',
              label: 'Website Root Page',
              type: 'relationship',
              relationTo: 'pages',
              admin: {
                description: 'This Page is rendered at the website root URL (/). Must be a published page.',
              },
            },
          ],
        },
        {
          label: 'Contact',
          fields: [
            {
              name: 'contact',
              label: 'Contact Information',
              type: 'group',
              fields: [
                {
                  name: 'email',
                  label: 'General Contact Email',
                  type: 'email',
                  admin: {
                    description: 'Primary public contact email address.',
                  },
                },
                {
                  name: 'phone',
                  label: 'Contact Phone Number',
                  type: 'text',
                  admin: {
                    description: 'Primary contact phone number.',
                  },
                },
                {
                  name: 'address',
                  label: 'Physical Address',
                  type: 'textarea',
                  admin: {
                    description: 'Physical campus/office address.',
                  },
                },
                {
                  name: 'website',
                  label: 'Website URL',
                  type: 'text',
                  admin: {
                    description: 'Main website URL.',
                  },
                },
                {
                  name: 'virtualTourUrl',
                  label: '360° Virtual Tour URL',
                  type: 'text',
                  validate: validateAbsoluteUrl,
                  admin: {
                    description: 'Main URL for the 360° Campus Virtual Tour (e.g. Matterport, Google 360, or campus virtual tour).',
                  },
                },
              ],
            },
          ],
        },
        {
          label: 'Social',
          fields: [
            {
              name: 'socialProfiles',
              label: 'Social Media Profiles',
              type: 'group',
              fields: [
                {
                  name: 'facebook',
                  label: 'Facebook Profile URL',
                  type: 'text',
                  validate: validateAbsoluteUrl,
                },
                {
                  name: 'instagram',
                  label: 'Instagram Profile URL',
                  type: 'text',
                  validate: validateAbsoluteUrl,
                },
                {
                  name: 'linkedin',
                  label: 'LinkedIn Profile URL',
                  type: 'text',
                  validate: validateAbsoluteUrl,
                },
                {
                  name: 'twitter',
                  label: 'X / Twitter Profile URL',
                  type: 'text',
                  validate: validateAbsoluteUrl,
                },
                {
                  name: 'youtube',
                  label: 'YouTube Channel URL',
                  type: 'text',
                  validate: validateAbsoluteUrl,
                },
              ],
            },
          ],
        },
        {
          label: 'Global Actions',
          fields: [
            {
              name: 'globalActions',
              label: 'Global Actions',
              type: 'group',
              fields: [
                {
                  name: 'primaryCTA',
                  label: 'Primary Global CTA Button',
                  type: 'group',
                  fields: [
                    {
                      name: 'enabled',
                      label: 'Enable Primary CTA',
                      type: 'checkbox',
                      defaultValue: false,
                    },
                    {
                      name: 'label',
                      label: 'Button Label',
                      type: 'text',
                      admin: {
                        description: 'Text displayed on primary CTA (e.g. "Apply Now").',
                      },
                    },
                    createLinkField({
                      name: 'link',
                      label: 'CTA Link Destination',
                    }),
                  ],
                },
                {
                  name: 'floatingActions',
                  label: 'Floating Actions',
                  type: 'array',
                  admin: {
                    description: 'Floating action buttons displayed site-wide (e.g. WhatsApp, Call Us).',
                  },
                  fields: [
                    {
                      name: 'enabled',
                      label: 'Enabled',
                      type: 'checkbox',
                      defaultValue: true,
                    },
                    {
                      name: 'label',
                      label: 'Action Label',
                      type: 'text',
                    },
                    {
                      name: 'icon',
                      label: 'Semantic Icon',
                      type: 'select',
                      options: [...iconOptions],
                    },
                    createLinkField({
                      name: 'link',
                      label: 'Action Destination',
                    }),
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
