'use client'

import { motion } from 'framer-motion'
import { Search, FileText, Send, Award } from 'lucide-react'

const steps = [
  {
    step: '01',
    icon: Search,
    title: 'Name Search',
    description:
      'You submit 3–5 proposed company names. We search the Companies Registry to check which names are available and not already registered.',
    color: 'bg-blue-50 border-blue-200',
    iconBg: 'bg-[#0F2557]',
    badge: 'Step 1',
  },
  {
    step: '02',
    icon: FileText,
    title: 'Document Preparation',
    description:
      'Once a name is approved, we prepare all required company documents — Memorandum & Articles, CR5 (registered address), CR6 (directors and secretaries), and more.',
    color: 'bg-emerald-50 border-emerald-200',
    iconBg: 'bg-[#059669]',
    badge: 'Step 2',
  },
  {
    step: '03',
    icon: Send,
    title: 'Submission',
    description:
      'After you sign and return all documents, we lodge them with the Zimbabwe Companies Registry (CBRM) for official registration processing.',
    color: 'bg-yellow-50 border-yellow-200',
    iconBg: 'bg-[#D97706]',
    badge: 'Step 3',
  },
  {
    step: '04',
    icon: Award,
    title: 'Approval & Documents',
    description:
      'Once approved by the Registry, you receive your Certificate of Incorporation, CR5, CR6, and Memorandum & Articles — your company is now officially registered!',
    color: 'bg-purple-50 border-purple-200',
    iconBg: 'bg-purple-600',
    badge: 'Step 4',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-[#059669]/10 text-[#059669] text-sm font-bold px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">
            The Process
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0F2557] mb-4">
            How Company Registration Works in Zimbabwe
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            We guide you through every step of the process. From name search to receiving your
            official company documents — simple, clear, and fully supported.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-20 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-[#0F2557] via-[#059669] to-purple-600 opacity-20" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative"
              >
                <div
                  className={`rounded-2xl border-2 p-6 h-full ${step.color} hover:shadow-lg transition-all duration-300 group`}
                >
                  {/* Step number + icon */}
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className={`w-14 h-14 ${step.iconBg} rounded-2xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform`}
                    >
                      <step.icon className="w-7 h-7 text-white" />
                    </div>
                    <span className="text-5xl font-black text-gray-100 select-none">{step.step}</span>
                  </div>

                  {/* Badge */}
                  <span className="inline-block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
                    {step.badge}
                  </span>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-[#0F2557] mb-3">{step.title}</h3>

                  {/* Description */}
                  <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                </div>

                {/* Mobile connector */}
                {index < steps.length - 1 && (
                  <div className="flex justify-center my-2 lg:hidden">
                    <div className="w-0.5 h-8 bg-gray-200" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-12 bg-[#0F2557] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div>
            <h4 className="text-white font-bold text-lg mb-1">
              Ready to register your company?
            </h4>
            <p className="text-blue-200 text-sm">
              Upload your documents now and we will handle the rest from start to finish.
            </p>
          </div>
          <button
            onClick={() => {
              document.getElementById('upload')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="flex-shrink-0 bg-[#059669] hover:bg-[#047857] text-white font-bold px-6 py-3 rounded-full transition-all whitespace-nowrap"
          >
            Start Now →
          </button>
        </motion.div>
      </div>
    </section>
  )
}
