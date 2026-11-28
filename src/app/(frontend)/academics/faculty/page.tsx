import type { Metadata } from 'next'
import { Suspense } from 'react'
import Container from '@/components/layout/Container'
import { CategoryFilter } from '@/components/reusable/CategoryFilter'
import {
  FacultyGrid,
  FacultySkeleton,
  type FacultyItemData,
} from '@/components/sections/faculty'
import { getPayload } from '@/lib/payload/getPayload'
import { getPageBySlug } from '@/lib/pages/getPageBySlug'
import { getSiteSettings } from '@/lib/globals/getSiteSettings'
import { getSiteSEO } from '@/lib/globals/getSiteSEO'
import { resolvePageSEO } from '@/lib/seo/resolver'
import { buildNextMetadata } from '@/lib/seo/metadata'
import { JsonLd } from '@/components/seo/JsonLd'
import { FacultyTemplate } from '@/template/faculty/FacultyTemplate'
import { facultyDefaults } from '@/template/faculty/defaults'

export const dynamic = 'force-dynamic'

interface FacultyPageProps {
  searchParams: Promise<{
    category?: string
    search?: string
  }>
}

export async function generateMetadata(): Promise<Metadata> {
  const [page, settings, siteSEO] = await Promise.all([
    getPageBySlug('academics/faculty').then((p) => p || getPageBySlug('faculty')),
    getSiteSettings(),
    getSiteSEO(),
  ])

  const resolvedSEO = resolvePageSEO({
    page: page
      ? {
        title: page.title,
        slug: page.slug,
        urlNamespace: (page as any).urlNamespace || 'academics',
        seo: (page as any).seo,
      }
      : {
        title: 'Faculty Directory | KMCT College of Engineering',
        slug: 'faculty',
        urlNamespace: 'academics',
      },
    siteSEO,
    siteSettings: settings,
    isRootPage: false,
  })

  return buildNextMetadata(resolvedSEO)
}

function resolvePhotoUrl(image: any): string | null {
  if (!image) return null
  if (typeof image === 'string' && image.trim().length > 0) return image.trim()
  if (typeof image === 'object' && image !== null) {
    if (typeof image.url === 'string' && image.url.trim().length > 0) {
      return image.url.trim()
    }
    if (typeof image.filename === 'string' && image.filename.trim().length > 0) {
      return `/api/media/file/${image.filename.trim()}`
    }
  }
  return null
}

interface FacultyListProps {
  activeDepartmentSlug?: string
  searchQuery?: string
  departments: any[]
}

async function FacultyList({ activeDepartmentSlug, searchQuery = '', departments }: FacultyListProps) {
  const payload = await getPayload()

  // 1. Resolve active department ID from URL parameter
  let activeDepartmentId: string | null = null
  let activeDepartmentName: string | undefined = undefined

  if (activeDepartmentSlug) {
    const matchedDept = departments.find((dept: any) => dept.slug === activeDepartmentSlug)
    if (matchedDept && matchedDept.id) {
      activeDepartmentId = matchedDept.id
      activeDepartmentName = matchedDept.title
    }
  }

  // 2. Fetch faculty collection with filters
  let facultyMembers: FacultyItemData[] = []
  try {
    const whereClause: any = {
      _status: { equals: 'published' },
    }

    if (activeDepartmentId) {
      whereClause.department = { equals: activeDepartmentId }
    }

    if (searchQuery) {
      whereClause.or = [
        { name: { contains: searchQuery } },
        { designation: { contains: searchQuery } },
        { specialization: { contains: searchQuery } },
      ]
    }

    const facultyResult = await payload.find({
      collection: 'faculty' as any,
      where: whereClause,
      sort: 'order',
      limit: 150,
      depth: 1,
    })

    if (facultyResult.docs && facultyResult.docs.length > 0) {
      facultyMembers = facultyResult.docs.map((doc: any) => {
        const dept = doc.department
        const rawDeptTitle = dept && typeof dept === 'object' ? dept.title : undefined
        const deptTitle = rawDeptTitle
          ? rawDeptTitle.toLowerCase().startsWith('dept') || rawDeptTitle.toLowerCase().startsWith('department')
            ? rawDeptTitle
            : `Department of ${rawDeptTitle}`
          : undefined
        const deptSlug = dept && typeof dept === 'object' ? dept.slug : undefined

        return {
          id: doc.id,
          name: doc.name,
          designation: doc.designation,
          departmentId: dept && typeof dept === 'object' ? dept.id : dept,
          departmentName: deptTitle,
          departmentSlug: deptSlug,
          imageUrl: resolvePhotoUrl(doc.image),
          imageAlt: doc.name,
          email: doc.email || null,
          specialization: doc.specialization || null,
          pdfUrl: resolvePhotoUrl(doc.profilePdf || doc.pdf || doc.cv || doc.file),
          order: doc.order || 0,
        }
      })
    }
  } catch (_e) {
    facultyMembers = []
  }

  return (
    <FacultyGrid
      items={facultyMembers}
      searchQuery={searchQuery}
      departmentName={activeDepartmentName}
    />
  )
}

export default async function FacultyDirectoryPage({ searchParams }: FacultyPageProps) {
  const params = await searchParams
  const activeDepartmentSlug = params.category
  const searchQuery = params.search?.trim() || ''

  const payload = await getPayload()

  // 1. Fetch optional CMS Page for Faculty ('academics/faculty' or 'faculty')
  const page = await getPageBySlug('academics/faculty').then((p) => p || getPageBySlug('faculty'))
  const [settings, siteSEO] = await Promise.all([getSiteSettings(), getSiteSEO()])

  // 2. Fetch all department pages for category tabs
  let departments: any[] = []
  try {
    const departmentsResult = await payload.find({
      collection: 'pages' as any,
      where: {
        template: { equals: 'department' },
        _status: { equals: 'published' },
      },
      sort: 'title',
      limit: 100,
      depth: 0,
    })
    departments = departmentsResult.docs || []
  } catch (_e) {
    departments = []
  }

  // 3. Build SEO and Schema
  const resolvedSEO = resolvePageSEO({
    page: page
      ? {
        title: page.title,
        slug: page.slug,
        urlNamespace: (page as any).urlNamespace || 'academics',
        seo: (page as any).seo,
      }
      : {
        title: 'Faculty Directory | KMCT College of Engineering',
        slug: 'faculty',
        urlNamespace: 'academics',
      },
    siteSEO,
    siteSettings: settings,
    isRootPage: false,
  })

  const jsonLdData = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Faculty Directory | KMCT College of Engineering',
    description:
      'Meet our experienced faculty, academic mentors, professors, and department heads at KMCT College of Engineering.',
    url: `${process.env.NEXT_PUBLIC_SERVER_URL || ''}/academics/faculty`,
  }

  // Format departments into CategoryFilter options
  const categoryFilterOptions = departments.map((d: any) => ({
    id: d.id,
    title: d.title,
    slug: d.slug,
  }))

  // Inner layout with CategoryFilter and FacultyGrid
  const content = (
    <div className="pt-6 pb-20 md:pb-28">
      <Container>
        {/* Department Filter Tabs & Search Bar */}
        <div className="mb-8 md:mb-10">
          <CategoryFilter
            categories={categoryFilterOptions}
            activeCategory={activeDepartmentSlug}
            baseUrl="/academics/faculty"
            allLabel="All Departments"
            searchPlaceholder="Search faculty by name, role or research..."
            showSearch={true}
          />
        </div>

        {/* Faculty Grid with Suspense */}
        <Suspense
          key={`${activeDepartmentSlug || 'all'}-${searchQuery}`}
          fallback={<FacultySkeleton count={8} />}
        >
          <FacultyList
            activeDepartmentSlug={activeDepartmentSlug}
            searchQuery={searchQuery}
            departments={departments}
          />
        </Suspense>
      </Container>
    </div>
  )

  return (
    <>
      {resolvedSEO && <JsonLd data={resolvedSEO.jsonLd} />}
      <JsonLd data={jsonLdData} />

      {/* Render via FacultyTemplate if configured in CMS Page, else render standalone with defaults */}
      {page && page.template === 'faculty' ? (
        <FacultyTemplate data={(page as any).data}>
          {content}
        </FacultyTemplate>
      ) : (
        <main data-template="faculty" className="bg-white min-h-screen">
          <div className="pt-12 md:pt-20 pb-4">
            <Container>
              <div className="max-w-4xl">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-dark tracking-tight">
                  {facultyDefaults.hero.title}
                </h1>
                <p className="mt-4 text-muted text-sm sm:text-base leading-relaxed">
                  {facultyDefaults.hero.description}
                </p>
              </div>
            </Container>
          </div>
          {content}
        </main>
      )}
    </>
  )
}
