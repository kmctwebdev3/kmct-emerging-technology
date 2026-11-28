import { getPayload as getPayloadClient, type Payload } from 'payload'
import config from '@/payload.config'

/**
 * Server-side Payload Local API Helper.
 * Use this helper in Next.js Server Components, Route Handlers, and Server Actions
 * to interact directly with Payload CMS without HTTP network overhead.
 */
export async function getPayload(): Promise<Payload> {
  const payloadConfig = await config
  return getPayloadClient({ config: payloadConfig })
}
