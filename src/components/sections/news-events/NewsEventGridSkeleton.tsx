import Container from '@/components/layout/Container'

export function NewsEventGridSkeleton() {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="flex flex-col bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden h-full animate-pulse"
          >
            <div className="relative w-full aspect-[16/10] bg-gray-200" />
            <div className="p-6 flex flex-col grow">
              <div className="h-3 w-20 bg-gray-200 rounded mb-3" />
              <div className="h-5 w-3/4 bg-gray-200 rounded mb-3" />
              <div className="h-4 w-full bg-gray-100 rounded mb-2" />
              <div className="h-4 w-2/3 bg-gray-100 rounded" />
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
