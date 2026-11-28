
export function DownloadsSkeleton() {
  return (
    <div className="space-y-4 py-2" aria-label="Loading documents">
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          className="flex items-center justify-between py-4 md:py-5 border-b border-gray-100 animate-pulse px-2"
        >
          <div className="flex items-center gap-4 w-2/3">
            <div className="w-10 h-6 bg-gray-200 rounded-md shrink-0" />
            <div className="h-5 bg-gray-200 rounded w-full max-w-md" />
          </div>
          <div className="w-24 sm:w-28 h-9 sm:h-10 bg-gray-200 rounded-lg md:rounded-xl shrink-0" />
        </div>
      ))}
    </div>
  )
}

export default DownloadsSkeleton
