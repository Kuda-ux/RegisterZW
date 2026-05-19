'use client'

import { motion } from 'framer-motion'
import { CheckCircle, Building2, Users } from 'lucide-react'

const pvtLtd = [
  '3 to 5 proposed company names (in order of preference)',
  'Business objectives (what the company will do)',
  'Full details of all directors (names, IDs, addresses)',
  'Shareholder details and percentage of shareholding',
  'National IDs or passports for all directors/shareholders',
  'Physical address of the company registered office',
  'Postal address for the company',
  'Share allocation and number of shares',
  'Contact phone number and email address',
]

const pbc = [
  'Proposed business names (3 options recommended)',
  'Full details of all members (names, IDs, addresses)',
  'National IDs or passports for all members',
  'Business activity description',
  'Physical address of the business',
  'Financial year end date',
  'Member contribution percentages',
  'Signatures of all members',
]

export default function Requirements() {
  return (
    <section id="requirements" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
          <span className="inline-block bg-purple-100 text-purple-700 text-sm font-bold px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">Requirements</span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0F2557] mb-4">What You Need to Register Your Company</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">Prepare these documents and details before you begin. Having everything ready speeds up the process significantly.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Pvt Ltd */}
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
            className="bg-[#0F2557] rounded-3xl overflow-hidden">
            <div className="p-6 border-b border-white/10">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-white">Private Limited Company</h3>
                  <p className="text-blue-300 text-sm">Pvt Ltd Registration Requirements</p>
                </div>
              </div>
            </div>
            <div className="p-6">
              <ul className="space-y-3">
                {pvtLtd.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span className="text-blue-100 text-sm leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 p-4 bg-white/5 rounded-2xl border border-white/10">
                <p className="text-blue-200 text-xs">
                  <strong className="text-white">Minimum:</strong> 1 director and 1 shareholder. Maximum: 50 shareholders. Minimum share capital: $1 USD.
                </p>
              </div>
            </div>
          </motion.div>

          {/* PBC */}
          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
            className="bg-emerald-700 rounded-3xl overflow-hidden">
            <div className="p-6 border-b border-white/10">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-white">Private Business Corporation</h3>
                  <p className="text-emerald-200 text-sm">PBC Registration Requirements</p>
                </div>
              </div>
            </div>
            <div className="p-6">
              <ul className="space-y-3">
                {pbc.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 text-yellow-300 flex-shrink-0 mt-0.5" />
                    <span className="text-emerald-100 text-sm leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 p-4 bg-white/10 rounded-2xl border border-white/10">
                <p className="text-emerald-200 text-xs">
                  <strong className="text-white">PBC vs Pvt Ltd:</strong> PBCs are simpler and cheaper to register. Ideal for sole traders and small partnerships. Pvt Ltd is preferred for larger businesses seeking investment.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}
          className="mt-8 bg-amber-50 border border-amber-200 rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-4">
          <div className="flex-1">
            <h4 className="font-bold text-amber-800 mb-1">Not sure which structure is right for you?</h4>
            <p className="text-amber-700 text-sm">Request a free consultation and we will advise on the best structure for your business goals.</p>
          </div>
          <div className="flex gap-3">
            <button onClick={() => document.getElementById('quotation')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-[#0F2557] text-white font-semibold px-5 py-2.5 rounded-full text-sm hover:bg-[#1a3a7c] transition-colors">
              Get Quotation
            </button>
            <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-amber-600 hover:bg-amber-700 text-white font-semibold px-5 py-2.5 rounded-full text-sm transition-colors">
              Contact Us
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
