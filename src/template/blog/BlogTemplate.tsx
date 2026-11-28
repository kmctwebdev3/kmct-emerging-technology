import React, { Suspense } from 'react'
import type { BlogPageData } from './types'
import PageHero from '@/components/reusable/ReusableHero'
import Container from '@/components/layout/Container'
import SectionHeading from '@/components/reusable/SectionHeading'
import { CategoryFilter } from '@/components/reusable/CategoryFilter'
import { BlogGrid } from '@/components/sections/blog/BlogGrid'
import { DEFAULT_BLOG_POSTS, DEFAULT_BLOG_CATEGORIES } from './defaults'

export interface BlogTemplateProps {
  data: BlogPageData
  children?: React.ReactNode
}

export function BlogTemplate({ data, children }: BlogTemplateProps) {
  const showHero = data?.visibility?.hero !== false
  const showGrid = data?.visibility?.grid !== false

  const gridEyebrow = data?.grid?.eyebrow?.trim() || 'THE LATEST / 03 ARTICLES'
  const gridTitle = data?.grid?.title?.trim() || 'Latest Insights'

  return (
    <main data-template="blog" className="bg-white">
      {/* 1. Hero Section */}
      {showHero && data?.hero && <PageHero data={data.hero} />}

      {/* 2. Main Blog Section: Live children or fallback preview grid in Live Preview */}
      {showGrid && (
        children || (
          <section
            id="blog-section"
            className="bg-white relative z-10 pt-16 md:pt-24 pb-20 md:pb-28 scroll-mt-16 md:scroll-mt-24"
            aria-label="Blog Articles"
          >
            <Container>
              {/* Heading Section matching user side */}
              <div className="mb-8 md:mb-10">
                <SectionHeading
                  eyebrow={gridEyebrow}
                  title={gridTitle}
                  showLine={false}
                  alignment="left"
                />
              </div>

              {/* Category Filter Bar matching user side */}
              <div className="mb-12 md:mb-14">
                <Suspense fallback={null}>
                  <CategoryFilter
                    categories={DEFAULT_BLOG_CATEGORIES}
                    baseUrl="/blog"
                    allLabel="All Topics"
                    searchPlaceholder="Find an Article"
                    showSearch={true}
                  />
                </Suspense>
              </div>

              {/* Render preview cards in Admin Live Preview */}
              <BlogGrid posts={DEFAULT_BLOG_POSTS} />
            </Container>
          </section>
        )
      )}
    </main>
  )
}
