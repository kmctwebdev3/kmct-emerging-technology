
export function FacultySkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-6.5">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="bg-white rounded-2xl border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] overflow-hidden flex flex-col h-full animate-pulse"
        >
          {/* Photo Skeleton */}
          <div className="w-full aspect-[4/3] bg-gradient-to-br from-gray-100 via-gray-200/60 to-gray-100 flex items-center justify-center">
            <div className="w-12 h-12 rounded-full bg-gray-200/80" />
          </div>

          {/* Body Skeleton */}
          <div className="p-5 sm:p-5.5 flex flex-col flex-1 justify-between">
            <div className="space-y-2">
              {/* Name */}
              <div className="h-4.5 bg-gray-200 rounded-md w-3/4" />
              {/* Designation */}
              <div className="h-3.5 bg-gray-200/70 rounded-md w-1/2" />

              {/* Department Badge */}
              <div className="pt-1.5">
                <div className="h-5.5 bg-secondary/80 rounded-full w-28 border border-secondary" />
              </div>

              {/* Specialization */}
              <div className="pt-1 space-y-1.5">
                <div className="h-3 bg-gray-200/60 rounded w-full" />
                <div className="h-3 bg-gray-200/50 rounded w-4/5" />
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="mt-5 pt-3.5 border-t border-gray-100 flex items-center justify-between gap-2">
              <div className="h-3.5 bg-gray-200/60 rounded w-28" />
              <div className="h-7 bg-primary/20 rounded-md w-24" />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

