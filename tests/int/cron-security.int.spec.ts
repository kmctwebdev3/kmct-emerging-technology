import { describe, it, expect } from 'vitest'
import crypto from 'node:crypto'

function isValidCronAuth(authHeader: string | null, secret: string): boolean {
  if (!authHeader || typeof authHeader !== 'string') return false

  const expectedHeader = `Bearer ${secret}`
  const authBuffer = Buffer.from(authHeader)
  const expectedBuffer = Buffer.from(expectedHeader)

  if (authBuffer.length !== expectedBuffer.length) {
    return false
  }

  return crypto.timingSafeEqual(authBuffer, expectedBuffer)
}

describe('Cron Authentication Security Hardening', () => {
  const SECRET = 'a_very_secret_and_secure_cron_token_2026'

  it('rejects missing or empty authorization header', () => {
    expect(isValidCronAuth(null, SECRET)).toBe(false)
    expect(isValidCronAuth('', SECRET)).toBe(false)
  })

  it('rejects headers without Bearer prefix', () => {
    expect(isValidCronAuth(SECRET, SECRET)).toBe(false)
    expect(isValidCronAuth(`Basic ${SECRET}`, SECRET)).toBe(false)
  })

  it('rejects tokens of different lengths without throwing timing exceptions', () => {
    expect(isValidCronAuth('Bearer short', SECRET)).toBe(false)
    expect(isValidCronAuth(`Bearer ${SECRET}_extra_characters`, SECRET)).toBe(false)
  })

  it('rejects tokens with minor single-character differences in constant time', () => {
    const tampered = SECRET.slice(0, -1) + 'X'
    expect(isValidCronAuth(`Bearer ${tampered}`, SECRET)).toBe(false)
  })

  it('accepts valid exact Bearer token', () => {
    expect(isValidCronAuth(`Bearer ${SECRET}`, SECRET)).toBe(true)
  })
})

