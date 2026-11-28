import { describe, it, expect, beforeEach } from 'vitest'
import {
  checkRateLimit,
  getClientIp,
  isBotHoneypotTriggered,
  resetRateLimitStore,
} from '@/lib/security/rate-limiter'

describe('Rate Limiter & Anti-Spam Security Hardening', () => {
  beforeEach(() => {
    resetRateLimitStore()
  })

  describe('Client IP Extraction', () => {
    it('extracts Cloudflare connecting IP when present', () => {
      const req = new Request('http://localhost:3000/api/contact', {
        headers: { 'cf-connecting-ip': '203.0.113.195' },
      })
      expect(getClientIp(req)).toBe('203.0.113.195')
    })

    it('extracts first IP from X-Forwarded-For chain', () => {
      const req = new Request('http://localhost:3000/api/contact', {
        headers: { 'x-forwarded-for': '198.51.100.1, 10.0.0.1, 192.168.1.1' },
      })
      expect(getClientIp(req)).toBe('198.51.100.1')
    })

    it('falls back to 127.0.0.1 when headers are missing', () => {
      const req = new Request('http://localhost:3000/api/contact')
      expect(getClientIp(req)).toBe('127.0.0.1')
    })
  })

  describe('Sliding Window Rate Limiting', () => {
    it('allows requests up to the configured limit', () => {
      const req = new Request('http://localhost:3000/api/contact', {
        headers: { 'x-forwarded-for': '49.207.12.34' },
      })

      // Send 5 requests (Limit: 5)
      for (let i = 1; i <= 5; i++) {
        const result = checkRateLimit(req, { limit: 5, windowMs: 60_000 }, 'contact')
        expect(result.allowed).toBe(true)
        expect(result.remaining).toBe(5 - i)
      }
    })

    it('blocks the 6th rapid request from the same IP (HTTP 429 scenario)', () => {
      const req = new Request('http://localhost:3000/api/contact', {
        headers: { 'x-forwarded-for': '49.207.12.34' },
      })

      // Exhaust 5 requests
      for (let i = 0; i < 5; i++) {
        checkRateLimit(req, { limit: 5, windowMs: 60_000 }, 'contact')
      }

      // 6th request must be rejected
      const blocked = checkRateLimit(req, { limit: 5, windowMs: 60_000 }, 'contact')
      expect(blocked.allowed).toBe(false)
      expect(blocked.remaining).toBe(0)
      expect(blocked.retryAfterSeconds).toBeGreaterThan(0)
    })

    it('tracks different client IPs independently', () => {
      const ip1Req = new Request('http://localhost:3000/api/contact', {
        headers: { 'x-forwarded-for': '1.1.1.1' },
      })
      const ip2Req = new Request('http://localhost:3000/api/contact', {
        headers: { 'x-forwarded-for': '2.2.2.2' },
      })

      // Exhaust IP 1
      for (let i = 0; i < 5; i++) {
        checkRateLimit(ip1Req, { limit: 5, windowMs: 60_000 }, 'contact')
      }
      expect(checkRateLimit(ip1Req, { limit: 5, windowMs: 60_000 }, 'contact').allowed).toBe(false)

      // IP 2 must still be permitted
      const ip2Result = checkRateLimit(ip2Req, { limit: 5, windowMs: 60_000 }, 'contact')
      expect(ip2Result.allowed).toBe(true)
      expect(ip2Result.remaining).toBe(4)
    })
  })

  describe('Bot Honeypot Detection', () => {
    it('returns false when honeypot field is empty or missing (human submission)', () => {
      expect(isBotHoneypotTriggered({ name: 'John Doe', email: 'john@example.com' })).toBe(false)
      expect(isBotHoneypotTriggered({ name: 'John Doe', hp_website: '' })).toBe(false)
      expect(isBotHoneypotTriggered({ name: 'John Doe', hp_website: '   ' })).toBe(false)
    })

    it('returns true when a bot fills the hidden honeypot input', () => {
      expect(isBotHoneypotTriggered({ name: 'Spam Bot', hp_website: 'https://viagra-promo.com' })).toBe(true)
      expect(isBotHoneypotTriggered({ name: 'Spam Bot', hp_email: 'bot@spam.com' })).toBe(true)
      expect(isBotHoneypotTriggered({ name: 'Spam Bot', website_url: 'http://free-crypto.ru' })).toBe(true)
    })
  })
})

