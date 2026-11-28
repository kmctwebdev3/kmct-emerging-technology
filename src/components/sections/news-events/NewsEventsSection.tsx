import { Suspense } from 'react'
import { getPayload } from '@/lib/payload/getPayload'
import Container from '@/components/layout/Container'
import SectionHeading from '@/components/reusable/SectionHeading'
import { CategoryFilter } from '@/components/reusable/CategoryFilter'
import { NewsEventGrid } from './NewsEventGrid'
import { NewsEventGridSkeleton } from './NewsEventGridSkeleton'

export interface NewsEventsSectionProps {
  activeCategory?: string
  searchQuery?: string
  currentPage?: number
  headingTitle?: string
  eyebrow?: string
  className?: string
  limit?: number
}

export async function NewsEventsSection({
  activeCategory,
  searchQuery,
  currentPage = 1,
  headingTitle = 'Essence Culture',
  eyebrow,
  className = '',
  limit = 6,
}: NewsEventsSectionProps) {
  const payload = await getPayload()

  // 1. Fetch categories and count in parallel
  const [categoriesData, totalCountResult] = await Promise.all([
    payload.find({
      collection: 'categories',
      where: {
        contentTypes: { contains: 'news-and-events' },
      },
      limit: 100,
      sort: 'title',
    }),
    payload.count({
      collection: 'news-and-events',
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

  const storiesCount = String(totalCountResult.totalDocs || 0).padStart(2, '0')
  const resolvedEyebrow = eyebrow || `THE LATEST / ${storiesCount} STORIES`

  return (
    <section
      id="news-events-section"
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
            baseUrl="/news-and-events"
            allLabel="All Events"
            searchPlaceholder="Find an Event"
            showSearch={true}
          />
        </div>

        {/* Items Grid with Suspense */}
        <Suspense
          key={`${activeCategory || 'all'}-${searchQuery || ''}-${currentPage}`}
          fallback={<NewsEventGridSkeleton />}
        >
          <NewsEventItemsFetcher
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

async function NewsEventItemsFetcher({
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
      ],
    })
  }

  const itemsData = await payload.find({
    collection: 'news-and-events',
    where: { and: andConditions },
    sort: '-date',
    limit,
    page: currentPage,
    depth: 1,
  })

  return (
    <NewsEventGrid
      items={itemsData.docs}
      totalPages={itemsData.totalPages}
      currentPage={itemsData.page || currentPage}
      baseUrl="/news-and-events"
      activeCategory={activeCategorySlug}
      searchQuery={searchQuery}
    />
  )
}

export default NewsEventsSection
