import React from 'react'
import Image from 'next/image'
import type { Media } from '@/types/payload-types'
import { getMediaProperties } from '@/lib/media/utils'

interface MediaRendererProps {
  media?: Media | string | null
  className?: string
  priority?: boolean
}

export const MediaRenderer: React.FC<MediaRendererProps> = ({
  media,
  className = '',
  priority = false,
}) => {
  const asset = getMediaProperties(media)

  if (!asset) return null

  // 1. Render Video
  if (asset.mediaType === 'video') {
    return (
      <video
        src={asset.url}
        controls
        preload="metadata"
        className={`w-full rounded-xl ${className}`}
      >
        <track kind="captions" />
        Your browser does not support HTML video playback.
      </video>
    )
  }

  // 2. Render PDF Document Link
  if (asset.mediaType === 'pdf') {
    return (
      <a
        href={asset.url}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white rounded-xl text-sm font-semibold transition-all ${className}`}
      >
        <svg
          className="w-5 h-5 text-red-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 002 2v14a2 2 0 002 2z"
          />
        </svg>
        <span>{asset.alt || 'View PDF Document'}</span>
      </a>
    )
  }

  // 3. Render Original Image
  const width = asset.width || 1200
  const height = asset.height || 800

  return (
    <Image
      src={asset.url}
      alt={asset.alt}
      width={width}
      height={height}
      priority={priority}
      className={`max-w-full h-auto rounded-xl ${className}`}
    />
  )
}

export default MediaRenderer
