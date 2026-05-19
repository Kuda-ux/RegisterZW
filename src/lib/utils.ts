import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function generateReferenceNumber(): string {
  const prefix = 'RZW'
  const timestamp = Date.now().toString(36).toUpperCase()
  const random = Math.random().toString(36).slice(2, 6).toUpperCase()
  return `${prefix}-${timestamp}-${random}`
}

export const STATUS_LIST = [
  'Documents Received',
  'Under Review',
  'Name Search Submitted',
  'Name Approved',
  'Documents Being Prepared',
  'Awaiting Client Signature',
  'Submitted to Registry',
  'Pending Registry Approval',
  'Correction Required',
  'Approved',
  'Documents Ready',
] as const

export type RegistrationStatus = (typeof STATUS_LIST)[number]

export const DEFAULT_PRICES: Record<string, number> = {
  'New Pvt Ltd Registration': 150,
  'New PBC Registration': 100,
  'Name Search Only': 30,
  'Document Review': 50,
  'Director Change': 80,
  'Address Change': 60,
  'Company Name Change': 120,
  'TIN Assistance': 40,
  'Tax Clearance Support': 60,
  'Urgent Service': 50,
}

export const SERVICES = Object.keys(DEFAULT_PRICES)

export function formatCurrency(amount: number): string {
  return `$${amount.toFixed(2)}`
}

export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+263771234567'

export function buildWhatsAppUrl(message: string): string {
  const number = WHATSAPP_NUMBER.replace(/[^0-9]/g, '')
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}
