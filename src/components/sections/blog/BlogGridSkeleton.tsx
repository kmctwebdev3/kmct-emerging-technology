export function BlogGridSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div key={i} className="flex flex-col animate-pulse">
          <div className="w-full aspect-video bg-gray-200 mb-5" />
          <div className="h-3 w-20 bg-gray-200 mb-2" />
          <div className="h-5 w-3/4 bg-gray-200 mb-2" />
          <div className="h-4 w-full bg-gray-100 mb-2" />
          <div className="h-4 w-2/3 bg-gray-100 mb-4" />
          <div className="mt-auto h-3 w-16 bg-gray-200" />
        </div>
      ))}
    </div>
  )
}

