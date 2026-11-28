'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import { useLivePreview, RefreshRouteOnSave } from '@payloadcms/live-preview-react'
import NewsEventDetailsView from './NewsEventDetailsView'

export interface NewsEventDetailsClientProps {
  initialItem: any
  upcomingEvents?: any[]
}

export function NewsEventDetailsClient({
  initialItem,
  upcomingEvents = [],
}: NewsEventDetailsClientProps) {
  const router = useRouter()
  const serverURL =
    process.env.NEXT_PUBLIC_SERVER_URL ||
    (typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000')

  // Real-time live preview subscription from Payload Admin postMessage stream
  const { data: liveItem } = useLivePreview<any>({
    initialData: initialItem,
    serverURL,
    depth: 2,
  })

  return (
    <>
      <RefreshRouteOnSave refresh={() => router.refresh()} serverURL={serverURL} />
      <NewsEventDetailsView
        item={liveItem || initialItem}
        upcomingEvents={upcomingEvents}
      />
    </>
  )
}
export default NewsEventDetailsClient
