import type { CollectionConfig } from 'payload'
import { isAdminOrEditor } from '../access'
import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate'
import { templates, templateSelectOptions, templateFields } from '../template/registry'

import { slugify } from '../lib/slug/slugify'
import { isReservedSlug } from '../lib/slug/reservedSlugs'
import { createSEOFields } from '../lib/seo/fields'

import { ROUTE_NAMESPACES, resolvePageUrl } from '../lib/routes/namespaces'
import { createTrackChangedMediaHook, createTrackDeletedMediaHook } from '../lib/media/media.service'
import { CHARACTER_LIMITS } from '../lib/constants/limits'
import { validateText } from '../template/shared/validators'



const validatePageSlug = async (value: unknown, options: any) => {
  if (typeof value !== 'string' || !value.trim()) {
    return 'Page slug is required.'
  }

  const rawSlug = value.trim()
  if (rawSlug.includes('/')) {
    return 'Slug must contain only one URL segment and cannot contain \'/\'.'
  }

  const normalizedSlug = slugify(rawSlug)
  if (!normalizedSlug) {
    return 'Please enter a valid URL slug segment.'
  }

  if (isReservedSlug(normalizedSlug)) {
    return `"${normalizedSlug}" is a reserved system route and cannot be used as a page slug.`
  }

  const req = options?.req
  if (req?.payload) {
    const currentId = options?.id || options?.data?.id
    const ns = options?.siblingData?.urlNamespace || options?.doc?.urlNamespace || 'none'
    const cleanNs = ns && ns !== 'none' ? ns : null

    try {
      const whereCondition: any = {
        and: [
          { slug: { equals: normalizedSlug } },
          cleanNs
            ? { urlNamespace: { equals: cleanNs } }
            : { or: [{ urlNamespace: { equals: 'none' } }, { urlNamespace: { exists: false } }] },
          currentId ? { id: { not_equals: currentId } } : {},
        ],
      }

      const duplicateCurrent = await req.payload.find({
        collection: 'pages',
        where: whereCondition,
        limit: 1,
        depth: 0,
        req,
      })

      if (duplicateCurrent.docs.length > 0) {
        const fullUrl = cleanNs ? `/${cleanNs}/${normalizedSlug}` : `/${normalizedSlug}`
        return `The public URL "${fullUrl}" is already in use by another page.`
      }
    } catch (_err) {
      // Query error fallback
    }
  }

  return true
}

const handlePageSlugLifecycle = async ({ data, operation, originalDoc }: any) => {
  if (!data) return data

  if (operation === 'create') {
    let rawInput = data.slug && typeof data.slug === 'string' && data.slug.trim()
      ? data.slug.trim()
      : data.title && typeof data.title === 'string' && data.title.trim()
        ? data.title.trim()
        : 'page'

    if (rawInput.includes('/')) {
      rawInput = rawInput.split('/').pop() || rawInput
    }

    data.slug = slugify(rawInput) || 'page'
  } else if (operation === 'update' && originalDoc) {
    const oldSlug = originalDoc.slug
    let proposedSlug = data.slug && typeof data.slug === 'string' ? data.slug.trim() : undefined

    if (proposedSlug) {
      if (proposedSlug.includes('/')) {
        proposedSlug = proposedSlug.split('/').pop() || proposedSlug
      }
      data.slug = slugify(proposedSlug)
    } else {
      data.slug = oldSlug
    }
  }

  return data
}

export const preventRootPageDeletion = async ({ req, id }: any) => {
  try {
    const siteSettings = await (req.payload.findGlobal as any)({
      slug: 'site-settings',
      depth: 0,
      req,
    })
    const rootPageId =
      typeof siteSettings?.rootPage === 'object'
        ? siteSettings?.rootPage?.id
        : siteSettings?.rootPage

    if (rootPageId && String(rootPageId) === String(id)) {
      throw new Error(
        'Cannot delete this Page because it is currently configured as the website root page. Select another root page in Site Settings first.',
      )
    }
  } catch (err: any) {
    if (err.message && err.message.includes('website root page')) {
      throw err
    }
  }
}

export const preventChildPageDeletion = async ({ req, id }: any) => {
  if (!id || !req?.payload) return

  try {
    const children = await req.payload.find({
      collection: 'pages',
      where: {
        parentPage: { equals: id },
      },
      limit: 1,
      depth: 0,
      req,
    })

    if (children && children.docs && children.docs.length > 0) {
      throw new Error(
        'Cannot delete this page because it has child pages. Move or remove the child pages before deleting it.',
      )
    }
  } catch (err: any) {
    if (err.message && err.message.includes('has child pages')) {
      throw err
    }
  }
}

export const validatePageType = (value: unknown, options: any) => {
  if (typeof value !== 'string' || !value) {
    return 'Page Type is required.'
  }

  const currentId = options?.id || options?.data?.id
  const originalType =
    options?.siblingData?.pageType || options?.doc?.pageType || options?.originalDoc?.pageType

  if (currentId && originalType && value !== originalType) {
    return `Page Type cannot be changed after creation (current type: "${originalType}"). To use a different Page Type, duplicate this page and select the desired type.`
  }

  return true
}

export const validateTemplate = (value: unknown, options: any) => {
  const currentId = options?.id || options?.data?.id
  const originalTemplate =
    options?.siblingData?.template || options?.doc?.template || options?.originalDoc?.template

  if (currentId && originalTemplate && value && value !== originalTemplate) {
    return `Page Template cannot be changed after creation (current template: "${originalTemplate}"). To use a different template, duplicate this page and select the desired template.`
  }

  return true
}

export const validateParentPage = async (value: unknown, options: any) => {
  if (!value) return true

  const parentId = typeof value === 'object' && value !== null ? String((value as any).id) : String(value)
  if (!parentId) return true

  const currentId = options?.id || options?.data?.id
  if (!currentId) return true

  if (String(parentId) === String(currentId)) {
    return 'A page cannot select itself as its parent.'
  }

  // Fast check: if parent is unchanged during update, return early
  const originalParent = options?.siblingData?.parentPage || options?.doc?.parentPage
  const originalParentId =
    typeof originalParent === 'object' && originalParent !== null
      ? String(originalParent.id)
      : originalParent
        ? String(originalParent)
        : null

  if (originalParentId && originalParentId === parentId) {
    return true
  }

  // Trace parent chain up to max depth of 10
  const req = options?.req
  if (req?.payload) {
    let currParentId: string | null = parentId
    let depth = 0
    const MAX_DEPTH = 10

    while (currParentId && depth < MAX_DEPTH) {
      if (String(currParentId) === String(currentId)) {
        return 'Cannot set parent page as it creates a circular page hierarchy.'
      }

      depth++
      try {
        const parentDoc: any = await req.payload.findByID({
          collection: 'pages',
          id: currParentId,
          disableErrors: true,
          depth: 0,
          req,
          select: {
            parentPage: true,
          },
        })

        if (!parentDoc || !parentDoc.parentPage) {
          break
        }

        currParentId =
          typeof parentDoc.parentPage === 'object' && parentDoc.parentPage !== null
            ? String((parentDoc.parentPage as any).id)
            : String(parentDoc.parentPage)
      } catch (_err) {
        break
      }
    }
  }

  return true
}

const TEMPLATE_FIELD_NAMES = Object.values(templates).map(
  (t: any) => t.fields?.name || t.key,
)

const TEMPLATE_TO_FIELD: Record<string, string> = Object.entries(templates).reduce(
  (acc, [key, tpl]: [string, any]) => {
    acc[key] = tpl.fields?.name || key
    return acc
  },
  {} as Record<string, string>,
)

export const sanitizeUnusedTemplateFields = (data: Record<string, any>) => {
  if (!data) return data

  const selectedTemplate = data.pageType === 'template' ? data.template : null
  const activeField =
    selectedTemplate && selectedTemplate in TEMPLATE_TO_FIELD
      ? TEMPLATE_TO_FIELD[selectedTemplate]
      : null

  for (const fieldName of TEMPLATE_FIELD_NAMES) {
    if (fieldName !== activeField) {
      delete data[fieldName]
    }
  }

  if (data.pageType === 'template') {
    delete data.layout
  }

  return data
}

export const Pages: CollectionConfig = {
  slug: 'pages',
  indexes: [
    {
      fields: ['urlNamespace', 'slug'],
      unique: true,
    },
    {
      fields: ['urlNamespace', 'slug', '_status'],
    },
    {
      fields: ['template', '_status'],
    },
  ],
  admin: {
    group: 'Website & Academics',
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'pageType', 'template', '_status', 'updatedAt'],
    livePreview: {
      url: ({ data }) => {
        const canonicalPath = resolvePageUrl({ urlNamespace: data.urlNamespace, slug: data.slug })
        const targetSlug = canonicalPath === '/' ? 'home' : canonicalPath.replace(/^\/+/, '')
        return `${process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'}/preview?slug=${targetSlug}`
      },
    },
  },
  versions: {
    drafts: true,
    maxPerDoc: 10,
  },
  access: {
    read: () => true,
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdminOrEditor,
  },

  hooks: {
    beforeDelete: [preventRootPageDeletion, preventChildPageDeletion],
    afterChange: [revalidateAfterChange, createTrackChangedMediaHook('pages')],
    afterDelete: [revalidateAfterDelete, createTrackDeletedMediaHook('pages')],
    beforeValidate: [
      async ({ data, operation, originalDoc }) => {
        if (data) {
          if (operation === 'update' && originalDoc) {
            if (originalDoc.pageType) {
              data.pageType = originalDoc.pageType
            }
            if (data.pageType === 'template' && originalDoc.template) {
              data.template = originalDoc.template
            }
          }

          await handlePageSlugLifecycle({ data, operation, originalDoc })
          sanitizeUnusedTemplateFields(data)
        }
        return data
      },
    ],
    beforeChange: [
      async ({ data, operation, originalDoc }) => {
        if (data) {
          if (operation === 'update' && originalDoc) {
            if (originalDoc.pageType) {
              data.pageType = originalDoc.pageType
            }
            if (data.pageType === 'template' && originalDoc.template) {
              data.template = originalDoc.template
            }
          }

          await handlePageSlugLifecycle({ data, operation, originalDoc })
          sanitizeUnusedTemplateFields(data)
        }
        return data
      },
    ],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        /* Tab 1: Page Details */
        {
          label: 'Page Details',
          fields: [
            {
              name: 'title',
              label: 'Page Title',
              type: 'text',
              required: true,
              maxLength: CHARACTER_LIMITS.TITLE,
              validate: validateText({
                label: 'Page Title',
                required: true,
                max: CHARACTER_LIMITS.TITLE,
              }),
              admin: {
                description: 'Page headline and menu reference (Max 50 characters).',
                components: {
                  Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter',
                },
              },
            },
            {
              name: 'urlNamespace',
              label: 'URL Namespace',
              type: 'select',
              defaultValue: 'none',
              required: false,
              index: true,
              options: ROUTE_NAMESPACES.map((ns) => ({ label: ns.label, value: ns.value })),
              admin: {
                description:
                  'Select a URL namespace (e.g. "People" for /people/...) without requiring a parent Page.',
              },
            },
            {
              name: 'slug',
              label: 'Page Slug',
              type: 'text',
              required: true,
              index: true,
              validate: validatePageSlug,
              admin: {
                description: 'Single-segment URL path (e.g. "team", "leadership"). Do not include slashes.',
              },
            },
            {
              name: 'parentPage',
              label: 'Parent Page',
              type: 'relationship',
              relationTo: 'pages',
              required: false,
              index: true,
              validate: validateParentPage,
              filterOptions: ({ id }: { id?: string | number }) => {
                if (id) {
                  return {
                    id: {
                      not_equals: id,
                    },
                  }
                }
                return true
              },
              admin: {
                description:
                  'Select the parent page when this page belongs under another page. Leave empty for a top-level page.',
              },
            },
            {
              name: 'pageType',
              label: 'Page Type',
              type: 'select',
              defaultValue: 'template',
              required: true,
              validate: validatePageType,
              options: [
                {
                  label: 'Template Page',
                  value: 'template',
                }
              ],
              admin: {
                condition: (data) => !data?.id,
                description:
                  'Select "Template Page" for developer layout. Chosen permanently upon creation.',
              },
            },
            {
              name: 'template',
              label: 'Page Template',
              type: 'select',
              required: false,
              index: true,
              validate: validateTemplate,
              options: templateSelectOptions,
              admin: {
                condition: (data) => !data?.id && data?.pageType === 'template',
                description:
                  'Select the developer-defined template layout to use for this page. Chosen permanently upon creation.',
              },
            },
          ],
        },

        /* Tab 2: Sections */
        {
          label: 'Sections',
          fields: [
            // Custom blocks removed
            // Composed template-specific editable fields (encapsulated in each template's fields.ts)
            ...templateFields,
          ],
        },

        /* Tab 3: SEO Management */
        {
          label: 'SEO',
          fields: [createSEOFields()],
        },
      ],
    },
  ],
}
