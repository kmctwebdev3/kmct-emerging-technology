import type { FacultyItemData } from './types'
import { FacultyCard } from './FacultyCard'
import { FiUsers, FiSearch } from 'react-icons/fi'

interface FacultyGridProps {
  items: FacultyItemData[]
  searchQuery?: string
  departmentName?: string
}

export function FacultyGrid({ items, searchQuery, departmentName }: FacultyGridProps) {
  if (items.length === 0) {
    return (
      <div className="py-16 sm:py-24 text-center max-w-md mx-auto">
        <div className="w-16 h-16 rounded-full bg-secondary text-primary flex items-center justify-center mx-auto mb-4 shadow-sm border border-primary/10">
          {searchQuery ? (
            <FiSearch className="w-7 h-7 text-primary" />
          ) : (
            <FiUsers className="w-7 h-7 text-primary" />
          )}
        </div>
        <h3 className="text-xl font-bold text-dark tracking-tight mb-2">
          No faculty members found
        </h3>
        <p className="text-sm text-muted leading-relaxed">
          {searchQuery ? (
            <>
              No faculty matching <span className="font-semibold text-dark">&ldquo;{searchQuery}&rdquo;</span>
              {departmentName ? ` in ${departmentName}` : ''}. Try another keyword or clear the search.
            </>
          ) : departmentName ? (
            <>No faculty profiles have been added for {departmentName} yet.</>
          ) : (
            <>No published faculty profiles found in the directory.</>
          )}
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-6.5">
      {items.map((faculty) => (
        <FacultyCard key={faculty.id} faculty={faculty} />
      ))}
    </div>
  )
}
