import { permanentRedirect } from 'next/navigation'

export const dynamic = 'force-dynamic'

interface FacultyRedirectProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function FacultyRedirect({ searchParams }: FacultyRedirectProps) {
  const params = await searchParams
  const query = new URLSearchParams()

  for (const [key, value] of Object.entries(params)) {
    if (typeof value === 'string') {
      query.set(key, value)
    } else if (Array.isArray(value)) {
      value.forEach((v) => query.append(key, v))
    }
  }

  const qs = query.toString()
  permanentRedirect(`/academics/faculty${qs ? `?${qs}` : ''}`)
}
