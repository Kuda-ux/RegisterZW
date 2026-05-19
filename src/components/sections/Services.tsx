'use client'

import { motion } from 'framer-motion'
import { Building2, Users, FileSearch, ClipboardCheck, Activity, RefreshCw, Calculator, Landmark } from 'lucide-react'

const services = [
  { icon: Building2, title: 'New Company Registration', desc: 'Full end-to-end registration of a new company in Zimbabwe, from name search to official documents.', color: 'bg-blue-50', ic: 'text-[#0F2557]', badge: 'Popular' },
  { icon: Users, title: 'PBC Registration', desc: 'Register a Private Business Corporation (PBC) — ideal for small businesses and sole traders.', color: 'bg-emerald-50', ic: 'text-[#059669]', badge: '' },
  { icon: FileSearch, title: 'Pvt Ltd Registration', desc: 'Register a Private Limited Company (Pvt Ltd) with proper Memorandum & Articles and share structure.', color: 'bg-purple-50', ic: 'text-purple-700', badge: 'Popular' },
  { icon: ClipboardCheck, title: 'Company Document Review', desc: 'We review your existing company documents including old CR14, CR6, and Certificate for completeness.', color: 'bg-orange-50', ic: 'text-orange-600', badge: '' },
  { icon: Activity, title: 'Company Status Tracking', desc: 'Track the status of your registration application and receive real-time updates on progress.', color: 'bg-cyan-50', ic: 'text-cyan-700', badge: '' },
  { icon: RefreshCw, title: 'Company Changes', desc: 'Director changes (CR6), address changes (CR5), name changes — all handled professionally.', color: 'bg-pink-50', ic: 'text-pink-700', badge: '' },
  { icon: Calculator, title: 'Quotation Preparation', desc: 'Get a detailed quotation for any of our services before committing. Transparent pricing, no hidden fees.', color: 'bg-yellow-50', ic: 'text-[#D97706]', badge: '' },
  { icon: Landmark, title: 'ZIMRA / Tax Support', desc: 'Assistance with TIN registration, tax clearance certificates, and ZIMRA-related company obligations.', color: 'bg-teal-50', ic: 'text-teal-700', badge: '' },
]

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
          <span className="inline-block bg-[#0F2557]/10 text-[#0F2557] text-sm font-bold px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">Our Services</span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0F2557] mb-4">Everything You Need to Register & Manage Your Company</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">From new company registration to document reviews and ZIMRA support — we provide professional company services for all Zimbabwean entrepreneurs.</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s, i) => (
            <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
              className="group relative bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
              onClick={() => document.getElementById('quotation')?.scrollIntoView({ behavior: 'smooth' })}>
              {s.badge && (
                <span className="absolute top-4 right-4 bg-[#059669] text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">{s.badge}</span>
              )}
              <div className={`w-12 h-12 ${s.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <s.icon className={`w-6 h-6 ${s.ic}`} />
              </div>
              <h3 className="font-bold text-[#0F2557] mb-2 leading-snug">{s.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
              <div className="mt-4 text-[#059669] text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                Get quotation →
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mt-12 text-center">
          <button onClick={() => document.getElementById('upload')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-[#0F2557] hover:bg-[#1a3a7c] text-white font-bold px-8 py-4 rounded-full transition-all shadow-lg hover:shadow-xl">
            Upload Documents to Get Started
          </button>
          <p className="text-gray-400 text-sm mt-3">No commitment required. Upload documents and we will contact you.</p>
        </motion.div>
      </div>
    </section>
  )
}
