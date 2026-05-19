import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { sendQuotationEmail } from '@/lib/email'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { clientName, email, phone, services, subtotal, addons, total } = body

    if (!services || !services.length) return NextResponse.json({ error: 'No services selected.' }, { status: 400 })

    if (email) {
      await prisma.quotation.create({
        data: {
          clientName: clientName || 'Anonymous',
          email: email || '',
          phone: phone || '',
          services: JSON.stringify(services),
          subtotal: subtotal || 0,
          addons: addons || 0,
          total,
          status: 'Sent',
        },
      }).catch(() => {})

      await sendQuotationEmail(email, clientName || 'Valued Client', services, total, Date.now().toString()).catch(() => {})
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('Quotation error:', err)
    return NextResponse.json({ error: 'Server error.' }, { status: 500 })
  }
}
