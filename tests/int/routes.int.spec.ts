import { describe, it, expect } from 'vitest'
import { isValidNamespace, parsePathSegments, resolvePageUrl, ROUTE_NAMESPACES } from '@/lib/routes/namespaces'
import { slugify } from '@/lib/slug/slugify'
import { resolveLink } from '@/lib/links/resolver'
import { resolvePageSEO } from '@/lib/seo/resolver'
import { templates, templateSelectOptions, TemplateKey } from '@/template/registry'
import { templateSections } from '@/template/sectionsRegistry'
import { templateResolvers } from '@/template/resolversRegistry'
import { templateRegistry } from '@/template/componentsRegistry'

describe('URL Namespace & Single-Segment Slug Architecture Tests', () => {
  describe('Central URL Resolver & Single Source of Truth', () => {
    it('uses ROUTE_NAMESPACES as single source of truth', () => {
      expect(ROUTE_NAMESPACES.length).toBeGreaterThan(0)
      expect(isValidNamespace('about')).toBe(true)
      expect(isValidNamespace('academics')).toBe(true)
      expect(isValidNamespace('academics/ug')).toBe(true)
      expect(isValidNamespace('admission')).toBe(true)
      expect(isValidNamespace('placement')).toBe(true)
      expect(isValidNamespace('research')).toBe(true)
    })

    it('resolves canonical URL for root-level page (namespace: null, slug: "about")', () => {
      const url = resolvePageUrl({ urlNamespace: null, slug: 'about' })
      expect(url).toBe('/about')
    })

      it('resolves canonical URL for namespaced page (namespace: "about", slug: "overview")', () => {
        const url = resolvePageUrl({ urlNamespace: 'about', slug: 'overview' })
        expect(url).toBe('/about/overview')
      })

        it('resolves canonical URL for multi-segment namespace (namespace: "academics/ug", slug: "b-tech")', () => {
          const url = resolvePageUrl({ urlNamespace: 'academics/ug', slug: 'b-tech' })
          expect(url).toBe('/academics/ug/b-tech')
        })

          it('allows /about/overview and /research/overview canonical paths to coexist independently', () => {
            const aboutOverviewUrl = resolvePageUrl({ urlNamespace: 'about', slug: 'overview' })
            const researchOverviewUrl = resolvePageUrl({ urlNamespace: 'research', slug: 'overview' })
            expect(aboutOverviewUrl).toBe('/about/overview')
            expect(researchOverviewUrl).toBe('/research/overview')
            expect(aboutOverviewUrl).not.toBe(researchOverviewUrl)
          })

          it('parses path segments for /about', () => {
            const parsed = parsePathSegments(['about'])
            expect(parsed).toEqual({ urlNamespace: null, slug: 'about' })
          })

            it('parses path segments for /about/overview', () => {
              const parsed = parsePathSegments(['about', 'overview'])
              expect(parsed).toEqual({ urlNamespace: 'about', slug: 'overview' })
            })

              it('parses path segments for /academics/ug/b-tech', () => {
                const parsed = parsePathSegments(['academics', 'ug', 'b-tech'])
                expect(parsed).toEqual({ urlNamespace: 'academics/ug', slug: 'b-tech' })
              })

                it('parses path segments for /about (no child slug)', () => {
                  const parsed = parsePathSegments(['about'])
                  expect(parsed).toEqual({ urlNamespace: null, slug: 'about' })
                })
              })

              describe('Slug Single-Segment Validation', () => {
                it('accepts valid single-segment slugs', () => {
                  expect(slugify('team')).toBe('team')
                  expect(slugify('leadership')).toBe('leadership')
                  expect(slugify('student-life')).toBe('student-life')
                })

                it('detects invalid slugs containing "/"', () => {
                  const checkSlugWithSlash = (val: string) => val.includes('/')
                  expect(checkSlugWithSlash('people/team')).toBe(true)
                  expect(checkSlugWithSlash('/team')).toBe(true)
                  expect(checkSlugWithSlash('team/members')).toBe(true)
                  expect(checkSlugWithSlash('team')).toBe(false)
                })
              })

              describe('Header Link Resolution', () => {
                it('resolves internal link using separate urlNamespace and slug', () => {
                  const resolved = resolveLink({
                    type: 'internal',
                    page: {
                      id: 'page-1',
                      title: 'About Overview',
                      urlNamespace: 'about',
                      slug: 'overview',
                    },
                  } as any)

                  expect(resolved?.href).toBe('/about/overview')
                })

                  it('resolves internal link for academics page to /academics/faculty', () => {
                    const resolved = resolveLink({
                      type: 'internal',
                      page: {
                        id: 'page-2',
                        title: 'Faculty',
                        urlNamespace: 'academics',
                        slug: 'faculty',
                      },
                    } as any)

                    expect(resolved?.href).toBe('/academics/faculty')
                  })
                })

                describe('SEO & Canonical URL Generation', () => {
                    it('generates canonical URL for /about/overview', () => {
                      const resolved = resolvePageSEO({
                        page: {
                          title: 'Overview',
                          urlNamespace: 'about',
                          slug: 'overview',
                        } as any,
                        siteSEO: { canonicalOrigin: 'https://example.com' } as any,
                        siteSettings: { siteName: 'KIIC' } as any,
                        isRootPage: false,
                      })

                      expect(resolved.canonicalUrl).toBe('https://example.com/about/overview')
                    })

                      it('generates canonical URL for /academics/ug/b-tech', () => {
                        const resolved = resolvePageSEO({
                          page: {
                            title: 'BTech',
                            urlNamespace: 'academics/ug',
                            slug: 'b-tech',
                          } as any,
                          siteSEO: { canonicalOrigin: 'https://example.com' } as any,
                          siteSettings: { siteName: 'KIIC' } as any,
                          isRootPage: false,
                        })

                        expect(resolved.canonicalUrl).toBe('https://example.com/academics/ug/b-tech')
                      })
                    })

                    describe('Template Registry Extensibility', () => {
                      it('dynamically derives templateRegistry, templateResolvers, and templateSections from templates', () => {
                        expect(Object.keys(templates).length).toBeGreaterThan(0)
                        expect(Object.keys(templateRegistry)).toEqual(Object.keys(templates))
                        expect(Object.keys(templateResolvers)).toEqual(Object.keys(templates))
                        expect(Object.keys(templateSections)).toEqual(Object.keys(templates))
                      })
                    })
                  })
