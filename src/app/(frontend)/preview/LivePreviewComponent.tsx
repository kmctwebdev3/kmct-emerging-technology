'use client'

import React, { useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { useLivePreview, RefreshRouteOnSave } from '@payloadcms/live-preview-react'
import { PageRenderer } from '@/components/pages/PageRenderer'
import { resolvePageData } from '@/lib/pages/resolvePage'
import type { PageRecord } from '@/lib/pages/types'

interface LivePreviewProps {
  initialDoc: Record<string, any>
  fallbackPage: PageRecord
  userEmail?: string
}

class PreviewErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error: any) {
    console.warn('[Live Preview] Caught render error during draft edit:', error)
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }
    return this.props.children
  }
}

export const LivePreviewComponent: React.FC<LivePreviewProps> = ({
  initialDoc,
  fallbackPage,
  userEmail,
}) => {
  const router = useRouter()
  const serverURL =
    process.env.NEXT_PUBLIC_SERVER_URL ||
    (typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000')

  // Real-time live preview subscription from Payload Admin postMessage stream
  const { data: liveData } = useLivePreview<Record<string, any>>({
    initialData: initialDoc,
    serverURL,
    depth: 2,
  })

  // Dynamically resolve updated page data on every keystroke
  const page: PageRecord = useMemo(() => {
    try {
      if (liveData) {
        const mergedDoc = {
          ...initialDoc,
          ...fallbackPage,
          ...liveData,
          template: liveData.template || initialDoc?.template || fallbackPage.template,
          pageType: liveData.pageType || initialDoc?.pageType || fallbackPage.pageType || 'template',
        }
        if (mergedDoc.template || mergedDoc.pageType === 'custom') {
          return resolvePageData(mergedDoc)
        }
      }
    } catch (_err) {
      // If incomplete data during intermediate keystroke, fall back gracefully
    }
    return fallbackPage
  }, [liveData, initialDoc, fallbackPage])


  return (
    <div className="relative min-h-screen">
      <RefreshRouteOnSave refresh={() => router.refresh()} serverURL={serverURL} />

      {/* Floating Real-Time Preview Badge */}
      <div className="fixed bottom-4 right-4 z-50 flex items-center gap-2 rounded-full bg-slate-900/95 px-4 py-2 text-xs font-semibold text-white shadow-2xl backdrop-blur-md border border-slate-700">
        <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping"></span>
        <span>Real-Time Preview: /{page.slug || initialDoc.slug}</span>
        {userEmail && <span className="text-slate-400">({userEmail})</span>}
      </div>

      {/* Live Rendered React Template with Error Boundary */}
      <PreviewErrorBoundary fallback={<PageRenderer page={fallbackPage} isPreview />}>
        <PageRenderer page={page} isPreview />
      </PreviewErrorBoundary>
    </div>
  )
}

export default LivePreviewComponent
