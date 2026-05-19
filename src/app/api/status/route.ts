import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET(req: NextRequest) {
  const query = req.nextUrl.searchParams.get('query')?.trim()
  if (!query) return NextResponse.json({ error: 'Query required.' }, { status: 400 })

  try {
    const client = await prisma.client.findFirst({
      where: {
        OR: [
          { referenceNo: { contains: query, mode: 'insensitive' } },
          { email: { contains: query, mode: 'insensitive' } },
          { phone: { contains: query } },
        ],
      },
      orderBy: { createdAt: 'desc' },
    })

    if (!client) return NextResponse.json({ error: 'No record found. Please check your reference number, email or phone.' }, { status: 404 })

    return NextResponse.json({
      client: {
        id: client.id,
        fullName: client.fullName,
        companyName: client.companyName,
        service: client.service,
        status: client.status,
        referenceNo: client.referenceNo,
        statusNote: client.statusNote,
        createdAt: client.createdAt,
      },
    })
  } catch (err) {
    console.error('Status check error:', err)
    return NextResponse.json({ error: 'Server error.' }, { status: 500 })
  }
}
