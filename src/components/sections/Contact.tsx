'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, MessageCircle, Send, Loader2, CheckCircle } from 'lucide-react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) { setError('Please fill in all required fields.'); return }
    setLoading(true); setError('')
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      if (!res.ok) throw new Error('Failed')
      setSent(true)
      setForm({ name: '', email: '', phone: '', subject: '', message: '' })
    } catch { setError('Something went wrong. Please try WhatsApp or email us directly.') }
    finally { setLoading(false) }
  }

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
          <span className="inline-block bg-[#059669]/10 text-[#059669] text-sm font-bold px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">Contact Us</span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0F2557] mb-4">Get in Touch With Our Team</h2>
          <p className="text-gray-500 max-w-xl mx-auto">Have questions? Ready to start? We are here to help you every step of the way.</p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-5">
            {/* WhatsApp CTA */}
            <motion.a initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              href="https://wa.me/263771234567" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-4 bg-[#25D366] text-white rounded-2xl p-5 hover:bg-[#20BD5C] transition-all shadow-lg shadow-green-200 group">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <MessageCircle className="w-6 h-6" />
              </div>
              <div>
                <p className="font-bold text-lg">WhatsApp Chat</p>
                <p className="text-green-100 text-sm">+263 77 123 4567 — Fastest response</p>
              </div>
            </motion.a>

            {[
              { icon: Phone, label: 'Phone', value: '+263 77 123 4567', href: 'tel:+263771234567', bg: 'bg-blue-50', ic: 'text-[#0F2557]' },
              { icon: Mail, label: 'Email', value: 'info@registerzw.co.zw', href: 'mailto:info@registerzw.co.zw', bg: 'bg-emerald-50', ic: 'text-[#059669]' },
              { icon: MapPin, label: 'Office', value: '123 Samora Machel Avenue, Harare, Zimbabwe', href: '#', bg: 'bg-yellow-50', ic: 'text-[#D97706]' },
            ].map((c, i) => (
              <motion.a key={c.label} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: (i + 1) * 0.1 }}
                href={c.href} className="flex items-start gap-4 bg-gray-50 border border-gray-100 rounded-2xl p-4 hover:shadow-md transition-all">
                <div className={`w-10 h-10 ${c.bg} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <c.icon className={`w-5 h-5 ${c.ic}`} />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wide">{c.label}</p>
                  <p className="text-gray-800 font-medium text-sm mt-0.5">{c.value}</p>
                </div>
              </motion.a>
            ))}

            <div className="bg-[#0F2557] rounded-2xl p-5 text-white">
              <h4 className="font-bold mb-2">Office Hours</h4>
              <div className="space-y-1 text-sm text-blue-200">
                <div className="flex justify-between"><span>Monday – Friday</span><span className="text-white font-semibold">8:00 AM – 5:00 PM</span></div>
                <div className="flex justify-between"><span>Saturday</span><span className="text-white font-semibold">9:00 AM – 1:00 PM</span></div>
                <div className="flex justify-between"><span>Sunday</span><span className="text-gray-400">Closed</span></div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="lg:col-span-3">
            {sent ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-3xl p-10 text-center">
                <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-[#0F2557] mb-2">Message Sent!</h3>
                <p className="text-gray-600">Thank you for contacting us. We will get back to you within 24 hours.</p>
                <button onClick={() => setSent(false)} className="mt-4 text-[#059669] font-semibold hover:underline text-sm">Send another message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-gray-50 border border-gray-100 rounded-3xl p-6 sm:p-8 space-y-4">
                <h3 className="text-xl font-bold text-[#0F2557] mb-2">Send Us a Message</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name *</label>
                    <input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="Your full name"
                      className="w-full border border-gray-200 bg-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#059669]" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email *</label>
                    <input type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} placeholder="your@email.com"
                      className="w-full border border-gray-200 bg-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#059669]" />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone</label>
                    <input value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} placeholder="+263 77 ..."
                      className="w-full border border-gray-200 bg-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#059669]" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Subject</label>
                    <input value={form.subject} onChange={e => setForm(p => ({ ...p, subject: e.target.value }))} placeholder="Company registration enquiry"
                      className="w-full border border-gray-200 bg-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#059669]" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Message *</label>
                  <textarea value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))} placeholder="How can we help you?" rows={5}
                    className="w-full border border-gray-200 bg-white rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#059669] resize-none" />
                </div>
                {error && <p className="text-red-600 text-sm">{error}</p>}
                <button type="submit" disabled={loading}
                  className="w-full bg-[#059669] hover:bg-[#047857] disabled:bg-gray-300 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all">
                  {loading ? <><Loader2 className="w-5 h-5 animate-spin" /> Sending...</> : <><Send className="w-5 h-5" /> Send Message</>}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
