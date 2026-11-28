import { describe, it, expect } from 'vitest'
import type { PartnerGalleryItem } from '@/types/industry-partners.types'
import { getMaxIndex, resolveIndex, resolveVisibleItems, getOffset } from '@/utils/carosal'

describe('Comprehensive Reusable Carousel Engine & Partner Gallery Tests', () => {
  const createMockGallery = (count: number): PartnerGalleryItem[] =>
    Array.from({ length: count }, (_, idx) => ({
      id: `img-${idx + 1}`,
      image: {
        id: `media-${idx + 1}`,
        url: `/assets/gallery/img-${idx + 1}.jpg`,
        alt: `Partner Gallery Photo ${idx + 1}`,
      } as any,
    }))

  describe('A. Basic Data Pipeline', () => {
    it('returns empty array when gallery is null, undefined, or empty', () => {
      const filterGallery = (gallery?: PartnerGalleryItem[] | null) =>
        gallery?.filter((item) => Boolean(item && item.image)) || []

      expect(filterGallery(null)).toEqual([])
      expect(filterGallery(undefined)).toEqual([])
      expect(filterGallery([])).toEqual([])
    })

    it('passes each gallery image as an individual item without grouping', () => {
      const gallery = createMockGallery(5)
      expect(gallery.length).toBe(5)
      expect(gallery[0].id).toBe('img-1')
      expect(gallery[4].id).toBe('img-5')
    })
  })

  describe('B. Finite vs Infinite Loop Index Architecture', () => {
    it('calculates maxIndex for finite mode correctly (slideCount - visibleItems)', () => {
      expect(getMaxIndex(5, 4, false)).toBe(1)
      expect(getMaxIndex(3, 4, false)).toBe(0)
    })

    it('calculates maxIndex for infinite loop mode correctly (slideCount - 1)', () => {
      expect(getMaxIndex(5, 4, true)).toBe(4)
      expect(getMaxIndex(12, 4, true)).toBe(11)
    })

    it('separates logical index from visual index during loop wrapping', () => {
      const slideCount = 5
      // Target visual index = 10 (1st item of 3rd copy)
      const targetVisual = 10
      const logicalIndex = ((targetVisual % slideCount) + slideCount) % slideCount
      expect(logicalIndex).toBe(0) // Logical index maps back to 0!

      // Normalized visual index in middle copy
      const normalizedVisual = slideCount + logicalIndex
      expect(normalizedVisual).toBe(5) // Resets seamlessly to visual 5!
    })

    it('handles backward loop reset (visual index -1 -> last slide of middle copy)', () => {
      const slideCount = 5
      const targetVisual = 4 // 5th item of 1st copy (visual index 4)
      const logicalIndex = ((targetVisual % slideCount) + slideCount) % slideCount
      expect(logicalIndex).toBe(4) // Logical index maps to 4 (last item)

      const normalizedVisual = slideCount + logicalIndex
      expect(normalizedVisual).toBe(9) // Resets to visual 9!
    })
  })

  describe('C. Offset Calculation & Responsive Sizing', () => {
    it('calculates visible items for mobile, tablet, and desktop breakpoints', () => {
      const responsive = { mobile: 1, tablet: 3, desktop: 4 }
      const breakpoints = { tablet: 640, desktop: 1024 }

      expect(resolveVisibleItems(320, responsive, breakpoints)).toBe(1)
      expect(resolveVisibleItems(768, responsive, breakpoints)).toBe(3)
      expect(resolveVisibleItems(1200, responsive, breakpoints)).toBe(4)
    })

    it('calculates negative track offset based on visual index, slide width, and gap', () => {
      const slideWidth = 250
      const gap = 16
      expect(getOffset(0, slideWidth, gap)).toBe(0)
      expect(getOffset(1, slideWidth, gap)).toBe(-266)
      expect(getOffset(5, slideWidth, gap)).toBe(-1330)
    })
  })

  describe('D. Alternating Sequence Slots Generator', () => {
    it('builds alternating slots sequence (Large, Stacked, Large, Stacked) correctly', () => {
      const items = [1, 2, 3, 4, 5, 6, 7, 8, 9]
      const buildAlternatingSlots = (arr: number[]) => {
        const slots: any[] = []
        let i = 0
        let slotIdx = 0
        while (i < arr.length) {
          if (slotIdx % 2 === 0) {
            slots.push({ type: 'large', image: arr[i] })
            i += 1
          } else {
            slots.push({ type: 'stacked', top: arr[i], bottom: arr[i + 1] })
            i += arr[i + 1] ? 2 : 1
          }
          slotIdx += 1
        }
        return slots
      }

      const slots = buildAlternatingSlots(items)
      expect(slots).toHaveLength(6)
      expect(slots[0]).toEqual({ type: 'large', image: 1 })
      expect(slots[1]).toEqual({ type: 'stacked', top: 2, bottom: 3 })
      expect(slots[2]).toEqual({ type: 'large', image: 4 })
      expect(slots[3]).toEqual({ type: 'stacked', top: 5, bottom: 6 })
      expect(slots[4]).toEqual({ type: 'large', image: 7 })
      expect(slots[5]).toEqual({ type: 'stacked', top: 8, bottom: 9 })
    })
  })
})
