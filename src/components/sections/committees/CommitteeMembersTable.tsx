import React from 'react'
import type { CommitteeMember } from '@/template/committees-and-cells/types'

export interface CommitteeMembersTableProps {
  members: CommitteeMember[]
  className?: string
}

export function CommitteeMembersTable({ members, className = '' }: CommitteeMembersTableProps) {
  return (
    <div className={`border border-neutral-200 rounded-xl overflow-hidden shadow-xs ${className}`}>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-primary text-white text-xs font-bold uppercase tracking-wider">
              <th scope="col" className="py-3.5 px-6 border-r border-white/10 w-1/2">
                Name
              </th>
              <th scope="col" className="py-3.5 px-6 w-1/2">
                Designation
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200 text-sm">
            {members && members.length > 0 ? (
              members.map((member, mIdx) => (
                <tr key={member.id || `member-${mIdx}`} className="hover:bg-neutral-50/70 transition-colors">
                  <td className="py-4 px-6 font-semibold text-dark border-r border-neutral-200 align-top">
                    {member.name}
                  </td>
                  <td className="py-4 px-6 text-neutral-600 align-top">
                    {member.designation}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={2} className="py-6 px-6 text-center text-neutral-400 text-sm">
                  No committee members currently listed.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default CommitteeMembersTable
