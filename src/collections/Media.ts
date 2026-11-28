import type { CollectionConfig } from 'payload'
import path from 'path'
import { fileURLToPath } from 'url'
import { isAdminOrEditor } from '../access'
import {
  ALL_ALLOWED_MIME_TYPES,
  MEDIA_LIMITS,
  getMediaTypeFromMime,
} from '../lib/media/policy'

import { revalidateAfterChange, revalidateAfterDelete } from '../hooks/revalidate'
import { APIError } from 'payload'
import { isMediaReferenced } from '../lib/media/media.references'
import { CHARACTER_LIMITS } from '../lib/constants/limits'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export const Media: CollectionConfig = {
  slug: 'media',
  labels: {
    singular: 'Media Asset',
    plural: 'Media Library',
  },
  admin: {
    group: 'Website & Academics',
    useAsTitle: 'filename',
    defaultColumns: ['filename', 'alt', 'status', 'mediaType', 'filesize', 'createdAt'],
  },
  access: {
    // Public can read media assets
    read: () => true,
    // Authenticated Admins and Editors can create, update, and delete media
    create: isAdminOrEditor,
    update: isAdminOrEditor,
    delete: isAdminOrEditor,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
      maxLength: CHARACTER_LIMITS.IMAGE_ALT,
      admin: {
        description: `Descriptive text for accessibility. Required for images (max ${CHARACTER_LIMITS.IMAGE_ALT} chars).`,
        components: { Field: '@/admin/components/Fields/TextWithCounter#TextWithCounter' },
      },
    },
    {
      name: 'caption',
      type: 'text',
      admin: {
        description: 'Optional media caption or display subtitle.',
      },
    },
    {
      name: 'mediaType',
      type: 'select',
      options: [
        { label: 'Image', value: 'image' },
        { label: 'PDF Document', value: 'pdf' },
      ],
      admin: {
        readOnly: true,
        description: 'Automatically categorized based on uploaded file MIME type.',
      },
    },
    {
      name: 'imageCategory',
      type: 'select',
      options: [
        { label: 'General / Gallery', value: 'gallery' },
        { label: 'Logo / Icon', value: 'logo' },
      ],
      defaultValue: 'gallery',
      admin: {
        position: 'sidebar',
        description: 'Enforces strict file size limits on original uploads.',
      },
    },
    {
      name: 'status',
      type: 'select',
      options: [
        { label: 'Active', value: 'active' },
        { label: 'Orphaned', value: 'orphaned' },
      ],
      defaultValue: 'active',
      index: true,
      admin: {
        position: 'sidebar',
        description: 'Media status (Active or Orphaned).',
      },
    },
    {
      name: 'orphanedAt',
      type: 'date',
      index: true,
      admin: {
        position: 'sidebar',
        description: 'When this media became orphaned.',
        readOnly: true,
      },
    },
    {
      name: 'dimensions',
      type: 'text',
      admin: {
        position: 'sidebar',
        readOnly: true,
        description: 'Image dimensions (Width x Height)',
      },
      hooks: {
        afterRead: [
          ({ data }) => {
            if (data?.width && data?.height) return `${data.width}x${data.height}`
            return undefined
          },
        ],
      },
    },
  ],
  upload: {
    staticDir: path.resolve(dirname, '../../public/media'),
    displayPreview: true,

    // Opt-in variant policy: Store original files by default without forcing automatic derived file generation on every upload
    mimeTypes: ALL_ALLOWED_MIME_TYPES,
    disableLocalStorage: !!process.env.S3_BUCKET,
  },

  hooks: {

    afterChange: [revalidateAfterChange],
    afterDelete: [revalidateAfterDelete],
    beforeDelete: [
      async ({ req, id }) => {
        // Double-check if the media is actually referenced anywhere before allowing deletion
        const isReferenced = await isMediaReferenced(req, String(id))
        console.log('is referenced: ', isReferenced)

        if (isReferenced) {
          throw new APIError('Action Denied: This media file is currently in use on one or more pages/documents. You must remove it from all documents before you can delete it from the library.', 400, undefined, true)
        }
      }
    ],
    beforeValidate: [
      async ({ data, req, originalDoc }) => {
        if (!data) return data

        const mimeType = data.mimeType || (req.file ? req.file.mimetype : null)
        const filesize = data.filesize || (req.file ? req.file.size : null)

        // Handle Status Transition
        if (data.status === 'orphaned') {
          // Only stamp a new date if it wasn't already orphaned in the database
          if (!originalDoc?.orphanedAt && !data.orphanedAt) {
            data.orphanedAt = new Date().toISOString()
          }
        } else if (data.status === 'active') {
          data.orphanedAt = null
        }

        if (mimeType) {
          const category = getMediaTypeFromMime(mimeType)

          if (category === 'unknown') {
            throw new APIError(`Security Error: Unsupported file format "${mimeType}". Only safe images and PDFs are allowed.`, 400, undefined, true)
          }

          if (mimeType === 'image/svg+xml') {
            if (req.user?.role !== 'admin') {
              throw new APIError(`Security Error: SVG uploads are restricted to Admin users only to prevent XSS vulnerabilities.`, 400, undefined, true)
            }
          }

          data.mediaType = category

          // Per-type file size limit enforcement
          if (filesize && typeof filesize === 'number') {
            // Strict raw file size limits per image category
            if (category === 'image') {
              if (data.imageCategory === 'logo' && filesize > 300 * 1024) {
                throw new APIError(`Security Error: Logos must be under 300KB. This file is ${(filesize / 1024).toFixed(2)}KB.`, 400, undefined, true)
              }
              if (data.imageCategory === 'gallery' && filesize > 1 * 1024 * 1024) {
                throw new APIError(`Security Error: Gallery images must be under 1MB. This file is ${(filesize / (1024 * 1024)).toFixed(2)}MB.`, 400, undefined, true)
              }
            }

            // Fallback to global media limits (1MB for images, 2MB for PDFs)
            const maxAllowed = MEDIA_LIMITS[category] || MEDIA_LIMITS.default
            if (filesize > maxAllowed) {
              const maxMB = Math.round(maxAllowed / (1024 * 1024))
              throw new APIError(`Upload Error: File size exceeds the maximum allowed limit of ${maxMB}MB for ${category} uploads.`, 400, undefined, true)
            }
          }

          // Enforce accessibility alt text for images
          if (category === 'image') {
            if (!data.alt || typeof data.alt !== 'string' || data.alt.trim().length === 0) {
              throw new APIError('Validation Error: Alt text is required for image uploads to ensure accessibility.', 400, undefined, true)
            }
            data.alt = data.alt.trim()
          } else {
            // For PDFs, if alt text is omitted, fallback cleanly to filename or title
            if (!data.alt || typeof data.alt !== 'string' || data.alt.trim().length === 0) {
              data.alt = data.filename || `${category.toUpperCase()} Asset`
            }
          }
        }

        return data
      },
    ],
  },
}
