import React from 'react'
import Image from 'next/image'
import RichText from '@/components/RichText'
import Container from '@/components/layout/Container'
import NetworkHero from '@/components/reusable/ReusableHero'
import { TableOfContents } from '@/components/sections/blog/TableOfContents'
import { ShareArticle } from '@/components/sections/blog/ShareArticle'
import { RelatedResearch } from '@/components/sections/blog/RelatedResearch'
import { BlogQuote } from '@/components/sections/blog/BlogQuote'
import { extractHeadings } from '@/lib/lexical/extractHeadings'

export interface BlogDetailsViewProps {
  post: any
  templateData?: any
  relatedPosts?: any[]
}

export function BlogDetailsView({
  post,
  templateData,
  relatedPosts = [],
}: BlogDetailsViewProps) {
  if (!post) return null

  const headings = extractHeadings(post.content)
  const coverUrl =
    typeof post.coverImage === 'object' && post.coverImage?.url
      ? post.coverImage.url
      : typeof post.coverImage === 'string'
      ? post.coverImage
      : ''

  return (
    <>
      {templateData && templateData.visibility?.hero !== false && (
        <NetworkHero data={templateData.hero} />
      )}

      <article className="py-16 md:py-24 bg-background">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-12 lg:gap-24 relative">
            {/* Left Column: Rich Text Content */}
            <div className="min-w-0">
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary leading-tight mb-10 w-fit">
                {post.title}
              </h1>

              {coverUrl && (
                <div className="relative w-full aspect-21/9 md:aspect-2.5/1 rounded-2xl overflow-hidden shadow-lg mb-12">
                  <Image
                    src={coverUrl}
                    alt={post.title}
                    fill
                    priority
                    className="object-cover"
                  />
                </div>
              )}

              {/* MOBILE TOC */}
              <TableOfContents
                headings={headings}
                isMobile
                className="lg:hidden sticky top-16 z-30 mb-8"
              />

              <RichText data={post.content} />

              {post.quote?.text && <BlogQuote quote={post.quote} />}
            </div>

            {/* Right Column: Sticky Sidebar */}
            <aside className="relative">
              <div className="sticky top-32">
                <TableOfContents headings={headings} className="hidden lg:block" />
                <ShareArticle />
                {relatedPosts && relatedPosts.length > 0 && (
                  <RelatedResearch posts={relatedPosts} />
                )}
              </div>
            </aside>
          </div>
        </Container>
      </article>
    </>
  )
}
export default BlogDetailsView
