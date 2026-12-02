import { NextResponse } from 'next/server'
import { z } from 'zod'

const applicationSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name is required (min 2 characters)'),
  email: z.string().trim().email('Valid email address is required'),
  phone: z.string().trim().min(10, 'Valid phone number is required'),
  track: z.string().trim().min(2, 'Please select a track'),
  duration: z.enum(['8 weeks (Full Cohort)', '12 weeks (Extended Capstone)']),
  githubUrl: z.string().trim().url('Valid GitHub URL is required').or(z.literal('')),
  consent: z.literal(true, {
    errorMap: () => ({ message: 'You must agree to the Privacy Policy to apply' }),
  }),
  website: z.string().max(0).optional(), // honeypot
})

const rateLimitMap = new Map<string, number>()

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for') || 'local'
  const now = Date.now()
  const lastReq = rateLimitMap.get(ip) ?? 0
  if (now - lastReq < 3000) {
    return NextResponse.json(
      { error: 'Please wait a moment before submitting again.' },
      { status: 429 }
    )
  }
  rateLimitMap.set(ip, now)

  try {
    const body = await req.json()
    if (body?.website) {
      return NextResponse.json({ ok: true, id: 'ignored' }, { status: 201 })
    }

    const parsed = applicationSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: parsed.error.flatten().fieldErrors },
        { status: 422 }
      )
    }

    const id = `BE-${Math.floor(100000 + Math.random() * 900000)}`
    return NextResponse.json(
      {
        ok: true,
        referenceId: id,
        message: 'Application received. Our cohort team will review and follow up via email.',
      },
      { status: 201 }
    )
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload' }, { status: 400 })
  }
}

