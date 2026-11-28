'use client'

import { DownloadRow, type DownloadItemData } from './DownloadRow'
import { FiFileText, FiRefreshCw } from 'react-icons/fi'

export interface DownloadsListProps {
  items: DownloadItemData[]
  searchQuery?: string
  className?: string
  onResetSearch?: () => void
}

export function DownloadsList({
  items = [],
  searchQuery,
  className = '',
  onResetSearch,
}: DownloadsListProps) {
  if (items.length === 0) {
    return (
      <div className="py-16 md:py-24 text-center px-4">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center text-muted">
          <FiFileText className="w-7 h-7" />
        </div>
        <h3 className="text-lg font-bold text-dark mb-1">No documents found</h3>
        <p className="text-sm text-muted max-w-md mx-auto mb-6">
          {searchQuery
            ? `No downloadable files matching "${searchQuery}". Please check for typos or try another search term.`
            : 'There are currently no documents published under this category.'}
        </p>

        {onResetSearch && (
          <button
            type="button"
            onClick={onResetSearch}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-gray-100 hover:bg-gray-200 text-dark transition-colors cursor-pointer"
          >
            <FiRefreshCw className="w-3.5 h-3.5" />
            <span>Reset Search & View All</span>
          </button>
        )}
      </div>
    )
  }

  return (
    <div className={`divide-y divide-transparent ${className}`}>
      {items.map((item) => (
        <DownloadRow key={item.id} item={item} />
      ))}
    </div>
  )
}

export default DownloadsList
