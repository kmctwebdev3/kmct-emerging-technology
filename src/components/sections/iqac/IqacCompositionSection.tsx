'use client'

import React from 'react'
import Container from '@/components/layout/Container'
import { Animate } from '@/components/animations'
import type { IqacCompositionData } from '@/template/iqac/types'

export interface IqacCompositionSectionProps {
  data?: IqacCompositionData
  className?: string
  id?: string
}

export default function IqacCompositionSection({
  data,
  className = '',
  id = 'composition',
}: IqacCompositionSectionProps) {
  if (!data) return null

  const {
    eyebrow = 'GOVERNANCE',
    title = 'IQAC Composition & Governance',
    description,
    members = [],
  } = data

  const cleanEyebrow = eyebrow ? eyebrow.replace(/^[\s—\-]+|[\s—\-]+$/g, '').trim() : ''

  return (
    <section id={id} className={`w-full bg-secondary/40 py-14 sm:py-18 md:py-22 border-t border-gray-100 ${className}`}>
      <Container>
        {/* Header */}
        <div className="max-w-3xl mb-8 sm:mb-12">
          {cleanEyebrow && (
            <Animate as="div" variant="fadeUp" className="flex items-center gap-2.5 mb-2.5">
              <span className="w-6 sm:w-8 h-px bg-primary/40" />
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                {cleanEyebrow}
              </span>
            </Animate>
          )}

          <Animate
            as="h2"
            variant="fadeUp"
            delay={0.08}
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-dark tracking-tight leading-tight mb-3"
          >
            {title}
          </Animate>

          {description && (
            <Animate
              as="p"
              variant="fadeUp"
              delay={0.12}
              className="text-xs sm:text-sm md:text-[15px] text-muted leading-relaxed"
            >
              {description}
            </Animate>
          )}
        </div>

        {/* Composition Table Card */}
        <Animate
          as="div"
          variant="fadeUp"
          delay={0.15}
          className="w-full bg-white rounded-2xl border border-gray-200/90 shadow-xs overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[620px]">
              <thead>
                <tr className="bg-primary text-white text-[11px] sm:text-xs font-semibold uppercase tracking-wider">
                  <th scope="col" className="py-4 px-5 sm:px-6 w-[28%]">
                    Role in IQAC
                  </th>
                  <th scope="col" className="py-4 px-5 sm:px-6 w-[32%]">
                    Member Name
                  </th>
                  <th scope="col" className="py-4 px-5 sm:px-6 w-[40%]">
                    Designation &amp; Affiliation
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-xs sm:text-sm">
                {members.map((member, idx) => {
                  const isEven = idx % 2 === 0
                  return (
                    <tr
                      key={member.id || idx}
                      className={`transition-colors duration-150 hover:bg-primary/5 ${isEven ? 'bg-white' : 'bg-gray-50/50'
                        }`}
                    >
                      <td className="py-3.5 sm:py-4 px-5 sm:px-6 font-semibold text-primary">
                        {member.role}
                      </td>
                      <td className="py-3.5 sm:py-4 px-5 sm:px-6 font-medium text-dark">
                        {member.name}
                      </td>
                      <td className="py-3.5 sm:py-4 px-5 sm:px-6 text-gray-600">
                        {member.designation}
                        {member.department && (
                          <span className="block text-[11px] text-muted font-normal mt-0.5">
                            {member.department}
                          </span>
                        )}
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

