import { Suspense } from 'react'
import { getPayload } from '@/lib/payload/getPayload'
import Container from '@/components/layout/Container'
import SectionHeading from '@/components/reusable/SectionHeading'
import { CategoryFilter } from '@/components/reusable/CategoryFilter'
import { BlogGrid } from './BlogGrid'
import { BlogGridSkeleton } from './BlogGridSkeleton'

export interface BlogSectionProps {
  activeCategory?: string
  searchQuery?: string
  currentPage?: number
  headingTitle?: string
  eyebrow?: string
  className?: string
  limit?: number
}

export async function BlogSection({
  activeCategory,
  searchQuery,
  currentPage = 1,
  headingTitle = 'Latest Insights',
  eyebrow,
  className = '',
  limit = 9,
}: BlogSectionProps) {
  const payload = await getPayload()

  // 1. Fetch categories and count in parallel
  const [categoriesData, totalCountResult] = await Promise.all([
    payload.find({
      collection: 'categories',
      where: {
        contentTypes: { contains: 'blog' },
      },
      limit: 100,
      sort: 'title',
    }),
    payload.count({
      collection: 'posts',
      where: { _status: { equals: 'published' } },
    }),
  ])

  // 2. Resolve category ID for database filtering
  let categoryId: string | null = null
  if (activeCategory) {
    const categoryDoc = categoriesData.docs.find((cat) => cat.slug === activeCategory)
    if (categoryDoc) {
      categoryId = categoryDoc.id
    }
  }

  const articlesCount = String(totalCountResult.totalDocs || 0).padStart(2, '0')
  const resolvedEyebrow = eyebrow || `THE LATEST / ${articlesCount} ARTICLES`

  return (
    <section
      id="blog-section"
      className={`bg-white relative z-10 pt-16 md:pt-24 pb-20 md:pb-28 scroll-mt-16 md:scroll-mt-24 ${className}`}
    >
      <Container>
        {/* Reusable Title */}
        <div className="mb-8 md:mb-10">
          <SectionHeading
            eyebrow={resolvedEyebrow}
            title={headingTitle}
            showLine={false}
            alignment="left"
          />
        </div>

        {/* Category Filter Underline Bar */}
        <div className="mb-12 md:mb-14">
          <CategoryFilter
            categories={categoriesData.docs}
            activeCategory={activeCategory}
            baseUrl="/blog"
            allLabel="All Topics"
            searchPlaceholder="Find an Article"
            showSearch={true}
          />
        </div>

        {/* Items Grid with Suspense */}
        <Suspense
          key={`${activeCategory || 'all'}-${searchQuery || ''}-${currentPage}`}
          fallback={<BlogGridSkeleton />}
        >
          <BlogItemsFetcher
            categoryId={categoryId}
            activeCategorySlug={activeCategory}
            searchQuery={searchQuery}
            currentPage={currentPage}
            limit={limit}
          />
        </Suspense>
      </Container>
    </section>
  )
}

async function BlogItemsFetcher({
  categoryId,
  activeCategorySlug,
  searchQuery,
  currentPage = 1,
  limit = 9,
}: {
  categoryId: string | null
  activeCategorySlug?: string
  searchQuery?: string
  currentPage?: number
  limit?: number
}) {
  const payload = await getPayload()

  const andConditions: any[] = [{ _status: { equals: 'published' } }]
  if (categoryId) {
    andConditions.push({ category: { equals: categoryId } })
  }
  if (searchQuery) {
    andConditions.push({
      or: [
        { title: { contains: searchQuery } },
        { excerpt: { contains: searchQuery } },
      ],
    })
  }

  const postsData = await payload.find({
    collection: 'posts',
    where: { and: andConditions },
    sort: '-publishedAt',
    limit,
    page: currentPage,
    depth: 1,
  })

  return (
    <BlogGrid
      posts={postsData.docs}
      totalPages={postsData.totalPages}
      currentPage={postsData.page || currentPage}
      baseUrl="/blog"
      activeCategory={activeCategorySlug}
      searchQuery={searchQuery}
      scrollToId="blog-section"
    />
  )
}

export default BlogSection
