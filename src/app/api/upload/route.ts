import { NextRequest, NextResponse } from 'next/server'
import { put } from '@vercel/blob'
import { prisma } from '@/lib/db'
import { generateReferenceNumber } from '@/lib/utils'
import { sendClientConfirmation } from '@/lib/email'

const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10MB
const ALLOWED_TYPES = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
const DOC_FIELDS = ['certificate', 'cr5', 'cr6', 'memorandum', 'id', 'proofOfAddress']

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()

    const fullName = formData.get('fullName') as string
    const phone = formData.get('phone') as string
    const email = formData.get('email') as string
    const companyName = formData.get('companyName') as string
    const service = formData.get('service') as string
    const notes = formData.get('notes') as string

    if (!fullName || !phone || !email || !service) {
      return NextResponse.json({ error: 'Required fields missing.' }, { status: 400 })
    }

    const referenceNo = generateReferenceNumber()

    const client = await prisma.client.create({
      data: {
        fullName,
        phone,
        email,
        companyName: companyName || '',
        service,
        notes: notes || '',
        referenceNo,
        status: 'Documents Received',
      },
    })

    for (const field of DOC_FIELDS) {
      const file = formData.get(field) as File | null
      if (!file || file.size === 0) continue
      if (file.size > MAX_FILE_SIZE) continue
      if (!ALLOWED_TYPES.includes(file.type)) continue

      const blobPath = `registerzw/${referenceNo}/${field}-${file.name}`
      const blob = await put(blobPath, file, { access: 'public' })

      await prisma.document.create({
        data: {
          clientId: client.id,
          fieldName: field,
          fileName: file.name,
          filePath: blob.url,
          fileType: file.type,
          fileSize: file.size,
        },
      })
    }

    if (email) {
      await sendClientConfirmation(email, fullName, referenceNo, companyName || '').catch(() => {})
    }

    return NextResponse.json({ referenceNo, message: 'Documents received successfully.' })
  } catch (err) {
    console.error('Upload error:', err)
    return NextResponse.json({ error: 'Upload failed. Please try again.' }, { status: 500 })
  }
}
