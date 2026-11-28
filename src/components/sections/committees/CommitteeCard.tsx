import React from 'react'
import { FiEye, FiUsers } from 'react-icons/fi'
import { Button } from '@/components/reusable/Button'
import type { CommitteeItem } from '@/template/committees-and-cells/types'

export interface CommitteeCardProps {
  committee: CommitteeItem
  onView: (committee: CommitteeItem) => void
  className?: string
}

export function CommitteeCard({ committee, onView, className = '' }: CommitteeCardProps) {
  const memberCount = Array.isArray(committee.members) ? committee.members.length : 0

  return (
    <div
      className={`group bg-white rounded-2xl border border-neutral-200/90 p-5 sm:p-6 flex flex-col justify-between h-full shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:border-primary/50 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 ${className}`}
    >
      <div>
        {/* Member Count Indicator */}
        {memberCount > 0 && (
          <div className="flex items-center justify-end mb-2.5">
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-neutral-400">
              <FiUsers className="w-3 h-3 text-neutral-400" />
              <span>
                {memberCount} {memberCount === 1 ? 'member' : 'members'}
              </span>
            </span>
          </div>
        )}

        {/* Committee Title */}
        <h3 className="text-primary font-bold text-base sm:text-lg tracking-tight leading-snug line-clamp-2 min-h-[2.8rem] group-hover:text-primary transition-colors">
          {committee.title}
        </h3>

        {/* Coordinator Details */}
        <div className="mt-4 pt-3.5 border-t border-neutral-100">
          <p className="text-[10px] sm:text-[11px] font-bold tracking-wider text-neutral-400 uppercase">
            {committee.coordinatorLabel || 'COORDINATOR'}
          </p>
          <p className="text-dark font-bold text-sm sm:text-base leading-snug mt-0.5 line-clamp-1">
            {committee.coordinatorName}
          </p>
          {committee.coordinatorDesignation && (
            <p className="text-neutral-500 text-xs mt-0.5 line-clamp-2 leading-relaxed">
              {committee.coordinatorDesignation}
            </p>
          )}
        </div>
      </div>

      {/* Action Footer */}
      <div className="mt-5 pt-3.5 border-t border-neutral-100">
        <Button
          type="button"
          variant="outline"
          size="none"
          onClick={() => onView(committee)}
          aria-label={`View committee details for ${committee.title}`}
          className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3.5 rounded-xl border-neutral-200 text-secondary hover:border-primary hover:bg-white hover:text-primary text-xs sm:text-sm font-semibold transition-all cursor-pointer bg-primary"
        >
          <FiEye className="w-3.5 h-3.5" />
          <span>View</span>
        </Button>
      </div>
    </div>
  )
}

export default CommitteeCard
