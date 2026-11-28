import { NextResponse } from 'next/server'
import { contactSchema } from '@/lib/validations/contact.schema'
import { sendContactEmail } from '@/lib/email/contact'
import { getPayload } from '@/lib/payload/getPayload'
import { checkRateLimit, isBotHoneypotTriggered } from '@/lib/security/rate-limiter'

export async function POST(request: Request) {
  // 1. IP Rate Limiting (Max 5 submissions per 60 seconds per IP)
  const rateLimit = checkRateLimit(request, { limit: 5, windowMs: 60_000 }, 'contact')
  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        error: 'Too many requests. Please wait a moment before sending another message.',
        retryAfter: rateLimit.retryAfterSeconds,
      },
      {
        status: 429,
        headers: {
          'Retry-After': String(rateLimit.retryAfterSeconds),
          'X-RateLimit-Limit': String(rateLimit.limit),
          'X-RateLimit-Remaining': '0',
          'X-RateLimit-Reset': String(rateLimit.resetTimeMs),
        },
      },
    )
  }

  try {
    const body = await request.json()

    // 2. Anti-Spam Honeypot Trap
    // If a bot blindly filled the hidden honeypot input, silently drop without touching DB or Resend
    if (isBotHoneypotTriggered(body)) {
      console.warn('[Anti-Spam] Bot honeypot triggered on /api/contact. Silently dropped without email or DB insert.')
      return NextResponse.json(
        { message: 'Message sent successfully', emailSent: true },
        { status: 200 },
      )
    }

    // 3. Zod Server-Side Validation
    const result = contactSchema.safeParse(body)

    if (!result.success) {
      return NextResponse.json(
        { error: 'Invalid form data', details: result.error.flatten().fieldErrors },
      { status: 400 },
      )
    }

    const data = result.data

    // 4. Persist Enquiry Record into Payload CMS
    const payload = await getPayload()
    await payload.create({
      collection: 'contact-enquiries',
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone && data.phone.trim().length > 0 ? data.phone.trim() : undefined,
        purpose: data.purpose,
        message: data.message,
        status: 'new',
      },
  })

  // 5. Send Notification Email to Admissions / Front Office
  let emailSent = true
  try {
    const emailResult = await sendContactEmail(data)
    if (emailResult?.error) {
      console.warn('[Contact Email Warning]: Enquiry stored in DB, but email delivery reported warning:', emailResult.error)
      emailSent = false
    }
  } catch (emailErr) {
    console.warn('[Contact Email Dispatch Failed]: Enquiry stored in DB, but email delivery failed:', emailErr)
    emailSent = false
  }

  return NextResponse.json(
    { message: 'Message sent successfully', emailSent },
  {
    status: 200,
      headers: {
      'X-RateLimit-Limit': String(rateLimit.limit),
        'X-RateLimit-Remaining': String(rateLimit.remaining),
        },
  },
    )
} catch (error: any) {
  console.error('Contact API Error:', error)
  return NextResponse.json(
    { error: 'Internal server error.' },
  { status: 500 },
    )
}
}
