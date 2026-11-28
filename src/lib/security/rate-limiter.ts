/**
 * In-Memory Sliding Window Rate Limiter & Anti-Spam Utilities
 *
 * Implements a strict sliding-window rate limiter per client IP address.
 * Eliminates the boundary-burst vulnerabilities of fixed-window counters.
 */

interface RateLimitRecord {
  timestamps: number[]
}

export interface RateLimitConfig {
  /** Maximum number of allowed requests in the time window */
  limit: number
  /** Window duration in milliseconds (e.g. 60,000 for 1 minute) */
  windowMs: number
}

export interface RateLimitResult {
  allowed: boolean
  remaining: number
  limit: number
  retryAfterSeconds: number
  resetTimeMs: number
}

// Global in-memory cache of client rate limit records
const ipStore = new Map<string, RateLimitRecord>()

// Periodically clean up stale IP entries every 5 minutes (unref'd to prevent keeping Node process alive)
const CLEANUP_INTERVAL_MS = 5 * 60 * 1000
const cleanupTimer = setInterval(() => {
  const now = Date.now()
  for (const [ip, record] of ipStore.entries()) {
    // Keep only timestamps from the last 15 minutes
    record.timestamps = record.timestamps.filter((t) => t > now - 15 * 60 * 1000)
    if (record.timestamps.length === 0) {
      ipStore.delete(ip)
    }
  }
}, CLEANUP_INTERVAL_MS)

if (cleanupTimer && typeof cleanupTimer.unref === 'function') {
  cleanupTimer.unref()
}

/**
 * Extracts the real client IP address from request headers.
 * Supports Cloudflare (cf-connecting-ip), AWS ALB / CloudFront (x-forwarded-for), and direct requests.
 */
export function getClientIp(request: Request): string {
  // 1. Cloudflare header
  const cfIp = request.headers.get('cf-connecting-ip')
  if (cfIp) return cfIp.trim()

  // 2. Standard X-Forwarded-For header (client, proxy1, proxy2...)
  const xForwardedFor = request.headers.get('x-forwarded-for')
  if (xForwardedFor) {
    const clientIp = xForwardedFor.split(',')[0]?.trim()
    if (clientIp) return clientIp
  }

  // 3. Nginx / AWS ALB real IP
  const xRealIp = request.headers.get('x-real-ip')
  if (xRealIp) return xRealIp.trim()

  return '127.0.0.1'
}

/**
 * Evaluates whether an incoming request is allowed under the configured rate limit.
 * Uses a sliding window algorithm to ensure strict adherence to limits across rolling intervals.
 */
export function checkRateLimit(
  request: Request,
  config: RateLimitConfig = { limit: 5, windowMs: 60_000 },
  identifierPrefix = 'global',
): RateLimitResult {
  const clientIp = getClientIp(request)
  const key = `${identifierPrefix}:${clientIp}`
  const now = Date.now()
  const windowStart = now - config.windowMs

  let record = ipStore.get(key)
  if (!record) {
    record = { timestamps: [] }
    ipStore.set(key, record)
  }

  // Filter out timestamps outside the sliding window
  record.timestamps = record.timestamps.filter((t) => t > windowStart)

  if (record.timestamps.length >= config.limit) {
    const oldestTimestamp = record.timestamps[0]
    const resetTimeMs = oldestTimestamp + config.windowMs
    const retryAfterSeconds = Math.max(1, Math.ceil((resetTimeMs - now) / 1000))

    return {
      allowed: false,
      remaining: 0,
      limit: config.limit,
      retryAfterSeconds,
      resetTimeMs,
    }
  }

  // Record this request
  record.timestamps.push(now)
  const remaining = Math.max(0, config.limit - record.timestamps.length)
  const resetTimeMs = now + config.windowMs
  const retryAfterSeconds = Math.ceil(config.windowMs / 1000)

  return {
    allowed: true,
    remaining,
    limit: config.limit,
    retryAfterSeconds,
    resetTimeMs,
  }
}

/**
 * Resets rate limit records for a given IP / prefix (primarily used in automated testing).
 */
export function resetRateLimitStore(): void {
  ipStore.clear()
}

/**
 * Inspects a payload body for honeypot values.
 * Returns true if a bot filled the trap field.
 */
export function isBotHoneypotTriggered(
  body: any,
  honeypotFieldNames = ['hp_website', 'hp_email', 'website_url'],
): boolean {
  if (!body || typeof body !== 'object') return false

  for (const field of honeypotFieldNames) {
    const val = body[field]
    if (typeof val === 'string' && val.trim().length > 0) {
      return true
    }
  }

  return false
}

