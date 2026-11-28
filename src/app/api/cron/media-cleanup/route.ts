import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { cleanupOrphanedMedia, identifyOrphanedMedia } from '@/lib/media/media.cleanup'
import { NextResponse } from 'next/server'
import crypto from 'node:crypto'

// Vercel Serverless Function Max Duration (Vercel Hobby=10s, Pro=60s)
// Batched sweeps finish deterministically within 15-30s.
export const maxDuration = 60
export const dynamic = 'force-dynamic'

/**
 * Constant-time comparison between incoming Authorization header and expected secret.
 * Protects against side-channel micro-timing analysis attacks.
 */
function isValidCronAuth(authHeader: string | null, secret: string): boolean {
  if (!authHeader || typeof authHeader !== 'string') return false

  const expectedHeader = `Bearer ${secret}`
  const authBuffer = Buffer.from(authHeader)
  const expectedBuffer = Buffer.from(expectedHeader)

  // timingSafeEqual requires buffers of identical length
  if (authBuffer.length !== expectedBuffer.length) {
    return false
  }

  return crypto.timingSafeEqual(authBuffer, expectedBuffer)
}

export async function GET(req: Request) {
  const authHeader = req.headers.get('authorization')
  const cronSecret = process.env.CRON_SECRET?.trim()

  // STRICT FAIL-CLOSED SECURITY:
  // In all environments, CRON_SECRET must be configured and matched in constant time.
  // Never fail open, regardless of NODE_ENV.
  if (!cronSecret) {
    console.error('[SECURITY ERROR] CRON_SECRET is not configured in environment. Denying access.')
    return new NextResponse('Unauthorized: Server security configuration error', { status: 401 })
  }

    if (!isValidCronAuth(authHeader, cronSecret)) {
      return new NextResponse('Unauthorized', { status: 401 })
    }

    try {
      const payload = await getPayload({ config: configPromise })

      console.log('[Cron] Starting Media Lifecycle Sweep...')

      // 1. Identify and mark media that is no longer referenced anywhere (Batch limited to 50 items)
      const identification = await identifyOrphanedMedia(payload, { batchSize: 50, gracePeriodHours: 24 })

    // 2. Permanently delete media that has been orphaned for >7 days (Batch limited to 50 items)
    const cleanup = await cleanupOrphanedMedia(payload, { batchSize: 50, daysThreshold: 7 })

    return NextResponse.json({
      success: true,
      message: 'Media lifecycle sweep completed successfully.',
      identification,
      cleanup,
    })
  } catch (error) {
    console.error('[Cron] Media Cleanup Error:', error)
    return NextResponse.json({ success: false, error: 'Internal Server Error' }, { status: 500 })
  }
}
