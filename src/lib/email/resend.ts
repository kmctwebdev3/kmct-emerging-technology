import { Resend } from 'resend'

let cachedResend: Resend | null = null
let cachedApiKey: string | undefined

/**
 * Lazily returns a Resend client using the current RESEND_API_KEY.
 * Instantiating inside a function rather than at module scope prevents Next.js
 * build-time route data collection from failing when RESEND_API_KEY is unset.
 */
export function getResendClient(): Resend {
  if (typeof window !== 'undefined') {
    throw new Error(
      '[SECURITY ERROR] Server email client cannot be initialized on the client side.',
    )
  }

  const apiKey = process.env.RESEND_API_KEY?.trim()

  if (!apiKey) {
    throw new Error('RESEND_API_KEY is not configured.')
  }

  if (!cachedResend || cachedApiKey !== apiKey) {
    cachedResend = new Resend(apiKey)
    cachedApiKey = apiKey
  }

  return cachedResend
}
