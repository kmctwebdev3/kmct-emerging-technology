import type { Metadata } from 'next'
import { Suspense } from 'react'
import { getPageBySlug } from '@/lib/pages/getPageBySlug'
import { getSiteSettings } from '@/lib/globals/getSiteSettings'
import { getSiteSEO } from '@/lib/globals/getSiteSEO'
import { buildNextMetadata } from '@/lib/seo/metadata'
import { JsonLd } from '@/components/seo/JsonLd'
import { GalleryTemplate } from '@/template/gallery/GalleryTemplate'
import { galleryDefaults } from '@/template/gallery/defaults'
import { CategoryFilter } from '@/components/reusable/CategoryFilter'
import Container from '@/components/layout/Container'
import { getGalleryCategories, resolveGalleryListingSEO } from '@/lib/gallery/queries'
import { GalleryAlbumsSection } from '@/components/sections/gallery/GalleryAlbumsSection'
import { AlbumGridSkeleton } from '@/components/sections/gallery/AlbumGridSkeleton'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const [page, settings, siteSEO] = await Promise.all([
    getPageBySlug('gallery'),
    getSiteSettings(),
    getSiteSEO(),
  ])

  const resolvedSEO = resolveGalleryListingSEO(page, settings, siteSEO)
  return buildNextMetadata(resolvedSEO)
}

export default async function GalleryListingPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>
}) {
  const { category: activeCategorySlug } = await searchParams

  const [page, settings, siteSEO, categories] = await Promise.all([
    getPageBySlug('gallery'),
    getSiteSettings(),
    getSiteSEO(),
    getGalleryCategories(),
  ])

  const templateData = (page?.data as any) || galleryDefaults
  const resolvedSEO = resolveGalleryListingSEO(page, settings, siteSEO)

  return (
    <>
      <JsonLd data={resolvedSEO.jsonLd} />

      <GalleryTemplate data={templateData}>
        <section className="bg-white relative z-10 pt-12 md:pt-16 pb-20 md:pb-28">
          {categories.length > 0 && (
            <Container className="mb-8 md:mb-12">
              <CategoryFilter
                categories={categories}
                activeCategory={activeCategorySlug}
                baseUrl="/gallery"
                allLabel="All Albums"
                showSearch={false}
              />
            </Container>
          )}

          <Suspense key={activeCategorySlug || 'all-albums'} fallback={<AlbumGridSkeleton />}>
            <GalleryAlbumsSection categorySlug={activeCategorySlug} />
          </Suspense>
        </section>
      </GalleryTemplate>
    </>
  )
}
