import Container from '@/components/layout/Container'

export function GalleryGridSkeleton() {
  return (
    <Container>
      <div className="flex gap-6 animate-pulse">
        {/* Skeleton Item 1 */}
        <div className="w-[85vw] sm:w-87.5 md:w-100 lg:w-105 shrink-0">
          <div className="w-full aspect-4/5 bg-gray-200 rounded-3xl" />
        </div>
        {/* Skeleton Item 2 */}
        <div className="hidden sm:block w-[85vw] sm:w-87.5 md:w-100 lg:w-105 shrink-0">
          <div className="w-full aspect-4/5 bg-gray-200 rounded-3xl" />
        </div>
        {/* Skeleton Item 3 */}
        <div className="hidden lg:block w-[85vw] sm:w-87.5 md:w-100 lg:w-105 shrink-0">
          <div className="w-full aspect-4/5 bg-gray-200 rounded-3xl" />
        </div>
      </div>
    </Container>
  )
}
