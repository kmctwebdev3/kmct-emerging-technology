import { BlogCard } from './BlogCard'
import { Pagination } from '@/components/reusable/Pagination'
import { FiSearch } from 'react-icons/fi'

export interface BlogGridProps {
  posts: any[]
  totalPages?: number
  currentPage?: number
  baseUrl?: string
  activeCategory?: string
  searchQuery?: string
  scrollToId?: string
}

export function BlogGrid({
  posts,
  totalPages = 1,
  currentPage = 1,
  baseUrl = '/blog',
  activeCategory,
  searchQuery,
  scrollToId = 'blog-section',
}: BlogGridProps) {
  return (
    <>
      {(!posts || posts.length === 0) ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-gray-100 shadow-sm px-4">
          {searchQuery ? (
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-50 flex items-center justify-center text-muted">
              <FiSearch className="w-7 h-7 text-gray-400" />
            </div>
          ) : null}
          <h3 className="text-xl font-bold text-dark mb-2">
            {searchQuery ? 'No articles found' : 'No posts found'}
          </h3>
          <p className="text-muted max-w-md mx-auto text-sm md:text-base">
            {searchQuery
              ? `We couldn't find any articles matching "${searchQuery}". Try checking your spelling or clearing filters.`
              : 'Check back later for new updates and insights.'}
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>

          {totalPages > 1 && (
            <Pagination
              totalPages={totalPages}
              currentPage={currentPage}
              baseUrl={baseUrl}
              category={activeCategory}
              search={searchQuery}
              scrollToId={scrollToId}
            />
          )}
        </>
      )}
    </>
  )
}

