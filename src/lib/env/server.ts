/**
 * Server-Side Environment Variable Validation
 *
 * Enforces strict environment variable validation on the server side.
 * Prevents application startup if required secrets are missing or invalid.
 * Ensures secret values are NEVER exposed or logged.
 */

interface ServerEnv {
  DATABASE_URL: string
  PAYLOAD_SECRET: string
  NODE_ENV: 'development' | 'production' | 'test'
}

let cachedEnv: ServerEnv | null = null

export function getServerEnv(): ServerEnv {
  if (cachedEnv) {
    return cachedEnv
  }

  // Ensure this module is only evaluated on the server side
  if (typeof window !== 'undefined') {
    throw new Error(
      '[SECURITY ERROR] Server environment variables cannot be accessed on the client side.',
    )
  }

  const DATABASE_URL = process.env.DATABASE_URL?.trim()
  const PAYLOAD_SECRET = process.env.PAYLOAD_SECRET?.trim()
  const NODE_ENV = (process.env.NODE_ENV || 'development') as ServerEnv['NODE_ENV']

  const missing: string[] = []

  if (!DATABASE_URL) {
    missing.push('DATABASE_URL')
  }

  if (!PAYLOAD_SECRET) {
    missing.push('PAYLOAD_SECRET')
  }

  if (missing.length > 0) {
    throw new Error(
      `[FATAL] Missing required server environment variable(s): ${missing.join(
        ', ',
      )}. Please configure them in your environment or .env.local file.`,
    )
  }

  // Minimum secret length validation for production security
  if (NODE_ENV === 'production' && PAYLOAD_SECRET!.length < 16) {
    throw new Error(
      '[SECURITY ERROR] PAYLOAD_SECRET must be at least 16 characters long in production.',
    )
  }

  cachedEnv = {
    DATABASE_URL: DATABASE_URL!,
    PAYLOAD_SECRET: PAYLOAD_SECRET!,
    NODE_ENV,
  }

  return cachedEnv
}
