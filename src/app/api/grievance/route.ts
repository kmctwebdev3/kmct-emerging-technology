import { NextResponse } from 'next/server'
import { grievanceSchema } from '@/lib/validations/grievance.schema'
import { sendGrievanceEmail } from '@/lib/email/grievance'
import { getPayload } from '@/lib/payload/getPayload'
import { checkRateLimit, isBotHoneypotTriggered } from '@/lib/security/rate-limiter'

export async function POST(request: Request) {
  // 1. IP Rate Limiting (Max 5 submissions per 60 seconds per IP)
  const rateLimit = checkRateLimit(request, { limit: 5, windowMs: 60_000 }, 'grievance')
  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        error: 'Too many requests. Please wait a moment before submitting another grievance.',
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
      console.warn('[Anti-Spam] Bot honeypot triggered on /api/grievance. Silently dropped without email or DB insert.')
      return NextResponse.json(
        {
          message: 'Grievance registered and routed successfully',
          referenceNumber: 'GRV-PROCESSED',
          emailSent: true,
        },
        { status: 200 },
      )
    }

    // 3. Zod Server-Side Validation
    const result = grievanceSchema.safeParse(body)

    if (!result.success) {
      return NextResponse.json(
        { error: 'Invalid grievance form data', details: result.error.flatten().fieldErrors },
      { status: 400 },
      )
    }

    const data = result.data

    // 4. Generate official tracking reference number
    const year = new Date().getFullYear()
    const randomDigits = Math.floor(1000 + Math.random() * 9000)
    const referenceNumber = data.referenceNumber || `GRV-${year}-${randomDigits}`

    const submissionWithRef = {
      ...data,
      referenceNumber,
  }

    // 5. Automatic Priority Assessment (Statutory Anti-Ragging & POSH receive Critical priority)
    const isCritical = data.selectedCells.some(
  (cellId) => cellId === 'anti-ragging' || cellId === 'women-icc',
    )
  const priority = isCritical ? 'critical' : 'normal'

  // 6. Persist Grievance Record into Payload CMS Database
  const payload = await getPayload()
  await payload.create({
    collection: 'grievances',
    data: {
      referenceNumber,
      status: 'submitted',
      priority,
      name: data.name,
      rollOrEmpId: data.rollOrEmpId,
      email: data.email && data.email.trim().length > 0 ? data.email.trim() : undefined,
      department: data.department,
      course: data.course,
      selectedCells: data.selectedCells as any,
      cellLabels: data.cellLabels || [],
      complaint: data.complaint,
      isConfidential: data.isConfidential ?? true,
    },
})

// 7. Dispatch email notification to Designated Committee Conveners
let emailSent = true
try {
  const emailResult = await sendGrievanceEmail(submissionWithRef)
  if (emailResult?.error) {
    console.warn('[Grievance Email Warning]: Record saved to database, but email delivery reported warning:', emailResult.error)
    emailSent = false
  }
} catch (emailErr) {
  console.warn('[Grievance Email Dispatch Failed]: Record saved to database, but email delivery failed:', emailErr)
  emailSent = false
}

return NextResponse.json(
  {
    message: 'Grievance registered and routed successfully',
    referenceNumber,
    emailSent,
  },
{
  status: 200,
    headers: {
    'X-RateLimit-Limit': String(rateLimit.limit),
      'X-RateLimit-Remaining': String(rateLimit.remaining),
        },
},
    )
  } catch (error: any) {
  console.error('Grievance API Error:', error)
  return NextResponse.json(
    { error: 'Internal server error processing grievance.' },
  { status: 500 },
    )
}
}
