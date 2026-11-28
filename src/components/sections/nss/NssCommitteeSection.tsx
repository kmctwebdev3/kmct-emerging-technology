'use client'

import React from 'react'
import Container from '@/components/layout/Container'
import { Animate } from '@/components/animations'

export interface NssCommitteeMember {
  id?: string
  slNo?: string | number
  name: string
  designation: string
  role: string
}

export interface NssCommitteeData {
  eyebrow?: string
  title: string
  members: NssCommitteeMember[]
}

export interface NssCommitteeSectionProps {
  data?: NssCommitteeData
  className?: string
  id?: string
}

export default function NssCommitteeSection({
  data,
  className = '',
  id = 'committee-table',
}: NssCommitteeSectionProps) {
  const {
    eyebrow = 'OBJECTIVES',
    title = 'Committee Table',
    members = [],
  } = data || {}

  const cleanEyebrow = eyebrow ? eyebrow.replace(/^[\s—\-]+|[\s—\-]+$/g, '').trim() : ''

  if (!members || members.length === 0) return null

  return (
    <section id={id} className={`w-full bg-primary py-16 sm:py-20 md:py-24 ${className}`}>
      <Container>
        {/* Centered Section Header */}
        <div className="flex flex-col items-center justify-center text-center mb-10 sm:mb-14 max-w-2xl mx-auto">
          {cleanEyebrow && (
            <Animate
              as="p"
              variant="fadeUp"
              className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-white mb-2 sm:mb-2.5"
            >
              {cleanEyebrow}
            </Animate>
          )}

          <Animate
            as="h2"
            variant="fadeUp"
            delay={0.08}
            className="text-2xl sm:text-3xl md:text-[40px] font-bold text-white tracking-tight leading-tight"
          >
            {title}
          </Animate>
        </div>

        {/* Scrollable Table Card Container */}
        <Animate
          as="div"
          variant="fadeUp"
          delay={0.16}
          className="max-w-5xl mx-auto bg-white rounded-[1px]  overflow-hidden shadow-2xl shadow-black/30"
        >
          {/* Scrollable Container with Sticky Table Header */}
          <div
            className="overflow-x-auto overflow-y-auto max-h-[380px] sm:max-h-[420px] scroll-smooth [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-gray-50 [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-primary/60"
            style={{
              scrollbarWidth: 'thin',
              scrollbarColor: '#CBD5E1 #F8FAFC',
            }}
          >
            <table className="w-full text-left border-collapse min-w-[720px]">
              {/* Sticky Table Header */}
              <thead className="sticky top-0 z-10 bg-[#55263C] text-white">
                <tr className="text-[11px] sm:text-xs font-bold uppercase tracking-wider">
                  <th className="py-4 sm:py-4.5 px-6 sm:px-8 w-[14%] text-left whitespace-nowrap">
                    SL.<br className="sm:hidden" /> NO.
                  </th>
                  <th className="py-4 sm:py-4.5 px-6 sm:px-8 w-[32%] text-left whitespace-nowrap">
                    NAME
                  </th>
                  <th className="py-4 sm:py-4.5 px-6 sm:px-8 w-[30%] text-left whitespace-nowrap">
                    DESIGNATION
                  </th>
                  <th className="py-4 sm:py-4.5 px-6 sm:px-8 w-[24%] text-left whitespace-nowrap">
                    ROLE
                  </th>
                </tr>
              </thead>

              {/* Table Body with Rows */}
              <tbody className="divide-y divide-gray-100 bg-white">
                {members.map((member, index) => {
                  const rawSl = member.slNo ?? index + 1
                  const numVal = parseInt(String(rawSl), 10)
                  const sl =
                    !isNaN(numVal) && numVal < 10
                      ? `0${numVal}`
                      : String(rawSl)

                  return (
                    <tr
                      key={member.id || index}
                      className="hover:bg-white transition-colors duration-150 group"
                    >
                      <td className="py-4 sm:py-5 px-6 sm:px-8 text-xs sm:text-[13px] font-normal text-muted">
                        {sl}
                      </td>
                      <td className="py-4 sm:py-5 px-6 sm:px-8 text-[13.5px] sm:text-[14.5px] font-bold text-dark group-hover:text-primary transition-colors">
                        {member.name}
                      </td>
                      <td className="py-4 sm:py-5 px-6 sm:px-8 text-xs sm:text-[13.5px] font-normal text-muted">
                        {member.designation}
                      </td>
                      <td className="py-4 sm:py-5 px-6 sm:px-8 text-xs sm:text-[13.5px] font-normal text-muted">
                        {member.role}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </Animate>
      </Container>
    </section>
  )
}

