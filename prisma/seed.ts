import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const defaultPrices = [
  { name: 'New Pvt Ltd Registration', price: 150, description: 'Full private limited company registration' },
  { name: 'New PBC Registration', price: 100, description: 'Private Business Corporation registration' },
  { name: 'Name Search Only', price: 30, description: 'Company name availability search' },
  { name: 'Document Review', price: 50, description: 'Review of existing company documents' },
  { name: 'Director Change', price: 80, description: 'CR6 amendment for director changes' },
  { name: 'Address Change', price: 60, description: 'CR5 amendment for address changes' },
  { name: 'Company Name Change', price: 120, description: 'Official company name change' },
  { name: 'TIN Assistance', price: 40, description: 'ZIMRA Tax Identification Number assistance' },
  { name: 'Tax Clearance Support', price: 60, description: 'Tax clearance certificate support' },
  { name: 'Urgent Service', price: 50, description: 'Priority processing add-on' },
]

async function main() {
  console.log('Seeding database...')

  for (const price of defaultPrices) {
    await prisma.servicePrice.upsert({
      where: { name: price.name },
      update: {},
      create: price,
    })
  }

  console.log('Seeding complete.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
