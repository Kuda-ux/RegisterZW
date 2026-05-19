'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, CheckCircle, Clock, AlertCircle, Loader2, Activity } from 'lucide-react'

const STATUS_ORDER = [
  'Documents Received', 'Under Review', 'Name Search Submitted', 'Name Approved',
  'Documents Being Prepared', 'Awaiting Client Signature', 'Submitted to Registry',
  'Pending Registry Approval', 'Approved', 'Documents Ready',
]

function getStatusIndex(status: string) {
  const idx = STATUS_ORDER.indexOf(status)
  return idx === -1 ? 0 : idx
}

function getStatusColor(status: string) {
  if (['Approved', 'Documents Ready'].includes(status)) return 'text-emerald-600 bg-emerald-100 border-emerald-300'
  if (['Correction Required'].includes(status)) return 'text-red-600 bg-red-100 border-red-300'
  if (['Pending Registry Approval', 'Submitted to Registry'].includes(status)) return 'text-blue-600 bg-blue-100 border-blue-300'
  return 'text-yellow-700 bg-yellow-100 border-yellow-300'
}

interface ClientData {
  id: string
  fullName: string
  companyName: string
  service: string
  status: string
  referenceNo: string
  statusNote?: string
  createdAt: string
}

export default function StatusChecker() {
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [client, setClient] = useState<ClientData | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim()) return
    setLoading(true)
    setError(null)
    setClient(null)
    try {
      const res = await fetch(`/api/status?query=${encodeURIComponent(query.trim())}`)
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Not found')
      setClient(data.client)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'No record found. Please check your reference number, email or phone.')
    } finally {
      setLoading(false)
    }
  }

  const statusIdx = client ? getStatusIndex(client.status) : 0
  const isCorrectionRequired = client?.status === 'Correction Required'

  return (
    <section id="status" className="py-20 bg-[#0F2557]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <span className="inline-block bg-white/10 text-white text-sm font-bold px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">Status Tracker</span>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">Check Your Registration Status</h2>
          <p className="text-blue-200 max-w-xl mx-auto">Enter your reference number, email address, or phone number to see the current status of your company registration.</p>
        </motion.div>

        {/* Search Form */}
        <motion.form initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} onSubmit={handleSearch}
          className="flex gap-3 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Reference number, email, or phone..."
              className="w-full pl-12 pr-4 py-4 rounded-2xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#059669] text-sm" />
          </div>
          <button type="submit" disabled={loading}
            className="bg-[#059669] hover:bg-[#047857] disabled:bg-gray-400 text-white font-bold px-6 py-4 rounded-2xl transition-colors flex items-center gap-2 whitespace-nowrap">
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className="w-5 h-5" />}
            {loading ? 'Searching...' : 'Check Status'}
          </button>
        </motion.form>

        {/* Error */}
        {error && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="bg-red-50 border border-red-200 rounded-2xl p-4 flex items-center gap-3 mb-6">
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
            <p className="text-red-700 text-sm">{error}</p>
          </motion.div>
        )}

        {/* Results */}
        <AnimatePresence>
          {client && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className="bg-white rounded-3xl overflow-hidden">
              {/* Header */}
              <div className="bg-gray-50 border-b border-gray-100 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-1">Reference #{client.referenceNo}</p>
                  <h3 className="text-xl font-black text-[#0F2557]">{client.companyName || client.fullName}</h3>
                  <p className="text-sm text-gray-500">{client.service}</p>
                </div>
                <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold border ${getStatusColor(client.status)}`}>
                  {['Approved', 'Documents Ready'].includes(client.status)
                    ? <CheckCircle className="w-4 h-4" />
                    : isCorrectionRequired ? <AlertCircle className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                  {client.status}
                </span>
              </div>

              {/* Timeline */}
              <div className="p-6">
                <h4 className="font-bold text-[#0F2557] mb-6 flex items-center gap-2">
                  <Activity className="w-4 h-4" /> Registration Progress
                </h4>
                <div className="space-y-0">
                  {STATUS_ORDER.map((s, i) => {
                    const isPast = i < statusIdx
                    const isCurrent = i === statusIdx
                    const isFuture = i > statusIdx
                    return (
                      <div key={s} className="flex items-start gap-4 group">
                        <div className="flex flex-col items-center">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-bold transition-all ${
                            isPast ? 'bg-[#059669] text-white' :
                            isCurrent ? 'bg-[#0F2557] text-white ring-4 ring-blue-200' :
                            'bg-gray-100 text-gray-400'
                          }`}>
                            {isPast ? <CheckCircle className="w-4 h-4" /> : <span>{i + 1}</span>}
                          </div>
                          {i < STATUS_ORDER.length - 1 && (
                            <div className={`w-0.5 h-8 ${isPast ? 'bg-[#059669]' : 'bg-gray-200'}`} />
                          )}
                        </div>
                        <div className={`pb-4 ${isFuture ? 'opacity-40' : ''}`}>
                          <p className={`font-semibold text-sm mt-1 ${isCurrent ? 'text-[#0F2557]' : isPast ? 'text-gray-600' : 'text-gray-400'}`}>{s}</p>
                          {isCurrent && (
                            <span className="inline-block text-xs bg-[#0F2557] text-white px-2 py-0.5 rounded-full mt-1">Current Stage</span>
                          )}
                        </div>
                      </div>
                    )
                  })}

                  {/* Correction Required — shown separately */}
                  {isCorrectionRequired && (
                    <div className="mt-4 bg-red-50 border border-red-200 rounded-2xl p-4 flex gap-3">
                      <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-red-700 text-sm">Correction Required</p>
                        <p className="text-red-600 text-sm mt-1">{client.statusNote || 'Please contact us for details on the correction needed.'}</p>
                      </div>
                    </div>
                  )}
                </div>

                {client.statusNote && !isCorrectionRequired && (
                  <div className="mt-4 bg-blue-50 border border-blue-200 rounded-xl p-4">
                    <p className="text-sm text-blue-700"><strong>Note from our team:</strong> {client.statusNote}</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Help text */}
        {!client && !error && !loading && (
          <p className="text-center text-blue-300 text-sm mt-4">
            Don&apos;t have a reference number? <button onClick={() => document.getElementById('upload')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-white underline hover:no-underline">Upload your documents</button> to receive one.
          </p>
        )}
      </div>
    </section>
  )
}
