import React from 'react'
import PageHero from '@/components/reusable/ReusableHero'
import {
  ClubOverviewSection,
  ClubActivitiesSection,
  ClubFacultySection,
  ClubDocumentBanner,
} from '@/components/sections/clubs'

import { DEFAULT_CLUBS } from '@/template/clubs-and-associations/defaults'

export interface ClubDetailsViewProps {
  club: any
}

const CATEGORY_LABELS: Record<string, string> = {
  cultural: 'Cultural',
  technical: 'Technical',
  sports: 'Sports',
  welfare: 'Student Welfare',
  academic: 'Academic',
  social: 'Social Outreach',
}

export function ClubDetailsView({ club }: ClubDetailsViewProps) {
  if (!club) return null

  const isArtsClubOrPlaceholder =
    (club.slug === 'arts-club' ||
      club.slug === 'club-and-association-name' ||
      club.title === 'Club and Association name') &&
    (!club.title || club.title === 'Club and Association name')

  const fallback =
    isArtsClubOrPlaceholder
      ? DEFAULT_CLUBS[0]
      : DEFAULT_CLUBS.find((c) => c.slug === club.slug) || DEFAULT_CLUBS[0]

  const title = club.title && club.title !== 'Club and Association name' ? club.title : fallback.title

  const coverUrl =
    typeof club.coverImage === 'object' && club.coverImage?.url
      ? club.coverImage.url
      : typeof club.coverImage === 'string' && club.coverImage.trim().length > 0
        ? club.coverImage
        : typeof club.cardImage === 'object' && club.cardImage?.url
          ? club.cardImage.url
          : typeof club.cardImage === 'string' && club.cardImage.trim().length > 0
            ? club.cardImage
            : fallback.coverImage || '/assets/clubs/arts-hero.jpg'

  const categoryLabel = CATEGORY_LABELS[club.category || fallback.category] || 'Club'
  const activitiesTitle =
    club.category === 'cultural' || fallback.category === 'cultural' || isArtsClubOrPlaceholder
      ? 'Clutural Club Activities'
      : `${categoryLabel} Club Activities`

  const rawOverview = club.overview || {}
  const overview = {
    eyebrow: rawOverview.eyebrow || fallback.overview?.eyebrow || '-ARTS CLUB-',
    tagline:
      rawOverview.tagline && rawOverview.tagline !== 'Arts Club'
        ? rawOverview.tagline
        : fallback.overview?.tagline || 'A space to learn, grow and explore',
    description: rawOverview.description || fallback.overview?.description,
    featuredImage:
      rawOverview.featuredImage ||
      club.cardImage ||
      fallback.overview?.featuredImage ||
      fallback.cardImage ||
      '/assets/clubs/arts-overview-dancer.jpg',
  }

  const activities =
    club.activities && club.activities.length > 0
      ? club.activities
      : fallback.activities

  const rawFaculty = club.facultyInCharge || {}
  const isPlaceholderFaculty = !rawFaculty.name || rawFaculty.name === 'Faculty name'
  const facultyInCharge = isPlaceholderFaculty
    ? fallback.facultyInCharge
    : {
      ...fallback.facultyInCharge,
      ...rawFaculty,
      photo:
        rawFaculty.photo &&
          typeof rawFaculty.photo === 'object' &&
          rawFaculty.photo.filename !== 'avatar-1.png'
          ? rawFaculty.photo
          : fallback.facultyInCharge?.photo || '/assets/clubs/dr-afeefa.jpg',
    }

  const committeeDocument =
    club.committeeDocument && club.committeeDocument.enabled !== false
      ? {
        ...fallback.committeeDocument,
        ...club.committeeDocument,
        pdf: club.committeeDocument.pdf || '#',
      }
      : fallback.committeeDocument

  return (
    <>
      {/* 1. Hero Section */}
      <PageHero
        data={{
          title,
          description:
            (club.slug === 'arts-club' || isArtsClubOrPlaceholder)
              ? 'Discover KMCT College of Engineering, where academic excellence, industry exposure, and innovative learning empower students to build successful careers and shape the future.'
              : club.shortDescription ||
              fallback.shortDescription ||
              'Discover KMCT College of Engineering, where academic excellence, industry exposure, and innovative learning empower students to build successful careers and shape the future.',
          backgroundImage: coverUrl,
          imageAlt: `${title} Hero Cover`,
        }}
      />

      {/* 2. Overview Section */}
      <ClubOverviewSection
        eyebrow={overview?.eyebrow}
        title={title}
        tagline={overview?.tagline}
        description={overview?.description}
        shortDescription={club.shortDescription || fallback.shortDescription}
        featuredImage={overview?.featuredImage}
      />

      {/* 3. Club Activities Section */}
      {activities && activities.length > 0 && (
        <ClubActivitiesSection
          title={activitiesTitle}
          activities={activities}
        />
      )}

      {/* 4. Faculty In-Charge Section */}
      {facultyInCharge && (
        <ClubFacultySection data={facultyInCharge} />
      )}

      {/* 5. Committee Document PDF Banner */}
      {committeeDocument && committeeDocument.enabled !== false && (
        <ClubDocumentBanner data={committeeDocument} />
      )}
    </>
  )
}
export default ClubDetailsView
