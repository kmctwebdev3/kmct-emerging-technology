import React from 'react'

type JsonLdProps = {
  data?: Record<string, unknown> | Record<string, unknown>[] | null
}

export function JsonLd({ data }: JsonLdProps) {
  if (!data || (Array.isArray(data) && data.length === 0)) {
    return null
  }

  const json = JSON.stringify(data)

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: json.replace(/</g, '\\u003c'),
      }}
    />
  )
}

export default JsonLd
