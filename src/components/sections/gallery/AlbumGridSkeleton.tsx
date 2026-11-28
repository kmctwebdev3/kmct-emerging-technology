import Container from '@/components/layout/Container'

export function AlbumGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <Container>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 md:gap-8">
        {Array.from({ length: count }).map((_, i) => (
          <div
            key={`album-skeleton-${i}`}
            className="w-full aspect-[4/3] sm:aspect-5/4 rounded-2xl md:rounded-3xl bg-gray-100 animate-pulse border border-gray-100/60"
          />
        ))}
      </div>
    </Container>
  )
}
export default AlbumGridSkeleton
