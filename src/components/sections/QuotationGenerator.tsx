'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Calculator, Download, Mail, MessageCircle, Loader2, CheckSquare, Square } from 'lucide-react'

const DEFAULT_PRICES: Record<string, number> = {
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

export default function QuotationGenerator() {
  const [prices, setPrices] = useState<Record<string, number>>(DEFAULT_PRICES)
  const [selected, setSelected] = useState<string[]>([])
  const [clientName, setClientName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [emailSending, setEmailSending] = useState(false)
  const [emailSent, setEmailSent] = useState(false)
  const [pdfLoading, setPdfLoading] = useState(false)

  useEffect(() => {
    fetch('/api/prices').then(r => r.json()).then(data => {
      if (data.prices) {
        const p: Record<string, number> = { ...DEFAULT_PRICES }
        data.prices.forEach((item: { name: string; price: number }) => { p[item.name] = item.price })
        setPrices(p)
      }
    }).catch(() => {})
  }, [])

  const toggle = (s: string) =>
    setSelected(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s])

  const isUrgent = selected.includes('Urgent Service')
  const mainServices = selected.filter(s => s !== 'Urgent Service')
  const subtotal = mainServices.reduce((acc, s) => acc + (prices[s] || 0), 0)
  const addons = isUrgent ? (prices['Urgent Service'] || 50) : 0
  const total = subtotal + addons

  const handleDownloadPDF = async () => {
    if (!selected.length) return
    setPdfLoading(true)
    try {
      const { jsPDF } = await import('jspdf')
      const doc = new jsPDF()
      const refId = `QT-${Date.now().toString(36).toUpperCase()}`

      doc.setFillColor(15, 37, 87)
      doc.rect(0, 0, 210, 40, 'F')
      doc.setTextColor(255, 255, 255)
      doc.setFontSize(22)
      doc.setFont('helvetica', 'bold')
      doc.text('RegisterZW', 15, 20)
      doc.setFontSize(10)
      doc.setFont('helvetica', 'normal')
      doc.text('Zimbabwe Company Registration Services', 15, 28)
      doc.text(`Quotation #${refId}`, 15, 36)

      doc.setTextColor(30, 30, 30)
      doc.setFontSize(16)
      doc.setFont('helvetica', 'bold')
      doc.text('QUOTATION', 15, 55)
      doc.setFontSize(10)
      doc.setFont('helvetica', 'normal')
      doc.text(`Date: ${new Date().toLocaleDateString('en-ZW')}`, 15, 63)
      if (clientName) doc.text(`Prepared for: ${clientName}`, 15, 70)

      let y = clientName ? 82 : 75
      doc.setFillColor(243, 244, 246)
      doc.rect(10, y, 190, 8, 'F')
      doc.setFont('helvetica', 'bold')
      doc.setFontSize(9)
      doc.text('SERVICE', 15, y + 5.5)
      doc.text('AMOUNT (USD)', 155, y + 5.5)
      y += 12

      doc.setFont('helvetica', 'normal')
      mainServices.forEach(s => {
        doc.text(s, 15, y)
        doc.text(`$${(prices[s] || 0).toFixed(2)}`, 155, y)
        y += 8
      })

      y += 4
      doc.line(10, y, 200, y)
      y += 8
      doc.text('Subtotal:', 130, y)
      doc.text(`$${subtotal.toFixed(2)}`, 155, y)
      y += 7
      doc.text('Urgent Service Add-on:', 130, y)
      doc.text(`$${addons.toFixed(2)}`, 155, y)
      y += 7
      doc.setFont('helvetica', 'bold')
      doc.setFontSize(12)
      doc.setFillColor(15, 37, 87)
      doc.rect(125, y - 5, 80, 12, 'F')
      doc.setTextColor(255, 255, 255)
      doc.text('TOTAL:', 130, y + 3)
      doc.text(`$${total.toFixed(2)}`, 155, y + 3)

      doc.setTextColor(30, 30, 30)
      y += 20
      doc.setFont('helvetica', 'normal')
      doc.setFontSize(9)
      doc.setTextColor(120, 120, 120)
      doc.text('Contact us to proceed with this quotation:', 15, y)
      doc.text('+263 77 123 4567  |  info@registerzw.co.zw', 15, y + 6)
      doc.text('All prices in USD. Quotation valid for 30 days.', 15, y + 12)

      doc.save(`RegisterZW-Quotation-${refId}.pdf`)
    } catch (e) {
      console.error('PDF generation failed:', e)
    } finally {
      setPdfLoading(false)
    }
  }

  const handleSendEmail = async () => {
    if (!email || !selected.length) return
    setEmailSending(true)
    try {
      await fetch('/api/quotation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ clientName, email, phone, services: selected, subtotal, addons, total }),
      })
      setEmailSent(true)
      setTimeout(() => setEmailSent(false), 4000)
    } catch (e) {
      console.error(e)
    } finally {
      setEmailSending(false)
    }
  }

  const handleWhatsApp = () => {
    const lines = [`*RegisterZW Quotation*`, `Date: ${new Date().toLocaleDateString()}`, clientName ? `For: ${clientName}` : '', '', '*Selected Services:*', ...mainServices.map(s => `• ${s}: $${prices[s]?.toFixed(2)}`), isUrgent ? `• Urgent Service: $${addons.toFixed(2)}` : '', '', `*Total: $${total.toFixed(2)} USD*`, '', 'Please contact us to proceed.']
    const msg = lines.filter(Boolean).join('\n')
    const num = '263771234567'
    window.open(`https://wa.me/${num}?text=${encodeURIComponent(msg)}`, '_blank')
  }

  return (
    <section id="quotation" className="py-20 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <span className="inline-block bg-[#D97706]/10 text-[#D97706] text-sm font-bold px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">Quotation Generator</span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0F2557] mb-4">Get an Instant Quotation</h2>
          <p className="text-gray-500 max-w-xl mx-auto">Select the services you need and instantly see a detailed price breakdown. Download as PDF, send by email, or share via WhatsApp.</p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Service Selection */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-bold text-[#0F2557] mb-5 flex items-center gap-2">
                <Calculator className="w-5 h-5" /> Select Services
              </h3>
              <div className="space-y-2">
                {Object.entries(prices).map(([name, price]) => {
                  const isSelected = selected.includes(name)
                  const isAdd = name === 'Urgent Service'
                  return (
                    <button key={name} onClick={() => toggle(name)}
                      className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all text-left ${isSelected ? 'border-[#059669] bg-emerald-50' : 'border-gray-100 hover:border-gray-200 bg-white'}`}>
                      {isSelected ? <CheckSquare className="w-5 h-5 text-[#059669] flex-shrink-0" /> : <Square className="w-5 h-5 text-gray-300 flex-shrink-0" />}
                      <span className="flex-1 text-sm font-medium text-gray-800">{name}</span>
                      {isAdd && <span className="text-xs bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full font-semibold">Add-on</span>}
                      <span className="font-bold text-[#0F2557] text-sm">${price}</span>
                    </button>
                  )
                })}
              </div>

              <div className="mt-5 border-t border-gray-100 pt-4 space-y-2">
                <input value={clientName} onChange={e => setClientName(e.target.value)} placeholder="Your name (optional)"
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#059669]" />
                <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email for quotation (optional)"
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#059669]" />
                <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="Phone/WhatsApp (optional)"
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#059669]" />
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="lg:col-span-2">
            <div className="bg-[#0F2557] rounded-3xl p-6 text-white sticky top-24">
              <h3 className="font-bold mb-5">Quotation Summary</h3>
              {selected.length === 0 ? (
                <p className="text-blue-300 text-sm text-center py-8">Select services to see your quotation</p>
              ) : (
                <>
                  <div className="space-y-2 mb-4">
                    {mainServices.map(s => (
                      <div key={s} className="flex justify-between text-sm">
                        <span className="text-blue-200 flex-1 mr-2">{s}</span>
                        <span className="font-semibold">${prices[s]?.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-white/20 pt-3 space-y-1.5 mb-4">
                    <div className="flex justify-between text-sm text-blue-200">
                      <span>Subtotal</span><span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm text-blue-200">
                      <span>Urgent Add-on</span><span>${addons.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between font-black text-xl pt-2 border-t border-white/20">
                      <span>Total</span><span>${total.toFixed(2)}</span>
                    </div>
                    <p className="text-xs text-blue-300">All prices in USD</p>
                  </div>

                  <div className="space-y-2">
                    <button onClick={handleDownloadPDF} disabled={pdfLoading}
                      className="w-full flex items-center justify-center gap-2 bg-[#D97706] hover:bg-[#B45309] text-white font-semibold py-3 rounded-xl transition-colors text-sm">
                      {pdfLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                      Download PDF Quotation
                    </button>
                    <button onClick={handleSendEmail} disabled={!email || emailSending}
                      className="w-full flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 disabled:opacity-40 text-white font-semibold py-3 rounded-xl transition-colors text-sm border border-white/20">
                      {emailSending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Mail className="w-4 h-4" />}
                      {emailSent ? '✓ Email Sent!' : 'Send to Email'}
                    </button>
                    <button onClick={handleWhatsApp}
                      className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20BD5C] text-white font-semibold py-3 rounded-xl transition-colors text-sm">
                      <MessageCircle className="w-4 h-4" />
                      Share via WhatsApp
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
