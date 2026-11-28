'use client'

import React, { useState } from 'react'
import { useField, useDocumentInfo } from '@payloadcms/ui'
import type { TextFieldClientProps } from 'payload'
import { templateSections } from '@/template/sectionsRegistry'
import type { SectionMeta } from '@/template/types'
import { FiArrowLeft, FiChevronRight, FiLayers } from 'react-icons/fi'
import { BiPencil } from 'react-icons/bi'


export const SectionNavigator: React.FC<TextFieldClientProps> = ({ path }) => {
  const { value = 'all', setValue } = useField<string>({ path })
  const docInfo = useDocumentInfo()

  // Dynamically resolve template key from field path (e.g. "home.activeSection" -> "home")
  const templateKey = path ? path.split('.')[0] : 'home'
  const sections: SectionMeta[] = templateSections[templateKey as keyof typeof templateSections] || []

  const currentSection = sections.find((s) => s.id === value)
  const isEditingSection = value !== 'all' && Boolean(currentSection)




  if (isEditingSection && currentSection) {
    return (
      <div className="section-navigator">
        {/* Navigation Breadcrumb Bar */}
        <div className="section-navigator__editing-bar">
          <div className="section-navigator__top-row">
            <button
              type="button"
              className="section-navigator__back-btn"
              onClick={() => setValue('all')}
            >
              <FiArrowLeft style={{ fontSize: '0.875rem' }} />
              <span>Back to All Sections</span>
            </button>

            <div className="section-navigator__current-badge">
              <FiLayers className="section-icon" />
              <span>{currentSection.label}</span>
            </div>
          </div>

          {/* Quick Jump Tabs Bar */}
          {sections.length > 1 && (
            <div className="section-navigator__quick-tabs">
              <span className="section-navigator__quick-label">Jump to:</span>
              {sections.map((section) => (
                <button
                  key={section.id}
                  type="button"
                  className={`section-navigator__quick-btn ${
                    section.id === value ? 'section-navigator__quick-btn--active' : ''
                  }`}
                  onClick={() => setValue(section.id)}
                >
                  {section.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    )
  }

  // Overview / Sections Directory View
  return (
    <div className="section-navigator section-navigator__overview">
      <div
        className="section-navigator__header"
        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}
      >
        <div>
          <h3 className="section-navigator__title">
            <FiLayers className="header-icon" />
            <span>Template Sections</span>
          </h3>
          <p className="section-navigator__subtitle">
            Select a section below to open its dedicated editing workspace.
          </p>
        </div>
      </div>

      {/* Responsive Section Cards */}
      <div className="section-navigator__grid">
        {sections.map((section, idx) => (
          <div
            key={section.id}
            className="section-navigator__card"
            onClick={() => setValue(section.id)}
          >
            <div>
              <div className="section-navigator__card-header">
                <span className="section-navigator__card-title">{section.label}</span>
                <span className="section-navigator__card-badge">#{idx + 1}</span>
              </div>

              <p className="section-navigator__card-desc">{section.description}</p>
            </div>

            <button type="button" className="section-navigator__card-btn">
              <BiPencil style={{ fontSize: '0.8125rem' }} />
              <span>Edit {section.label}</span>
              <FiChevronRight style={{ fontSize: '0.8125rem' }} />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default SectionNavigator
