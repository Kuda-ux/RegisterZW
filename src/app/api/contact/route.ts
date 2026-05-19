import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, email, phone, subject, message } = body

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Required fields missing.' }, { status: 400 })
    }

    await prisma.contactMessage.create({
      data: { name, email, phone: phone || '', subject: subject || 'General Enquiry', message },
    })

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('Contact error:', err)
    return NextResponse.json({ error: 'Server error.' }, { status: 500 })
  }
}
