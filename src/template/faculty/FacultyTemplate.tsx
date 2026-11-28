import type { FacultyPageData } from './types'
import Container from '@/components/layout/Container'
import PageHero from '@/components/reusable/ReusableHero'
import React from 'react'

export interface FacultyTemplateProps {
  data: FacultyPageData
  children?: React.ReactNode
}

export function FacultyTemplate({ data, children }: FacultyTemplateProps) {
  const showHero = data.visibility?.hero !== false
  const hasBg = Boolean(data.hero?.backgroundImage)

  return (
    <main data-template="faculty" className="bg-white min-h-screen">
      {showHero && (
        hasBg ? (
          <PageHero
            data={{
              title: data.hero.title,
              description: data.hero.description,
              backgroundImage: data.hero.backgroundImage,
              imageAlt: data.hero.imageAlt || data.hero.title || 'Faculty Hero Background',
            }}
          />
        ) : (
          <div className="pt-12 md:pt-20 pb-4">
            <Container>
              <div className="max-w-4xl">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-dark tracking-tight">
                  {data.hero.title}
                </h1>
                {data.hero.description && (
                  <p className="mt-4 text-muted text-sm sm:text-base leading-relaxed">
                    {data.hero.description}
                  </p>
                )}
              </div>
            </Container>
          </div>
        )
      )}
      {children}
    </main>
  )
}
