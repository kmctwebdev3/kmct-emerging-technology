'use client'

import React, { useState, useMemo, useCallback } from 'react'
import { FiSearch, FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import Container from '@/components/layout/Container'
import { Modal } from '@/components/reusable/Modal'
import { Button } from '@/components/reusable/Button'
import { CommitteeCard } from './CommitteeCard'
import { CommitteeMembersTable } from './CommitteeMembersTable'
import type { CommitteesListData, CommitteeItem } from '@/template/committees-and-cells/types'

export interface CommitteesListSectionProps {
  data: CommitteesListData
  className?: string
  itemsPerPage?: number
}

export function CommitteesListSection({
  data,
  className = '',
  itemsPerPage = 9,
}: CommitteesListSectionProps) {
  const [selectedCommittee, setSelectedCommittee] = useState<CommitteeItem | null>(null)
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [currentPage, setCurrentPage] = useState<number>(1)

  const items = useMemo(() => data?.items || [], [data?.items])

  const handleOpen = useCallback((committee: CommitteeItem) => {
    setSelectedCommittee(committee)
  }, [])

  const handleClose = useCallback(() => {
    setSelectedCommittee(null)
  }, [])

  // Filter items by search query
  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    if (!query) return items

    return items.filter((item) => {
      return (
        item.title.toLowerCase().includes(query) ||
        item.coordinatorName.toLowerCase().includes(query) ||
        (item.coordinatorDesignation &&
          item.coordinatorDesignation.toLowerCase().includes(query))
      )
    })
  }, [items, searchQuery])

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value)
    setCurrentPage(1)
  }

  const handleClearFilters = () => {
    setSearchQuery('')
    setCurrentPage(1)
  }

  // Paginated items
  const totalPages = Math.ceil(filteredItems.length / itemsPerPage)
  const paginatedItems = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage
    return filteredItems.slice(startIndex, startIndex + itemsPerPage)
  }, [filteredItems, currentPage, itemsPerPage])

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    const sectionElement = document.getElementById('committees-directory')
    if (sectionElement) {
      sectionElement.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const startIndex = (currentPage - 1) * itemsPerPage + 1
  const endIndex = Math.min(currentPage * itemsPerPage, filteredItems.length)

  return (
    <section
      id="committees-directory"
      className={`py-12 sm:py-16 md:py-20 bg-neutral-50/50 scroll-mt-20 ${className}`}
    >
      <Container>
        {/* Section Header Controls: Search & Counter */}
        <div className="mb-8 sm:mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {/* Search Input */}
          <div className="relative w-full sm:max-w-md">
            <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search committee or coordinator..."
              className="w-full pl-10 pr-9 py-2.5 bg-white border border-neutral-200/90 rounded-xl text-sm text-dark placeholder:text-neutral-400 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary shadow-xs transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={handleClearFilters}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 text-neutral-400 hover:text-dark rounded-full transition-colors cursor-pointer"
              >
                <FiX className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Results Counter */}
          <div className="text-xs sm:text-sm text-neutral-500 font-medium">
            {filteredItems.length > 0 ? (
              <span>
                Showing{' '}
                <strong className="text-dark">
                  {startIndex}–{endIndex}
                </strong>{' '}
                of <strong className="text-dark">{filteredItems.length}</strong> committees
              </span>
            ) : (
              <span>No committees match your search</span>
            )}
          </div>
        </div>

        {/* Committees Directory Grid */}
        {paginatedItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">
            {paginatedItems.map((item, idx) => (
              <CommitteeCard
                key={item.id || `committee-${idx}`}
                committee={item}
                onView={handleOpen}
              />
            ))}
          </div>
        ) : (
          /* Empty Search Results State */
          <div className="bg-white rounded-[22px] border border-neutral-200 p-8 sm:p-12 text-center max-w-xl mx-auto shadow-xs">
            <div className="w-12 h-12 rounded-full bg-neutral-100 flex items-center justify-center mx-auto text-neutral-400 mb-4">
              <FiSearch className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-dark">No committees found</h3>
            <p className="text-xs sm:text-sm text-neutral-500 mt-1.5 max-w-sm mx-auto leading-relaxed">
              We couldn’t find any committees or coordinators matching your search query. Try
              adjusting your keywords.
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleClearFilters}
              className="mt-5 rounded-lg border-neutral-300 text-neutral-700 hover:border-primary hover:text-primary text-xs"
            >
              Clear Search
            </Button>
          </div>
        )}

        {/* Client Pagination Controls */}
        {totalPages > 1 && (
          <nav
            aria-label="Committees directory pagination"
            className="flex items-center justify-center gap-2 sm:gap-3 mt-10 sm:mt-12"
          >
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => handlePageChange(currentPage - 1)}
              aria-label="Previous page"
              className="p-2 sm:p-2.5 rounded-full border border-neutral-200 bg-white text-dark hover:border-primary hover:text-primary disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer shadow-xs"
            >
              <FiChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <div className="flex items-center gap-1 sm:gap-1.5">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() => handlePageChange(pageNum)}
                  aria-current={currentPage === pageNum ? 'page' : undefined}
                  className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${currentPage === pageNum
                    ? 'bg-primary text-white shadow-xs'
                    : 'bg-white text-dark border border-neutral-200 hover:bg-neutral-50'
                    }`}
                >
                  {pageNum}
                </button>
              ))}
            </div>

            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => handlePageChange(currentPage + 1)}
              aria-label="Next page"
              className="p-2 sm:p-2.5 rounded-full border border-neutral-200 bg-white text-dark hover:border-primary hover:text-primary disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer shadow-xs"
            >
              <FiChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </nav>
        )}
      </Container>

      {/* Reusable Accessible Modal Dialog */}
      <Modal
        isOpen={Boolean(selectedCommittee)}
        onClose={handleClose}
        eyebrow={selectedCommittee?.modalEyebrow || '• GOVERNANCE & LEADERSHIP'}
        title={selectedCommittee?.modalTitle || 'Key Committee Members'}
        description={
          selectedCommittee?.modalDescription ||
          'Structured two-column overview representing faculty leadership and academic committee appointments.'
        }
        maxWidth="3xl"
      >
        {selectedCommittee && (
          <CommitteeMembersTable
            members={selectedCommittee.members}
            className="mt-3 sm:mt-4"
          />
        )}
      </Modal>
    </section>
  )
}

export default CommitteesListSection
