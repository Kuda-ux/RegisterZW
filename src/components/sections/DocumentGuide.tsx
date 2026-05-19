'use client'

import { motion } from 'framer-motion'
import { FileText, Users, Building, BookOpen, Info, Upload } from 'lucide-react'

const tableData = [
  { commonName: 'CR14', currentForm: 'CR6', meaning: 'List of Directors and Secretaries' },
  { commonName: 'Old CR6', currentForm: 'CR5', meaning: 'Company registered office/address' },
  { commonName: 'Certificate of Incorporation', currentForm: 'Certificate', meaning: 'Proof of company registration' },
  { commonName: 'Memorandum & Articles', currentForm: 'Memorandum & Articles', meaning: 'Company objectives and rules' },
]

const docs = [
  { icon: Users, title: 'CR6 (was CR14)', sub: 'List of Directors & Secretaries', desc: 'Lists all company directors and secretaries. Many still call it CR14, but the current official form is CR6.', bg: 'bg-blue-50', ic: 'text-[#0F2557]' },
  { icon: Building, title: 'CR5 (was old CR6)', sub: 'Registered Office Address', desc: 'Records the company\'s physical and postal address. What many called "CR6" for address is now officially CR5.', bg: 'bg-emerald-50', ic: 'text-[#059669]' },
  { icon: FileText, title: 'Certificate of Incorporation', sub: 'Proof of Registration', desc: 'Proves your company is legally registered in Zimbabwe. Required for bank accounts and contracts.', bg: 'bg-yellow-50', ic: 'text-[#D97706]' },
  { icon: BookOpen, title: 'Memorandum & Articles', sub: 'Company Rules & Objectives', desc: 'Describes the company\'s name, objectives, structure, rules, and share capital. Required during registration.', bg: 'bg-purple-50', ic: 'text-purple-700' },
]

export default function DocumentGuide() {
  return (
    <section id="documents" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
          <span className="inline-block bg-[#D97706]/10 text-[#D97706] text-sm font-bold px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">Document Guide</span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0F2557] mb-4">Understanding CR5, CR6 and Former CR14</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">Many Zimbabweans still use old terminology. Here is a clear guide to what each document means today.</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {docs.map((d, i) => (
            <motion.div key={d.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-all">
              <div className={`w-11 h-11 ${d.bg} rounded-xl flex items-center justify-center mb-4`}>
                <d.icon className={`w-5 h-5 ${d.ic}`} />
              </div>
              <h3 className="font-bold text-[#0F2557] mb-1">{d.title}</h3>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">{d.sub}</p>
              <p className="text-sm text-gray-600 leading-relaxed">{d.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Table */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-6">
          <div className="bg-[#0F2557] px-6 py-4">
            <h3 className="text-white font-bold text-lg">Quick Reference: Old Name vs Current Form</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-6 py-3 text-xs font-bold text-gray-500 uppercase tracking-wide">Common Name / Old Name</th>
                  <th className="text-left px-6 py-3 text-xs font-bold text-gray-500 uppercase tracking-wide">Current Form</th>
                  <th className="text-left px-6 py-3 text-xs font-bold text-gray-500 uppercase tracking-wide">Meaning</th>
                </tr>
              </thead>
              <tbody>
                {tableData.map((row, i) => (
                  <tr key={row.commonName} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-6 py-4 font-semibold text-[#0F2557] text-sm">{row.commonName}</td>
                    <td className="px-6 py-4">
                      <span className="inline-block bg-emerald-100 text-emerald-700 text-sm font-bold px-3 py-1 rounded-full">{row.currentForm}</span>
                    </td>
                    <td className="px-6 py-4 text-gray-600 text-sm">{row.meaning}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Note */}
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          className="flex gap-4 bg-amber-50 border border-amber-200 rounded-2xl p-5">
          <Info className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-amber-800 mb-1">Have old CR14 or CR6 documents?</p>
            <p className="text-amber-700 text-sm">If you have old CR14 or CR6 documents, upload them and our team will help review the details and advise on next steps.</p>
            <button onClick={() => document.getElementById('upload')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-2 mt-3 bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold px-4 py-2 rounded-full transition-colors">
              <Upload className="w-4 h-4" /> Upload Your Documents
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
