import { getPayload } from 'payload'
import config from '@/payload.config'
import type { User } from '@/types/payload-types'

import { cookies as getCookies } from 'next/headers'

export interface PreviewAuthResult {
  authorized: boolean
  user: User | null
}

/**
 * Server-side authorization check for draft preview access.
 * Verifies that the incoming request contains a valid Payload authenticated session
 * belonging to a user with either 'admin' or 'editor' role.
 *
 * @param headers - Next.js request headers
 */
export async function verifyPreviewAuthorization(
  headers?: Headers,
): Promise<PreviewAuthResult> {
  try {
    const payloadConfig = await config
    const payload = await getPayload({ config: payloadConfig })

    let effectiveHeaders = headers
    try {
      const cookieStore = await getCookies()
      const allCookies = cookieStore.getAll()
      if (allCookies.length > 0) {
        const cookieString = allCookies.map((c) => `${c.name}=${c.value}`).join('; ')
        const h = new Headers(headers)
        h.set('cookie', cookieString)
        effectiveHeaders = h
      }
    } catch (_cookieErr) {}

    const { user } = await payload.auth({ headers: effectiveHeaders || new Headers() })

    if (!user) {
      return { authorized: false, user: null }
    }

    // Role check: Only Admin and Editor roles are permitted to preview draft content
    const role = (user as User).role
    if (role === 'admin' || role === 'editor') {
      return { authorized: true, user: user as User }
    }

    return { authorized: false, user: null }
  } catch (_error) {
    return { authorized: false, user: null }
  }
}
