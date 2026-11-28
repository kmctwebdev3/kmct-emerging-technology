import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { headers as getHeaders } from 'next/headers'
import { getPayload } from '@/lib/payload/getPayload'
import { getSiteSettings } from '@/lib/globals/getSiteSettings'
import { getSiteSEO } from '@/lib/globals/getSiteSEO'
import { resolvePageSEO } from '@/lib/seo/resolver'
import { buildNextMetadata } from '@/lib/seo/metadata'
import { JsonLd } from '@/components/seo/JsonLd'
import { resolveBlogData } from '@/template/blog/resolve'
import { verifyPreviewAuthorization } from '@/lib/auth/preview'
import BlogDetailsView from './BlogDetailsView'
import BlogDetailsClient from './BlogDetailsClient'

export const dynamic = 'force-dynamic'

interface DynamicBlogProps {
  params: Promise<{
    slug: string
  }>
}

async function getPostBySlug(slug: string, isDraft = false) {
  try {
    const payload = await getPayload()
    const result = await payload.find({
      collection: 'posts',
      where: {
        slug: { equals: slug },
        ...(isDraft ? {} : { _status: { equals: 'published' } }),
      },
      limit: 1,
      depth: 2,
      draft: isDraft,
      overrideAccess: isDraft,
    })
    return result.docs[0] || null
  } catch (_error) {
    return null
  }
}

async function getBlogTemplateData() {
  try {
    const payload = await getPayload()
    const result = await payload.find({
      collection: 'pages',
      where: {
        template: { equals: 'blog' },
        _status: { equals: 'published' },
      },
      limit: 1,
      depth: 1,
    })
    const page = result.docs[0]
    return page ? resolveBlogData((page as any).blog) : null
  } catch (_error) {
    return null
  }
}

async function getRelatedPosts(post: any) {
  if (!post) return []

  // If authors manually curated related posts, use them
  if (post.relatedPosts && post.relatedPosts.length > 0) {
    return post.relatedPosts
      .map((r: any) => (typeof r === 'object' ? r : null))
      .filter((r: any) => r && r.id !== post.id)
  }

  // Otherwise, find relevant posts automatically (same category, newest 2-3)
  try {
    const payload = await getPayload()
    const categoryId = typeof post.category === 'object' ? post.category?.id : post.category

    if (!categoryId) return []

    const result = await payload.find({
      collection: 'posts',
      where: {
        category: { equals: categoryId },
        id: { not_equals: post.id },
        _status: { equals: 'published' },
      },
      sort: '-publishedAt',
      limit: 3,
      depth: 1,
    })

    return result.docs || []
  } catch (_error) {
    return []
  }
}

export async function generateMetadata({ params }: DynamicBlogProps): Promise<Metadata> {
  const paramsResolved = await params
  const headers = await getHeaders()
  const { authorized } = await verifyPreviewAuthorization(headers)
  const post = await getPostBySlug(paramsResolved.slug, authorized)

  if (!post) {
    return {}
  }

  const [siteSEO, settings] = await Promise.all([
    getSiteSEO(),
    getSiteSettings(),
  ])

  const resolvedSEO = resolvePageSEO({
    page: {
      title: post.title,
      slug: post.slug,
      urlNamespace: 'blog',
    },
    siteSEO,
    siteSettings: settings,
    isRootPage: false,
  })

  return buildNextMetadata(resolvedSEO)
}

export default async function BlogPostPage({ params }: DynamicBlogProps) {
  const paramsResolved = await params
  const headers = await getHeaders()
  const { authorized } = await verifyPreviewAuthorization(headers)

  const post = await getPostBySlug(paramsResolved.slug, authorized)

  if (!post) {
    notFound()
  }

  const [siteSEO, settings, templateData, relatedPosts] = await Promise.all([
    getSiteSEO(),
    getSiteSettings(),
    getBlogTemplateData(),
    getRelatedPosts(post),
  ])

  const resolvedSEO = resolvePageSEO({
    page: {
      title: post.title,
      slug: post.slug,
      urlNamespace: 'blog',
    },
    siteSEO,
    siteSettings: settings,
    isRootPage: false,
  })

  return (
    <>
      {resolvedSEO && <JsonLd data={resolvedSEO.jsonLd} />}

      {authorized ? (
        <BlogDetailsClient
          initialPost={post}
          templateData={templateData}
          relatedPosts={relatedPosts}
        />
      ) : (
        <BlogDetailsView
          post={post}
          templateData={templateData}
          relatedPosts={relatedPosts}
        />
      )}
    </>
  )
}
