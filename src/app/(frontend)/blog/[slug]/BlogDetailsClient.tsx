'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import { useLivePreview, RefreshRouteOnSave } from '@payloadcms/live-preview-react'
import BlogDetailsView from './BlogDetailsView'

export interface BlogDetailsClientProps {
  initialPost: any
  templateData?: any
  relatedPosts?: any[]
}

export function BlogDetailsClient({
  initialPost,
  templateData,
  relatedPosts = [],
}: BlogDetailsClientProps) {
  const router = useRouter()
  const serverURL =
    process.env.NEXT_PUBLIC_SERVER_URL ||
    (typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000')

  // Real-time live preview subscription from Payload Admin postMessage stream
  const { data: livePost } = useLivePreview<any>({
    initialData: initialPost,
    serverURL,
    depth: 2,
  })

  return (
    <>
      <RefreshRouteOnSave refresh={() => router.refresh()} serverURL={serverURL} />
      <BlogDetailsView
        post={livePost || initialPost}
        templateData={templateData}
        relatedPosts={relatedPosts}
      />
    </>
  )
}
export default BlogDetailsClient
