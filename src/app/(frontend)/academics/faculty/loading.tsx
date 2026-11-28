import React from 'react'
import Container from '@/components/layout/Container'
import { FacultySkeleton } from '@/components/sections/faculty'

export default function FacultyLoading() {
  return (
    <main data-template="faculty" className="bg-white min-h-screen">
      {/* Hero Skeleton */}
      <div className="pt-12 md:pt-20 pb-4">
        <Container>
          <div className="max-w-4xl animate-pulse">
            {/* Eyebrow */}
            <div className="h-3.5 w-28 bg-primary/20 rounded-full mb-3" />
            {/* Title */}
            <div className="h-9 sm:h-11 md:h-12 w-3/4 max-w-lg bg-gray-200 rounded-lg mb-4" />
            {/* Description */}
            <div className="space-y-2 max-w-2xl">
              <div className="h-4 bg-gray-200/80 rounded w-full" />
              <div className="h-4 bg-gray-200/60 rounded w-4/5" />
            </div>
          </div>
        </Container>
      </div>

      {/* Filter Tabs & Search Bar Skeleton + Faculty Cards Skeleton */}
      <div className="pt-6 pb-20 md:pb-28">
        <Container>
          {/* Category Filter Tabs & Search Skeleton */}
          <div className="w-full border-b border-gray-200/90 mb-8 md:mb-10 animate-pulse">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 -mb-px pb-3 md:pb-3.5">
              {/* Tabs Skeleton */}
              <div className="flex items-center gap-6 sm:gap-8 overflow-hidden">
                <div className="h-5 w-28 bg-primary/25 rounded-md" />
                <div className="h-5 w-36 bg-gray-200/80 rounded-md hidden sm:block" />
                <div className="h-5 w-32 bg-gray-200/80 rounded-md hidden md:block" />
                <div className="h-5 w-40 bg-gray-200/80 rounded-md hidden lg:block" />
              </div>

              {/* Search Box Skeleton */}
              <div className="flex items-center gap-2 shrink-0 ml-auto">
                <div className="w-4 h-4 rounded-full bg-gray-200" />
                <div className="h-4 w-32 sm:w-40 bg-gray-200/80 rounded" />
              </div>
            </div>
          </div>

          {/* Cards Skeleton Grid */}
          <FacultySkeleton count={8} />
        </Container>
      </div>
    </main>
  )
}
