import { describe, it, expect } from 'vitest'

describe('Institution-Based IEDCs 9-Item Pagination Logic', () => {
  const PAGE_SIZE = 9

  it('calculates total pages correctly for 14 institutions (2 pages)', () => {
    const totalItems = 14
    const totalPages = Math.ceil(totalItems / PAGE_SIZE)
    expect(totalPages).toBe(2)
  })

  it('slices first page (items 0 to 8)', () => {
    const items = Array.from({ length: 14 }, (_, i) => ({ id: `id-${i}`, name: `IEDC ${i + 1}` }))
    const page1 = items.slice(0 * PAGE_SIZE, 1 * PAGE_SIZE)
    expect(page1).toHaveLength(9)
    expect(page1[0].name).toBe('IEDC 1')
    expect(page1[8].name).toBe('IEDC 9')
  })

  it('slices second page (items 9 to 13)', () => {
    const items = Array.from({ length: 14 }, (_, i) => ({ id: `id-${i}`, name: `IEDC ${i + 1}` }))
    const page2 = items.slice(1 * PAGE_SIZE, 2 * PAGE_SIZE)
    expect(page2).toHaveLength(5)
    expect(page2[0].name).toBe('IEDC 10')
    expect(page2[4].name).toBe('IEDC 14')
  })
})
