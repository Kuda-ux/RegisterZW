'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, HelpCircle } from 'lucide-react'

const faqs = [
  {
    q: 'What is CR14?',
    a: 'CR14 was the old form used to list company directors and secretaries in Zimbabwe. It has been replaced by CR6 under the new Companies and Other Business Entities Act (COBE Act). If you have an old CR14, it is still valid as a historical document but any new amendments must now use CR6.',
  },
  {
    q: 'What is CR6?',
    a: 'CR6 is the current form used to list all company directors and secretaries. It replaced the old CR14. Whenever directors change, resign, or are appointed, CR6 must be submitted to the Companies Registry. Think of CR6 as the new CR14.',
  },
  {
    q: 'What is CR5?',
    a: 'CR5 is the current form used to record a company\'s registered office address (physical and postal). Under the older Companies Act, people sometimes referred to this as CR6. Now, CR5 handles address records and CR6 handles directors/secretaries.',
  },
  {
    q: 'Can I upload old company documents?',
    a: 'Yes! You can upload your old CR14, CR6, Certificate of Incorporation, Memorandum & Articles, or any other company documents. Our team will review them, advise on what is still valid, and help you understand what updates may be needed.',
  },
  {
    q: 'Can I check if my company is already registered?',
    a: 'Yes. You can enter your company name, reference number, or email in the Status Checker section on this page. For official public searches, you can also visit the CBRM (Companies and Business Registry Manager) offices or use official government portals.',
  },
  {
    q: 'Can I get a quotation before registering?',
    a: 'Absolutely. Use the Quotation Generator section on this page to select the services you need and instantly see a price breakdown. You can download the quotation as a PDF, send it to your email, or share it via WhatsApp — with no commitment required.',
  },
  {
    q: 'How long does company registration take?',
    a: 'The typical process takes 2 to 6 weeks from submission, depending on the Companies Registry\'s workload and whether any corrections are needed. Name search alone takes about 5–10 business days. Urgent processing may be available for an additional fee.',
  },
  {
    q: 'What is the difference between a PBC and a Pvt Ltd?',
    a: 'A Private Business Corporation (PBC) is simpler and cheaper to register — ideal for small businesses, sole traders, and small partnerships. A Private Limited Company (Pvt Ltd) is a more formal corporate structure with shares and shareholders — better for businesses seeking investment, tenders, or contracts. We recommend PBC for small operations and Pvt Ltd for growth-oriented businesses.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="faq" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
          <span className="inline-block bg-[#0F2557]/10 text-[#0F2557] text-sm font-bold px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">FAQ</span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0F2557] mb-4">Frequently Asked Questions</h2>
          <p className="text-gray-500 max-w-xl mx-auto">Clear answers to common questions about company registration in Zimbabwe, CR5, CR6, and more.</p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
              <button onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 p-5 text-left hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  <HelpCircle className={`w-5 h-5 flex-shrink-0 ${open === i ? 'text-[#059669]' : 'text-gray-300'}`} />
                  <span className={`font-semibold text-sm sm:text-base ${open === i ? 'text-[#0F2557]' : 'text-gray-700'}`}>{faq.q}</span>
                </div>
                <ChevronDown className={`w-5 h-5 flex-shrink-0 text-gray-400 transition-transform ${open === i ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }} className="overflow-hidden">
                    <div className="px-5 pb-5 pl-14">
                      <p className="text-gray-600 text-sm leading-relaxed">{faq.a}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mt-10 text-center">
          <p className="text-gray-500 mb-4">Still have questions? We are here to help.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href={`https://wa.me/263771234567`} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white font-semibold px-5 py-2.5 rounded-full hover:bg-[#20BD5C] transition-colors text-sm">
              Chat on WhatsApp
            </a>
            <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-2 bg-[#0F2557] text-white font-semibold px-5 py-2.5 rounded-full hover:bg-[#1a3a7c] transition-colors text-sm">
              Contact Us
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
