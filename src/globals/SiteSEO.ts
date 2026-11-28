import type { GlobalConfig, GlobalAfterChangeHook } from 'payload'
import { isAdminOrEditor } from '../access'
import { TAGS } from '../lib/cache/tags'
import { revalidatePath, revalidateTag } from 'next/cache'
import { logger } from '../lib/logger'

const validateAbsoluteUrl = (value: unknown) => {
  if (!value || typeof value !== 'string' || value.trim() === '') return true
  try {
    const parsed = new URL(value)
    if (!parsed.protocol.startsWith('http')) {
      return 'Please enter a valid HTTP/HTTPS URL (e.g. https://kiic.kmct.edu.in).'
    }
    return true
  } catch (_e) {
    return 'Please enter a valid absolute URL (e.g. https://kiic.kmct.edu.in).'
  }
}

const revalidateSiteSEO: GlobalAfterChangeHook = async () => {
  try {
    ; (revalidateTag as any)(TAGS.seo)
      ; (revalidateTag as any)(TAGS.sitemap)
      ; (revalidatePath as any)('/', 'layout')
  } catch (error) {
    logger.warn('[Revalidation Warning] Unable to revalidate site-seo/sitemap tags', {
      event: 'revalidate_site_seo_warning',
      tags: [TAGS.seo, TAGS.sitemap],
      errorMsg: (error as Error).message,
    })
  }
}

export const SiteSEO: GlobalConfig = {
  slug: 'site-seo',
  label: 'Site SEO',
  access: {
    read: isAdminOrEditor,
    update: isAdminOrEditor,
  },
  hooks: {
    afterChange: [revalidateSiteSEO],
  },
  admin: {
    group: 'System & Settings',
    description: 'Central configuration for site-wide SEO defaults, social sharing assets, search engine indexing, robots, sitemap, and search verification.',
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'SEO Defaults',
          fields: [
            {
              name: 'defaultMetaTitle',
              label: 'Default Meta Title',
              type: 'text',
              admin: {
                description: 'Fallback search engine title if a page has no specific SEO title.',
              },
            },
            {
              name: 'defaultMetaDescription',
              label: 'Default Meta Description',
              type: 'textarea',
              admin: {
                description: 'Fallback meta description used across the site when a page description is missing.',
              },
            },
            {
              name: 'canonicalOrigin',
              label: 'Canonical Site Origin URL',
              type: 'text',
              validate: validateAbsoluteUrl,
              admin: {
                description: 'Optional administrative override for production canonical base URL (e.g. https://kiic.kmct.edu.in). If left empty, deployment server URL is used.',
              },
            },
          ],
        },
        {
          label: 'Social Sharing',
          fields: [
            {
              name: 'defaultSocialImage',
              label: 'Default Social Sharing Image (OG Image)',
              type: 'upload',
              relationTo: 'media',
              admin: {
                description: 'Fallback social sharing image (1200x630px recommended). Used if page has no custom social image.',
              },
            },
            {
              name: 'defaultSocialTitle',
              label: 'Default Social Sharing Title',
              type: 'text',
              admin: {
                description: 'Fallback title for social media cards (Facebook, LinkedIn, X).',
              },
            },
            {
              name: 'defaultSocialDescription',
              label: 'Default Social Sharing Description',
              type: 'textarea',
              admin: {
                description: 'Fallback description for social media cards.',
              },
            },
          ],
        },
        {
          label: 'Search Engines',
          fields: [
            {
              name: 'allowIndexing',
              label: 'Allow Search Engine Indexing (Site-Wide)',
              type: 'checkbox',
              defaultValue: true,
              admin: {
                description: 'Uncheck ONLY if you want to prevent search engines from indexing the site globally.',
              },
            },
            {
              name: 'noFollow',
              label: 'Default No Follow',
              type: 'checkbox',
              defaultValue: false,
            },
            {
              name: 'noArchive',
              label: 'Default No Archive',
              type: 'checkbox',
              defaultValue: false,
            },
            {
              name: 'noSnippet',
              label: 'Default No Snippet',
              type: 'checkbox',
              defaultValue: false,
            },
            {
              name: 'noImageIndex',
              label: 'Default No Image Index',
              type: 'checkbox',
              defaultValue: false,
            },
          ],
        },
        {
          label: 'Robots',
          fields: [
            {
              name: 'autoGenerate',
              label: 'Automatically Generate Robots.txt Rules',
              type: 'checkbox',
              defaultValue: true,
              admin: {
                description: 'Automatically managed by the system. Includes public pages, blocks admin/api/preview routes, and points to /sitemap.xml.',
              },
            },
          ],
        },
        {
          label: 'Sitemap',
          fields: [
            {
              name: 'enabled',
              label: 'Enable Sitemap.xml Generation',
              type: 'checkbox',
              defaultValue: true,
            },
          ],
        },
        {
          label: 'Verification',
          fields: [
            {
              name: 'googleVerification',
              label: 'Google Search Console Verification Code',
              type: 'text',
              admin: {
                description: 'Enter only the Google site verification meta token string (e.g. google123456789).',
              },
            },
            {
              name: 'bingVerification',
              label: 'Bing Webmaster Tools Verification Code',
              type: 'text',
              admin: {
                description: 'Enter only the Bing site verification meta token string.',
              },
            },
          ],
        },
        {
          label: 'Structured Data',
          fields: [
            {
              name: 'enableOrganizationSchema',
              label: 'Enable Automatic Organization JSON-LD Schema',
              type: 'checkbox',
              defaultValue: true,
              admin: {
                description: 'Automatically inject Organization structured data using identity from Site Settings.',
              },
            },
          ],
        },
      ],
    },
  ],
}
