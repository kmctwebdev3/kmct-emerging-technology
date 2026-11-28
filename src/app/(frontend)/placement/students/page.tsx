import type { Metadata } from 'next'
import { getPayload } from '@/lib/payload/getPayload'
import { getPageBySlug } from '@/lib/pages/getPageBySlug'
import { getSiteSettings } from '@/lib/globals/getSiteSettings'
import { getSiteSEO } from '@/lib/globals/getSiteSEO'
import { resolvePageSEO } from '@/lib/seo/resolver'
import { buildNextMetadata } from '@/lib/seo/metadata'
import { JsonLd } from '@/components/seo/JsonLd'
import Container from '@/components/layout/Container'
import { PlacedStudentsTemplate } from '@/template/placed-students'
import { placedStudentsDefaults } from '@/template/placed-students/defaults'
import SectionHeading from '@/components/reusable/SectionHeading'
import { PlacedStudentCard } from '@/components/sections/placement'
import { Pagination } from '@/components/reusable/Pagination'
import type { PlacedStudentCardItem } from '@/template/placement/types'
import { placementDefaults } from '@/template/placement/defaults'

export const dynamic = 'force-dynamic'

interface PlacedStudentsDirectoryPageProps {
  searchParams: Promise<{
    page?: string
  }>
}

function resolveMediaUrl(media: unknown): string | null {
  if (!media) return null
  if (typeof media === 'string' && media.trim().length > 0) return media.trim()
  if (typeof media === 'object' && media !== null) {
    const obj = media as Record<string, unknown>
    if (typeof obj.url === 'string' && obj.url.trim().length > 0) return obj.url.trim()
    if (typeof obj.filename === 'string' && obj.filename.trim().length > 0) {
      return `/api/media/file/${obj.filename.trim()}`
    }
  }
  return null
}

export async function generateMetadata(): Promise<Metadata> {
  const [page, settings, siteSEO] = await Promise.all([
    getPageBySlug('placement/students').then((p) => p || getPageBySlug('students')),
    getSiteSettings(),
    getSiteSEO(),
  ])

  const resolvedSEO = resolvePageSEO({
    page: page
      ? {
        title: page.title,
        slug: page.slug,
        urlNamespace: (page as any).urlNamespace || 'placement',
        seo: (page as any).seo,
      }
      : {
        title: 'Placed Students Directory | KMCT College of Engineering',
        slug: 'students',
        urlNamespace: 'placement',
      },
    siteSEO,
    siteSettings: settings,
    isRootPage: false,
  })

  return buildNextMetadata(resolvedSEO)
}

export default async function PlacedStudentsDirectoryPage({
  searchParams,
}: PlacedStudentsDirectoryPageProps) {
  const params = await searchParams
  const currentPage = Math.max(1, parseInt(params.page || '1', 10) || 1)

  const [page, settings, siteSEO, payload] = await Promise.all([
    getPageBySlug('placement/students').then((p) => p || getPageBySlug('students')),
    getSiteSettings(),
    getSiteSEO(),
    getPayload(),
  ])

  const templateData = (page?.data as any) || placedStudentsDefaults
  const itemsPerPage =
    typeof templateData?.directory?.itemsPerPage === 'number' && templateData.directory.itemsPerPage > 0
      ? templateData.directory.itemsPerPage
      : 12

  // Query Placed Students collection with pagination
  let students: PlacedStudentCardItem[] = []
  let totalPages = 1

  try {
    const result = await payload.find({
      collection: 'placed-students',
      page: currentPage,
      limit: itemsPerPage,
      sort: 'order',
      depth: 1,
    })

    if (result.docs && result.docs.length > 0) {
      students = result.docs.map((doc: any, idx: number) => ({
        id: doc.id || `placed-${idx}`,
        name: doc.name || 'Student Name',
        department: doc.department || '',
        company: doc.company || '',
        package: doc.package || '',
        batchYear: doc.batchYear || '',
        studentPhoto: resolveMediaUrl(doc.studentPhoto),
      }))
      totalPages = result.totalPages
    } else if (currentPage === 1) {
      // Fallback to defaults when database collection has not been populated yet
      students = placementDefaults.placedStudents.students
      totalPages = 1
    }
  } catch (error) {
    console.error('Failed to query placed students collection:', error)
    students = placementDefaults.placedStudents.students
  }

  const resolvedSEO = resolvePageSEO({
    page: page
      ? {
        title: page.title,
        slug: page.slug,
        urlNamespace: (page as any).urlNamespace || 'placement',
        seo: (page as any).seo,
      }
      : {
        title: 'Placed Students Directory | KMCT College of Engineering',
        slug: 'students',
        urlNamespace: 'placement',
      },
    siteSEO,
    siteSettings: settings,
    isRootPage: false,
  })

  return (
    <>
      <JsonLd data={resolvedSEO.jsonLd} />
      <PlacedStudentsTemplate data={templateData}>
        <section id="placed-students-grid" className="w-full bg-background py-12 sm:py-16 md:py-20">
          <Container>
            <div className="mb-8 sm:mb-12 max-w-3xl">
              <SectionHeading
                eyebrow={templateData.directory?.eyebrow || 'PLACED STUDENTS'}
                title={templateData.directory?.title || 'All Placed Students'}
                showLine={false}
              />
              {templateData.directory?.description && (
                <p className="mt-2 text-xs sm:text-sm md:text-[15px] text-muted max-w-2xl leading-relaxed font-normal">
                  {templateData.directory.description}
                </p>
              )}
            </div>

            {students.length > 0 ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
                  {students.map((student, idx) => (
                    <PlacedStudentCard
                      key={student.id || `student-${idx}`}
                      student={student}
                      delay={0.03 * (idx % 4)}
                    />
                  ))}
                </div>

                {totalPages > 1 && (
                  <Pagination
                    totalPages={totalPages}
                    currentPage={currentPage}
                    baseUrl="/placement/students"
                    scrollToId="placed-students-grid"
                    scroll={true}
                  />
                )}
              </>
            ) : (
              <div className="text-center py-16">
                <p className="text-muted text-base">No placed student records found.</p>
              </div>
            )}
          </Container>
        </section>
      </PlacedStudentsTemplate>
    </>
  )
}
