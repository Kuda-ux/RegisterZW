import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'RegisterZW – Zimbabwe Company Registration Services',
  description:
    'Register your Private Limited Company or Private Business Corporation in Zimbabwe. Expert guidance, secure document upload, quotations, and status tracking.',
  keywords:
    'Zimbabwe company registration, Pvt Ltd registration Zimbabwe, PBC registration, CR6, CR14, CR5, ZIMRA, company documents Zimbabwe',
  openGraph: {
    title: 'RegisterZW – Zimbabwe Company Registration Services',
    description:
      'Register your company in Zimbabwe with confidence. Expert guidance for Pvt Ltd and PBC registration.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  )
}
