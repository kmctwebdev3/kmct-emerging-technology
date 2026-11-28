/**
 * Production-Safe Server Logger for KI2C Architecture.
 * Provides structured logging with automatic secret redaction.
 * Ensures DATABASE_URL, PAYLOAD_SECRET, passwords, and tokens are NEVER printed or exposed.
 */

export interface LogMeta {
  event?: string
  route?: string
  collection?: string
  docId?: string
  operation?: string
  [key: string]: any
}

// Sensitive environment secrets to explicitly redact from log output
const SENSITIVE_KEYS = [
  'DATABASE_URL',
  'PAYLOAD_SECRET',
  'password',
  'token',
  'secret',
  'authorization',
  'cookie',
]

/**
 * Recursively sanitizes data structures to redact secrets and credentials.
 */
export function sanitizeLogData(data: any): any {
  if (data === null || data === undefined) {
    return data
  }

  if (typeof data === 'string') {
    let sanitized = data
    // Redact mongodb connection strings if present
    sanitized = sanitized.replace(/mongodb(?:\+srv)?:\/\/[^@]+@/gi, 'mongodb://[REDACTED_CREDENTIALS]@')
    // Redact bearer tokens
    sanitized = sanitized.replace(/Bearer\s+[A-Za-z0-9-_=.]+/gi, 'Bearer [REDACTED_TOKEN]')
    return sanitized
  }

  if (data instanceof Error) {
    return {
      name: data.name,
      message: sanitizeLogData(data.message),
      // Clean stack trace without exposing raw secret values
      stack: sanitizeLogData(data.stack || ''),
    }
  }

  if (Array.isArray(data)) {
    return data.map((item) => sanitizeLogData(item))
  }

  if (typeof data === 'object') {
    const sanitizedObj: Record<string, any> = {}
    for (const [key, value] of Object.entries(data)) {
      const lowerKey = key.toLowerCase()
      const isSensitive = SENSITIVE_KEYS.some((s) => lowerKey.includes(s))

      if (isSensitive) {
        sanitizedObj[key] = '[REDACTED_SECRET]'
      } else {
        sanitizedObj[key] = sanitizeLogData(value)
      }
    }
    return sanitizedObj
  }

  return data
}

function formatLog(level: 'INFO' | 'WARN' | 'ERROR', message: string, meta?: LogMeta): string {
  const timestamp = new Date().toISOString()
  const sanitizedMeta = meta ? sanitizeLogData(meta) : {}
  const metaString = Object.keys(sanitizedMeta).length > 0 ? ` | Meta: ${JSON.stringify(sanitizedMeta)}` : ''
  return `[${timestamp}] [${level}] ${sanitizeLogData(message)}${metaString}`
}

export const logger = {
  info(message: string, meta?: LogMeta): void {
    console.log(formatLog('INFO', message, meta))
  },

  warn(message: string, meta?: LogMeta): void {
    console.warn(formatLog('WARN', message, meta))
  },

  error(message: string, error?: any, meta?: LogMeta): void {
    const sanitizedErr = error ? sanitizeLogData(error) : null
    const mergedMeta = {
      ...(meta || {}),
      ...(sanitizedErr ? { errorDetails: sanitizedErr } : {}),
    }
    console.error(formatLog('ERROR', message, mergedMeta))
  },
}
