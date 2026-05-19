import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { sendStatusUpdate } from '@/lib/email'

export async function GET(req: NextRequest) {
  const password = req.headers.get('x-admin-password')
  if (password !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  try {
    const clients = await prisma.client.findMany({
      include: { documents: true },
      orderBy: { createdAt: 'desc' },
    })
    return NextResponse.json({ clients })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Server error.' }, { status: 500 })
  }
}

export async function PATCH(req: NextRequest) {
  const password = req.headers.get('x-admin-password')
  if (password !== process.env.ADMIN_PASSWORD) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  try {
    const { id, status, statusNote } = await req.json()
    const client = await prisma.client.update({
      where: { id },
      data: { status, statusNote: statusNote || null },
    })
    if (client.email) {
      await sendStatusUpdate(client.email, client.fullName, client.referenceNo, status, statusNote).catch(() => {})
    }
    return NextResponse.json({ client })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Server error.' }, { status: 500 })
  }
}
