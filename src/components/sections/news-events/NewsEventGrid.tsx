import { NewsEventCard } from './NewsEventCard'
import { Pagination } from '@/components/reusable/Pagination'
import { FiSearch } from 'react-icons/fi'

export interface NewsEventGridProps {
  items: any[]
  totalPages?: number
  currentPage?: number
  baseUrl?: string
  activeCategory?: string
  searchQuery?: string
  scrollToId?: string
}

export function NewsEventGrid({
  items,
  totalPages = 1,
  currentPage = 1,
  baseUrl = '/news-and-events',
  activeCategory,
  searchQuery,
  scrollToId = 'news-events-section',
}: NewsEventGridProps) {
  return (
    <>
      {(!items || items.length === 0) ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-gray-100 shadow-sm px-4">
          {searchQuery ? (
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-50 flex items-center justify-center text-muted">
              <FiSearch className="w-7 h-7 text-gray-400" />
            </div>
          ) : null}
          <h3 className="text-xl font-bold text-dark mb-2">
            {searchQuery ? 'No results found' : 'No news or events found'}
          </h3>
          <p className="text-muted max-w-md mx-auto text-sm md:text-base">
            {searchQuery
              ? `We couldn't find any news or events matching "${searchQuery}". Try checking your spelling or clearing filters.`
              : 'Check back later for new updates and announcements.'}
          </p>

          {searchQuery && (
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href={activeCategory ? `${baseUrl}?category=${activeCategory}` : baseUrl}
                className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-primary text-white text-xs font-semibold hover:opacity-90 transition-opacity"
              >
                Clear search
              </a>
              {activeCategory && (
                <a
                  href={`${baseUrl}?search=${encodeURIComponent(searchQuery)}`}
                  className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-gray-100 text-dark text-xs font-semibold hover:bg-gray-200 transition-colors"
                >
                  Search in all categories
                </a>
              )}
            </div>
          )}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {items.map((item) => (
              <NewsEventCard key={item.id} item={item} />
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

