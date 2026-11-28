import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { logger } from '@/lib/logger'

export const GET = async (_request: Request) => {
  try {
    const payload = await getPayload({
      config: configPromise,
    })

    if (!payload) {
      return Response.json(
        { error: 'CMS instance unavailable' },
        { status: 503 },
      )
    }

    return Response.json({
      message: 'This is an example of a custom route.',
    })
  } catch (error) {
    logger.error('API Route GET /my-route failed', error, { route: '/my-route' })
    return Response.json(
      { error: 'An unexpected error occurred processing your request.' },
      { status: 500 },
    )
  }
}

