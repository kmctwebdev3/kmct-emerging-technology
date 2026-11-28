import { describe, it, expect } from 'vitest'
import {
  extractMediaIdsFromLexical,
  extractMediaIdsFromFields,
  getMediaPaths,
} from '@/lib/media/media.schema'

describe('Media Lexical & Schema Extraction', () => {
  it('extracts media IDs from standard Lexical upload nodes', () => {
    const lexicalData = {
      root: {
        type: 'root',
        children: [
          {
            type: 'paragraph',
            children: [{ type: 'text', text: 'Hello' }],
          },
          {
            type: 'upload',
            value: 'media-id-123',
            relationTo: 'media',
          },
          {
            type: 'upload',
            value: { id: 'media-id-456' },
            relationTo: 'media',
          },
        ],
      },
    }

    const ids = extractMediaIdsFromLexical(lexicalData)
    expect(ids).toContain('media-id-123')
    expect(ids).toContain('media-id-456')
    expect(ids).toHaveLength(2)
  })

  it('extracts media IDs nested deeply inside lists, quotes, or custom blocks', () => {
    const lexicalData = {
      root: {
        children: [
          {
            type: 'list',
            children: [
              {
                type: 'listitem',
                children: [
                  {
                    type: 'upload',
                    value: 'nested-media-id-789',
                    relationTo: 'media',
                  },
                ],
              },
            ],
          },
        ],
      },
    }

    const ids = extractMediaIdsFromLexical(lexicalData)
    expect(ids).toContain('nested-media-id-789')
  })

  it('extracts media from richText fields in extractMediaIdsFromFields', () => {
    const fields = [
      { name: 'title', type: 'text' },
      { name: 'content', type: 'richText' },
      { name: 'coverImage', type: 'upload', relationTo: 'media' },
    ]

    const doc = {
      title: 'Test Post',
      coverImage: 'cover-media-id',
      content: {
        root: {
          children: [
            {
              type: 'upload',
              value: 'rich-text-media-id',
              relationTo: 'media',
            },
          ],
        },
      },
    }

    const ids = extractMediaIdsFromFields(doc, fields)
    expect(ids).toContain('cover-media-id')
    expect(ids).toContain('rich-text-media-id')
    expect(ids).toHaveLength(2)
  })

  it('includes richText MongoDB paths in getMediaPaths', () => {
    const fields = [
      { name: 'content', type: 'richText' },
      { name: 'hero', type: 'upload', relationTo: 'media' },
    ]

    const paths = getMediaPaths(fields)
    expect(paths).toContain('hero')
    expect(paths).toContain('content.root.children.value')
    expect(paths).toContain('content.root.children.value.id')
    expect(paths).toContain('content.root.children.children.value')
    expect(paths).toContain('content.root.children.children.value.id')
  })
})

