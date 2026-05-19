'use client'

import { motion } from 'framer-motion'
import { Shield, CheckCircle, Globe, Zap, ArrowRight, ChevronDown } from 'lucide-react'

const trustBadges = [
  { icon: Shield, text: 'Secure Document Upload', color: 'text-emerald-400' },
  { icon: CheckCircle, text: 'Transparent Process', color: 'text-blue-300' },
  { icon: Globe, text: 'Zimbabwe Registration Guidance', color: 'text-yellow-400' },
  { icon: Zap, text: 'Fast Client Support', color: 'text-orange-400' },
]

const scrollTo = (id: string) => {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#0F2557]"
    >
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
        }}
      />

      {/* Gradient orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-900/20 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white/90 text-sm font-medium px-4 py-2 rounded-full mb-8 backdrop-blur"
        >
          <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
          Trusted Zimbabwe Company Registration Platform
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-[1.1] tracking-tight"
        >
          Register Your Company in
          <br />
          <span className="relative">
            <span
              style={{
                background: 'linear-gradient(135deg, #F59E0B 0%, #10B981 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Zimbabwe With Confidence
            </span>
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto mb-10 leading-relaxed"
        >
          We help individuals, startups, and businesses register{' '}
          <strong className="text-white">Private Limited Companies</strong> and{' '}
          <strong className="text-white">Private Business Corporations</strong> in Zimbabwe. Learn
          the process, upload your documents, request a quotation, and track your company
          registration status from one secure platform.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <button
            onClick={() => scrollTo('upload')}
            className="flex items-center gap-2 bg-[#059669] hover:bg-[#047857] text-white font-bold px-8 py-4 rounded-full text-base transition-all shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:scale-105 active:scale-95"
          >
            Start Registration
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => scrollTo('quotation')}
            className="flex items-center gap-2 bg-[#D97706] hover:bg-[#B45309] text-white font-bold px-8 py-4 rounded-full text-base transition-all shadow-lg shadow-yellow-500/30 hover:scale-105 active:scale-95"
          >
            Request Quotation
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => scrollTo('status')}
            className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold px-8 py-4 rounded-full text-base transition-all border border-white/30 backdrop-blur hover:scale-105 active:scale-95"
          >
            Check Company Status
          </button>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 max-w-4xl mx-auto"
        >
          {trustBadges.map((badge, i) => (
            <motion.div
              key={badge.text}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.1 }}
              className="flex items-center gap-3 bg-white/10 backdrop-blur border border-white/15 rounded-2xl px-4 py-3 text-left"
            >
              <badge.icon className={`w-5 h-5 flex-shrink-0 ${badge.color}`} />
              <span className="text-white text-sm font-medium">{badge.text}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="flex flex-wrap items-center justify-center gap-8 mt-16 mb-8"
        >
          {[
            { value: '500+', label: 'Companies Registered' },
            { value: '4 Steps', label: 'Simple Process' },
            { value: '100%', label: 'Secure & Compliant' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-black text-white">{stat.value}</div>
              <div className="text-sm text-blue-300">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={() => scrollTo('how-it-works')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ delay: 1, duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/50 hover:text-white/80 transition-colors"
      >
        <span className="text-xs">Scroll to explore</span>
        <ChevronDown className="w-5 h-5" />
      </motion.button>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 60L1440 60L1440 30C1200 60 720 0 360 20C180 30 60 50 0 60Z" fill="white" />
        </svg>
      </div>
    </section>
  )
}
