'use client'

import React, { useState, useEffect, useCallback, useMemo } from 'react'
import { useDocumentInfo, useFormFields } from '@payloadcms/ui'
import type { UIFieldClientProps } from 'payload'
import {
  FiCalendar,
  FiExternalLink,
  FiPlusCircle,
  FiRefreshCw,
  FiInfo,
  FiZap,
  FiBookmark,
  FiLayers,
  FiCheckCircle,
} from 'react-icons/fi'

interface EventDocItem {
  id: string
  title: string
  date?: string | null
  type?: 'news' | 'event' | string
  category?: { title?: string } | string | null
  slug?: string
}

export const LinkedEventsPreview: React.FC<UIFieldClientProps> = (props) => {
  const { path } = props
  const docInfo = useDocumentInfo()

  // Resolve page ID and template
  const pageId = docInfo.id ? String(docInfo.id) : ''
  const pageTemplate = String(docInfo.data?.template || docInfo.initialData?.template || '')
  const pageTitle = String(docInfo.data?.title || docInfo.initialData?.title || 'This Page')

  // Derive template key & field paths
  const pathSegments = (path || '').split('.')
  const templateKey = pathSegments[0] || pageTemplate || 'nss'
  const sectionKey = pathSegments[1] || (templateKey === 'iedc' ? 'activities' : 'events')
  const pinnedFieldPath = `${templateKey}.${sectionKey}.pinnedEvents`

  // Subscribe to live pinnedEvents array in the current form
  const rawPinnedValue = useFormFields(([fields]) => fields?.[pinnedFieldPath]?.value)

  const pinnedIds: string[] = useMemo(() => {
    if (!Array.isArray(rawPinnedValue)) return []
    return rawPinnedValue
      .map((item: any) => {
        if (typeof item === 'string') return item
        if (typeof item === 'object' && item !== null) return String(item.id || item.value || '')
        return ''
      })
      .filter((id) => id.length > 0)
  }, [rawPinnedValue])

  // Component state
  const [dynamicEvents, setDynamicEvents] = useState<EventDocItem[]>([])
  const [pinnedDocsMap, setPinnedDocsMap] = useState<Record<string, EventDocItem>>({})
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)
  const [refreshKey, setRefreshKey] = useState<number>(0)

  // Fetch live events from /api/news-and-events
  const fetchEvents = useCallback(async () => {
    if (!pageId) return

    setLoading(true)
    setError(null)

    try {
      // 1. Fetch dynamic events tagged with this page
      const isDept = templateKey === 'department'
      const queryParams = isDept
        ? `where[or][0][targetPages][contains]=${encodeURIComponent(pageId)}&where[or][1][department][equals]=${encodeURIComponent(pageId)}&sort=-date&limit=15&depth=1`
        : `where[targetPages][contains]=${encodeURIComponent(pageId)}&sort=-date&limit=15&depth=1`

      const dynamicRes = await fetch(`/api/news-and-events?${queryParams}`, {
        credentials: 'include',
      })

      if (!dynamicRes.ok) {
        throw new Error(`Server returned HTTP ${dynamicRes.status}`)
      }

      const dynamicData = await dynamicRes.json()
      const fetchedDynamic: EventDocItem[] = (dynamicData?.docs || []).map((doc: any) => ({
        id: String(doc.id),
        title: doc.title || 'Untitled Event',
        date: doc.date,
        type: doc.type,
        category: doc.category,
        slug: doc.slug,
      }))

      setDynamicEvents(fetchedDynamic)

      // 2. Fetch any pinned events that weren't included in the dynamic response
      const knownIds = new Set(fetchedDynamic.map((d) => d.id))
      const missingPinnedIds = pinnedIds.filter((id) => !knownIds.has(id))

      const newPinnedMap: Record<string, EventDocItem> = {}
      fetchedDynamic.forEach((doc) => {
        newPinnedMap[doc.id] = doc
      })

      if (missingPinnedIds.length > 0) {
        // Fetch missing pinned docs by ID
        const idQuery = missingPinnedIds.map((id, idx) => `where[id][in][${idx}]=${id}`).join('&')
        const pinnedRes = await fetch(`/api/news-and-events?${idQuery}&depth=1`, {
          credentials: 'include',
        })

        if (pinnedRes.ok) {
          const pinnedData = await pinnedRes.json()
          ;(pinnedData?.docs || []).forEach((doc: any) => {
            newPinnedMap[String(doc.id)] = {
              id: String(doc.id),
              title: doc.title || 'Untitled Event',
              date: doc.date,
              type: doc.type,
              category: doc.category,
              slug: doc.slug,
            }
          })
        }
      }

      setPinnedDocsMap(newPinnedMap)
    } catch (err: any) {
      setError(err?.message || 'Failed to fetch linked events')
    } finally {
      setLoading(false)
    }
  }, [pageId, templateKey, pinnedIds])

  useEffect(() => {
    fetchEvents()
  }, [fetchEvents, refreshKey])

  // Compute final hybrid website simulation (Max 9 slots)
  const MAX_SLOTS = 9

  const simulatedSlots = useMemo(() => {
    const slots: { slotNumber: number; type: 'pinned' | 'dynamic'; item: EventDocItem }[] = []
    const pinnedSet = new Set<string>()

    // 1. Pinned events in exact order
    for (const pid of pinnedIds) {
      const doc = pinnedDocsMap[pid] || {
        id: pid,
        title: `Pinned Event (${pid.slice(-6)})`,
        date: null,
        type: 'event',
      }
      slots.push({ slotNumber: slots.length + 1, type: 'pinned', item: doc })
      pinnedSet.add(pid)
      if (slots.length >= MAX_SLOTS) break
    }

    // 2. Dynamic events auto-filling remaining slots (deduplicated)
    if (slots.length < MAX_SLOTS) {
      for (const dynDoc of dynamicEvents) {
        if (!pinnedSet.has(dynDoc.id)) {
          slots.push({ slotNumber: slots.length + 1, type: 'dynamic', item: dynDoc })
          if (slots.length >= MAX_SLOTS) break
        }
      }
    }

    return slots
  }, [pinnedIds, pinnedDocsMap, dynamicEvents])

  // Count active stats
  const pinnedCount = pinnedIds.length
  const autoFillCount = simulatedSlots.filter((s) => s.type === 'dynamic').length
  const totalSlotsUsed = simulatedSlots.length

  const formatDate = (dateStr?: string | null) => {
    if (!dateStr) return 'No date set'
    try {
      return new Date(dateStr).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    } catch {
      return String(dateStr)
    }
  }

  // URLs for navigation
  const createEventUrl = `/admin/collections/news-and-events/create`
  const manageEventsUrl = pageId
    ? `/admin/collections/news-and-events?where[targetPages][contains]=${encodeURIComponent(pageId)}`
    : `/admin/collections/news-and-events`

  return (
    <div className="linked-events-preview">
      {/* Header */}
      <div className="linked-events-preview__header">
        <div className="linked-events-preview__title-group">
          <div className="linked-events-preview__badge-row">
            <span className="linked-events-preview__status-pill linked-events-preview__status-pill--green">
              <FiCheckCircle style={{ fontSize: '0.85rem' }} />
              Live Website Feed Preview
            </span>
          </div>
          <h4 className="linked-events-preview__title">
            <FiLayers style={{ color: '#0ea5e9' }} />
            Active Cards on this Page ({totalSlotsUsed} / {MAX_SLOTS})
          </h4>
          <p className="linked-events-preview__subtitle">
            Preview of cards displayed on the live website. Pinned events occupy top slots;
            remaining slots are auto-filled by latest events tagged with this page in News &amp;
            Events.
          </p>
        </div>

        <div className="linked-events-preview__header-actions">
          <button
            type="button"
            className="linked-events-preview__refresh-btn"
            onClick={() => setRefreshKey((k) => k + 1)}
            disabled={loading}
            title="Refresh linked events preview"
          >
            <FiRefreshCw className={loading ? 'spin' : ''} />
            <span>{loading ? 'Refreshing...' : 'Refresh'}</span>
          </button>
        </div>
      </div>

      {/* Stats Summary Bar */}
      <div className="linked-events-preview__stats-bar">
        <div className="linked-events-preview__stat-item">
          <FiBookmark style={{ color: '#8b5cf6' }} />
          <span>
            Pinned Overrides: <strong>{pinnedCount}</strong>
          </span>
        </div>
        <div className="linked-events-preview__stat-item">
          <FiZap style={{ color: '#0ea5e9' }} />
          <span>
            Auto-Fill Stream: <strong>{autoFillCount}</strong>
          </span>
        </div>
        <div className="linked-events-preview__stat-item">
          <FiLayers style={{ color: '#10b981' }} />
          <span>
            Total Visible Cards: <strong>{totalSlotsUsed} / {MAX_SLOTS}</strong>
          </span>
        </div>
      </div>

      {/* Not saved yet alert */}
      {!pageId && (
        <div className="linked-events-preview__empty-card">
          <FiInfo style={{ fontSize: '1.5rem', color: '#0ea5e9' }} />
          <div className="linked-events-preview__empty-title">Page Not Saved Yet</div>
          <p className="linked-events-preview__empty-desc">
            Save this page document once to link events and enable live preview from News &amp;
            Events.
          </p>
        </div>
      )}

      {/* Error state */}
      {error && (
        <div
          className="linked-events-preview__empty-card"
          style={{ borderColor: 'rgba(239, 68, 68, 0.4)' }}
        >
          <div className="linked-events-preview__empty-title" style={{ color: '#ef4444' }}>
            Unable to load linked events
          </div>
          <p className="linked-events-preview__empty-desc">{error}</p>
        </div>
      )}

      {/* Empty State */}
      {pageId && !loading && simulatedSlots.length === 0 && !error && (
        <div className="linked-events-preview__empty-card">
          <FiCalendar style={{ fontSize: '1.75rem', color: '#94a3b8' }} />
          <div className="linked-events-preview__empty-title">No Events Currently Linked</div>
          <p className="linked-events-preview__empty-desc">
            No events are tagged for this page in <strong>News &amp; Events</strong>, and no events
            are pinned above. The website will display developer fallback events until you tag or pin
            events.
          </p>
          <a
            href={createEventUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="linked-events-preview__cta-btn linked-events-preview__cta-btn--primary"
            style={{ marginTop: '0.5rem' }}
          >
            <FiPlusCircle />
            <span>Create &amp; Tag Event for {pageTitle}</span>
          </a>
        </div>
      )}

      {/* Slots List */}
      {simulatedSlots.length > 0 && (
        <div className="linked-events-preview__list">
          {simulatedSlots.map(({ slotNumber, type, item }) => (
            <div
              key={item.id}
              className={`linked-events-preview__item ${
                type === 'pinned'
                  ? 'linked-events-preview__item--pinned'
                  : 'linked-events-preview__item--dynamic'
              }`}
            >
              <div className="linked-events-preview__item-left">
                <span className="linked-events-preview__slot-badge">#{slotNumber}</span>
                <div className="linked-events-preview__item-content">
                  <div className="linked-events-preview__item-title">{item.title}</div>
                  <div className="linked-events-preview__item-meta">
                    <span>{formatDate(item.date)}</span>
                    <span>&bull;</span>
                    <span
                      className={`linked-events-preview__type-pill ${
                        type === 'pinned'
                          ? 'linked-events-preview__type-pill--pinned'
                          : 'linked-events-preview__type-pill--dynamic'
                      }`}
                    >
                      {type === 'pinned' ? '📌 Pinned Override' : '⚡ Dynamic Auto-Fill'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="linked-events-preview__item-right">
                <a
                  href={`/admin/collections/news-and-events/${item.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="linked-events-preview__action-btn"
                  title="Open this event in News & Events collection (new tab)"
                >
                  <span>Edit Event</span>
                  <FiExternalLink />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Footer Quick Actions */}
      <div className="linked-events-preview__footer">
        <div className="linked-events-preview__footer-links">
          <a
            href={createEventUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="linked-events-preview__cta-btn linked-events-preview__cta-btn--primary"
          >
            <FiPlusCircle />
            <span>+ Add New Event</span>
          </a>

          <a
            href={manageEventsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="linked-events-preview__cta-btn linked-events-preview__cta-btn--secondary"
          >
            <FiExternalLink />
            <span>Manage All Tagged Events</span>
          </a>
        </div>

        <div className="linked-events-preview__tip">
          <strong>Tip:</strong> To remove an auto-linked event from this page, click{' '}
          <strong>Edit Event ↗</strong> and remove this page from <em>Target Pages</em>.
        </div>
      </div>
    </div>
  )
}

export default LinkedEventsPreview
