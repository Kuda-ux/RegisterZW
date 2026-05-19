import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET() {
  try {
    const prices = await prisma.servicePrice.findMany({ orderBy: { name: 'asc' } })
    return NextResponse.json({ prices })
  } catch {
    return NextResponse.json({ prices: [] })
  }
}

export async function PUT(req: NextRequest) {
  try {
    const { adminPassword } = await req.json()
    if (adminPassword !== process.env.ADMIN_PASSWORD) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    const { name, price } = await req.json()
    const updated = await prisma.servicePrice.upsert({
      where: { name },
      update: { price },
      create: { name, price },
    })
    return NextResponse.json({ price: updated })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Server error.' }, { status: 500 })
  }
}
