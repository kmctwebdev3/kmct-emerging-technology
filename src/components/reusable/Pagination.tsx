'use client'

import Link from 'next/link'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'

export interface PaginationProps {
  totalPages: number
  currentPage: number
  baseUrl: string
  category?: string
  search?: string
  scroll?: boolean
  scrollToId?: string
}

function getVisiblePages(currentPage: number, totalPages: number): (number | 'ellipsis')[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1)
  }

  const pages: (number | 'ellipsis')[] = [1]

  if (currentPage > 3) {
    pages.push('ellipsis')
  }

  const start = Math.max(2, currentPage - 1)
  const end = Math.min(totalPages - 1, currentPage + 1)

  for (let i = start; i <= end; i++) {
    pages.push(i)
  }

  if (currentPage < totalPages - 2) {
    pages.push('ellipsis')
  }

  pages.push(totalPages)
  return pages
}

export function Pagination({
  totalPages,
  currentPage,
  baseUrl,
  category,
  search,
  scroll = false,
  scrollToId = 'news-events-section',
}: PaginationProps) {
  if (totalPages <= 1) return null

  const handlePageClick = () => {
    if (scrollToId && typeof window !== 'undefined') {
      const target = document.getElementById(scrollToId)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    }
  }

  const getPageUrl = (page: number) => {
    const params = new URLSearchParams()
    if (category) params.set('category', category)
    if (search) params.set('search', search)
    if (page > 1) params.set('page', page.toString())

    const queryString = params.toString()
    return `${baseUrl}${queryString ? `?${queryString}` : ''}`
  }

  const visiblePages = getVisiblePages(currentPage, totalPages)

  return (
    <nav className="flex items-center justify-center space-x-2 sm:space-x-4 mt-16" aria-label="Pagination">
      {currentPage > 1 ? (
        <Link
          href={getPageUrl(currentPage - 1)}
          scroll={scroll}
          onClick={handlePageClick}
          className="p-2 sm:p-2.5 rounded-full bg-primary text-white shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex items-center justify-center"
          aria-label="Previous page"
        >
          <FiChevronLeft className="w-5 h-5" />
        </Link>
      ) : (
        <div className="p-2 sm:p-2.5 rounded-full border border-gray-100 text-gray-300 cursor-not-allowed flex items-center justify-center">
          <FiChevronLeft className="w-5 h-5" />
        </div>
      )}

      <div className="flex items-center space-x-1 sm:space-x-2">
        {visiblePages.map((page, idx) =>
          page === 'ellipsis' ? (
            <span
              key={`ellipsis-${idx}`}
              className="w-8 h-10 flex items-center justify-center text-muted font-medium select-none"
            >
              ...
            </span>
          ) : (
            <Link
              key={page}
              href={getPageUrl(page)}
              scroll={scroll}
              onClick={handlePageClick}
              aria-current={currentPage === page ? 'page' : undefined}
              className={`w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full text-xs sm:text-sm font-bold transition-all ${currentPage === page
                ? 'bg-primary text-white shadow-md'
                : 'text-dark hover:bg-gray-100'
                }`}
            >
              {page}
            </Link>
          ),
        )}
      </div>

      {currentPage < totalPages ? (
        <Link
          href={getPageUrl(currentPage + 1)}
          scroll={scroll}
          onClick={handlePageClick}
          className="p-2 sm:p-2.5 rounded-full bg-primary text-white shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex items-center justify-center"
          aria-label="Next page"
        >
          <FiChevronRight className="w-5 h-5" />
        </Link>
      ) : (
        <div className="p-2 sm:p-2.5 rounded-full border border-gray-100 text-gray-300 cursor-not-allowed flex items-center justify-center">
          <FiChevronRight className="w-5 h-5" />
        </div>
      )}
    </nav>
  )
}
