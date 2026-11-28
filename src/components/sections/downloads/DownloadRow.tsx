'use client'

import { FiDownload } from 'react-icons/fi'

export interface DownloadItemData {
  id: string
  title: string
  fileUrl?: string
  fileName?: string
  fileType?: string
  fileSize?: string
  description?: string
  publishDate?: string
  categoryName?: string
  categorySlug?: string
  isFeatured?: boolean
}

export interface DownloadRowProps {
  item: DownloadItemData
  className?: string
}

export function DownloadRow({ item, className = '' }: DownloadRowProps) {
  const fileExtension = (item.fileType || 'PDF').toUpperCase()
  const href = item.fileUrl || '#'

  return (
    <div
      className={`group flex items-center justify-between gap-3 sm:gap-4 py-3 sm:py-4 md:py-5 border-b border-gray-100/90 transition-colors duration-200 hover:bg-gray-50/60 px-1 sm:px-3 rounded-xl ${className}`}
    >
      {/* Left: Format Badge + Document Title */}
      <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0 flex-1 pr-1 sm:pr-2">
        <span
          className="shrink-0 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md text-[10px] sm:text-[11px] font-bold tracking-wider uppercase bg-gray-100 text-muted/90 border border-gray-200/60 select-none group-hover:border-primary/20 group-hover:text-primary transition-colors"
          aria-label={`File format: ${fileExtension}`}
        >
          {fileExtension}
        </span>

        <div className="min-w-0 flex-1">
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs sm:text-sm md:text-base font-semibold text-dark/95 group-hover:text-primary transition-colors line-clamp-2 block tracking-tight break-words leading-snug"
            title={item.title}
          >
            {item.title}
          </a>

          {item.description && (
            <p className="text-[11px] sm:text-xs text-muted line-clamp-1 mt-0.5 hidden sm:block">
              {item.description}
            </p>
          )}
        </div>
      </div>

      {/* Right: Plum Download Button */}
      <div className="shrink-0">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          download={item.fileName || true}
          className="inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-primary hover:bg-primary/95 text-white text-xs sm:text-[13px] md:text-sm font-semibold px-3 py-1.5 sm:px-5 sm:py-2.5 md:px-6 md:py-2.5 rounded-lg md:rounded-xl shadow-xs hover:shadow-sm transition-all duration-200 active:scale-95 cursor-pointer"
          aria-label={`Download ${item.title}`}
        >
          <span>Download</span>
          <FiDownload className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-200 group-hover:translate-y-0.5 shrink-0" />
        </a>
      </div>
    </div>
  )
}

export default DownloadRow
