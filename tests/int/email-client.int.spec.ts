// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const mockCreate = vi.fn()

vi.mock('@/lib/payload/getPayload', () => ({
  getPayload: vi.fn(async () => ({
    create: mockCreate,
  })),
}))

describe('Email Client Lazy Initialization', () => {
  const originalApiKey = process.env.RESEND_API_KEY

  beforeEach(() => {
    vi.resetModules()
    mockCreate.mockReset()
    mockCreate.mockResolvedValue({ id: 'mock-id' })
    delete process.env.RESEND_API_KEY
  })

  afterEach(() => {
    if (originalApiKey === undefined) {
      delete process.env.RESEND_API_KEY
    } else {
      process.env.RESEND_API_KEY = originalApiKey
    }
  })

  it('imports email helpers and API route handlers without throwing when RESEND_API_KEY is unset', async () => {
    const contactEmailModule = await import('@/lib/email/contact')
    const grievanceEmailModule = await import('@/lib/email/grievance')
    const contactRoute = await import('@/app/api/contact/route')
    const grievanceRoute = await import('@/app/api/grievance/route')

    expect(typeof contactEmailModule.sendContactEmail).toBe('function')
    expect(typeof grievanceEmailModule.sendGrievanceEmail).toBe('function')
    expect(typeof contactRoute.POST).toBe('function')
    expect(typeof grievanceRoute.POST).toBe('function')
  })

  it('throws an explicit configuration error at send time when RESEND_API_KEY is missing or blank', async () => {
    const { getResendClient } = await import('@/lib/email/resend')
    const { sendContactEmail } = await import('@/lib/email/contact')
    const { sendGrievanceEmail } = await import('@/lib/email/grievance')

    expect(() => getResendClient()).toThrow('RESEND_API_KEY is not configured.')

    process.env.RESEND_API_KEY = '   '
    expect(() => getResendClient()).toThrow('RESEND_API_KEY is not configured.')

    await expect(
      sendContactEmail({
        name: 'Test User',
        email: 'test@example.com',
        purpose: 'Admissions',
        message: 'Hello there',
      }),
    ).rejects.toThrow('RESEND_API_KEY is not configured.')

    await expect(
      sendGrievanceEmail({
        name: 'Test Student',
        rollOrEmpId: 'KMCT-101',
        email: 'student@example.com',
        department: 'CSE',
        course: 'B.Tech',
        complaint: 'Lab equipment issue',
        selectedCells: ['student-grievance'],
        isConfidential: true,
      }),
    ).rejects.toThrow('RESEND_API_KEY is not configured.')
  })

  it('caches the Resend client per API key and rebuilds it if the key changes', async () => {
    const { getResendClient } = await import('@/lib/email/resend')

    process.env.RESEND_API_KEY = 're_test_key_one'
    const firstClient = getResendClient()
    const secondClient = getResendClient()
    expect(secondClient).toBe(firstClient)

    process.env.RESEND_API_KEY = 're_test_key_two'
    const rotatedClient = getResendClient()
    expect(rotatedClient).not.toBe(firstClient)
  })

  it('persists enquiries and returns 200 with emailSent: false when RESEND_API_KEY is missing', async () => {
    const { resetRateLimitStore } = await import('@/lib/security/rate-limiter')
    resetRateLimitStore()

    const { POST: contactPost } = await import('@/app/api/contact/route')
    const { POST: grievancePost } = await import('@/app/api/grievance/route')

    const contactReq = new Request('http://localhost:3000/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-forwarded-for': '203.0.113.10',
      },
      body: JSON.stringify({
        name: 'Asha Menon',
        email: 'asha@example.com',
        purpose: 'Incubation',
        message: 'Interested in workspace availability.',
      }),
    })

    const contactRes = await contactPost(contactReq)
    expect(contactRes.status).toBe(200)
    await expect(contactRes.json()).resolves.toEqual({
      message: 'Message sent successfully',
      emailSent: false,
    })
    expect(mockCreate).toHaveBeenCalledWith(
      expect.objectContaining({ collection: 'contact-enquiries' }),
    )

    const grievanceReq = new Request('http://localhost:3000/api/grievance', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-forwarded-for': '203.0.113.11',
      },
      body: JSON.stringify({
        name: 'Rahul Nair',
        rollOrEmpId: '24CS012',
        email: 'rahul@example.com',
        department: 'Computer Science',
        course: 'B.Tech',
        complaint: 'Requesting library hours extension.',
        selectedCells: ['student-grievance'],
        isConfidential: true,
      }),
    })

    const grievanceRes = await grievancePost(grievanceReq)
    expect(grievanceRes.status).toBe(200)
    const grievanceBody = await grievanceRes.json()
    expect(grievanceBody.emailSent).toBe(false)
    expect(grievanceBody.referenceNumber).toMatch(/^GRV-\d{4}-\d{4}$/)
    expect(mockCreate).toHaveBeenCalledWith(
      expect.objectContaining({ collection: 'grievances' }),
    )
  })
})
