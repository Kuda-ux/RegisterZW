'use client'

import { useState, useRef, type ChangeEvent } from 'react'
import { motion } from 'framer-motion'
import { Upload, Shield, CheckCircle, FileText, X, Loader2 } from 'lucide-react'

const serviceOptions = [
  'New Pvt Ltd Registration', 'New PBC Registration', 'Name Search Only',
  'Document Review', 'Director Change', 'Address Change',
  'Company Name Change', 'TIN Assistance', 'Tax Clearance Support', 'Other',
]

interface FileUpload { file: File; name: string }

interface FormFiles {
  certificate: FileUpload | null
  cr5: FileUpload | null
  cr6: FileUpload | null
  memorandum: FileUpload | null
  id: FileUpload | null
  proofOfAddress: FileUpload | null
}

const fileFields = [
  { key: 'certificate' as const, label: 'Certificate of Incorporation', hint: 'Upload if you have one' },
  { key: 'cr5' as const, label: 'CR5 / Old CR6 (Registered Address)', hint: 'PDF, JPG, PNG, DOCX' },
  { key: 'cr6' as const, label: 'CR6 / Old CR14 (Directors & Secretaries)', hint: 'PDF, JPG, PNG, DOCX' },
  { key: 'memorandum' as const, label: 'Memorandum & Articles', hint: 'PDF or DOCX preferred' },
  { key: 'id' as const, label: 'National ID or Passport', hint: 'JPG, PNG or PDF' },
  { key: 'proofOfAddress' as const, label: 'Proof of Address', hint: 'Utility bill, bank statement, etc.' },
]

export default function UploadDocuments() {
  const [form, setForm] = useState({ fullName: '', phone: '', email: '', companyName: '', service: '', notes: '' })
  const [files, setFiles] = useState<FormFiles>({ certificate: null, cr5: null, cr6: null, memorandum: null, id: null, proofOfAddress: null })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const fileRefs = useRef<Record<string, HTMLInputElement | null>>({})

  const handleFile = (key: keyof FormFiles, e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) setFiles(prev => ({ ...prev, [key]: { file, name: file.name } }))
  }

  const removeFile = (key: keyof FormFiles) => {
    setFiles(prev => ({ ...prev, [key]: null }))
    if (fileRefs.current[key]) fileRefs.current[key]!.value = ''
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    if (!form.fullName || !form.phone || !form.email || !form.service) {
      setError('Please fill in all required fields.')
      return
    }
    setLoading(true)
    try {
      const formData = new FormData()
      Object.entries(form).forEach(([k, v]) => formData.append(k, v))
      Object.entries(files).forEach(([k, v]) => { if (v) formData.append(k, v.file) })
      const res = await fetch('/api/upload', { method: 'POST', body: formData })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Upload failed')
      setSuccess(data.referenceNo)
      setForm({ fullName: '', phone: '', email: '', companyName: '', service: '', notes: '' })
      setFiles({ certificate: null, cr5: null, cr6: null, memorandum: null, id: null, proofOfAddress: null })
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <section id="upload" className="py-20 bg-gray-50">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-3xl p-10 shadow-xl border border-emerald-100">
            <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-emerald-600" />
            </div>
            <h2 className="text-2xl font-black text-[#0F2557] mb-3">Documents Received!</h2>
            <p className="text-gray-600 mb-4">Your documents have been received. Our team will review them and update your status.</p>
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 mb-6">
              <p className="text-sm text-emerald-700 font-medium mb-2">Your Reference Number</p>
              <p className="text-2xl font-black text-[#0F2557] tracking-wider">{success}</p>
              <p className="text-xs text-gray-500 mt-2">Save this reference number to check your status anytime.</p>
            </div>
            <button onClick={() => { setSuccess(null); document.getElementById('status')?.scrollIntoView({ behavior: 'smooth' }) }}
              className="bg-[#0F2557] text-white font-bold px-6 py-3 rounded-full hover:bg-[#1a3a7c] transition-colors">
              Check Status →
            </button>
          </motion.div>
        </div>
      </section>
    )
  }

  return (
    <section id="upload" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <span className="inline-block bg-[#059669]/10 text-[#059669] text-sm font-bold px-4 py-1.5 rounded-full mb-4 uppercase tracking-wide">Secure Upload</span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0F2557] mb-4">Upload Your Documents</h2>
          <p className="text-gray-500 max-w-xl mx-auto">Submit your details and documents securely. Our team will review everything and get back to you promptly.</p>
          <div className="flex items-center justify-center gap-2 mt-4 text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-4 py-2 w-fit mx-auto">
            <Shield className="w-4 h-4" /> Secure & Confidential Submission
          </div>
        </motion.div>

        <motion.form initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} onSubmit={handleSubmit}
          className="bg-white rounded-3xl shadow-lg border border-gray-100 p-6 sm:p-10">

          {/* Personal Info */}
          <h3 className="text-lg font-bold text-[#0F2557] mb-5 flex items-center gap-2">
            <span className="w-7 h-7 bg-[#0F2557] text-white rounded-full flex items-center justify-center text-sm font-bold">1</span>
            Your Information
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {[
              { label: 'Full Name *', key: 'fullName', type: 'text', placeholder: 'e.g. Tawanda Moyo' },
              { label: 'Phone Number *', key: 'phone', type: 'tel', placeholder: '+263 77 123 4567' },
              { label: 'Email Address *', key: 'email', type: 'email', placeholder: 'you@example.com' },
              { label: 'Company Name (if existing)', key: 'companyName', type: 'text', placeholder: 'e.g. Moyo Trading Pvt Ltd' },
            ].map(field => (
              <div key={field.key}>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">{field.label}</label>
                <input type={field.type} placeholder={field.placeholder}
                  value={form[field.key as keyof typeof form]}
                  onChange={e => setForm(prev => ({ ...prev, [field.key]: e.target.value }))}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#059669] focus:border-transparent transition-all" />
              </div>
            ))}
            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Service Required *</label>
              <select value={form.service} onChange={e => setForm(prev => ({ ...prev, service: e.target.value }))}
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#059669] focus:border-transparent transition-all bg-white">
                <option value="">Select a service...</option>
                {serviceOptions.map(o => <option key={o} value={o}>{o}</option>)}
              </select>
            </div>
          </div>

          {/* File Uploads */}
          <h3 className="text-lg font-bold text-[#0F2557] mb-5 flex items-center gap-2">
            <span className="w-7 h-7 bg-[#0F2557] text-white rounded-full flex items-center justify-center text-sm font-bold">2</span>
            Upload Documents <span className="text-sm font-normal text-gray-400">(PDF, JPG, PNG, DOCX — optional)</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {fileFields.map(field => (
              <div key={field.key}>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">{field.label}</label>
                {files[field.key] ? (
                  <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2.5">
                    <FileText className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    <span className="text-sm text-emerald-800 flex-1 truncate">{files[field.key]!.name}</span>
                    <button type="button" onClick={() => removeFile(field.key)} className="text-red-400 hover:text-red-600">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <label className="flex items-center gap-3 border-2 border-dashed border-gray-200 rounded-xl px-3 py-3 cursor-pointer hover:border-[#059669] hover:bg-emerald-50 transition-all group">
                    <Upload className="w-4 h-4 text-gray-400 group-hover:text-[#059669]" />
                    <div>
                      <p className="text-sm text-gray-500 group-hover:text-[#059669]">Click to upload</p>
                      <p className="text-xs text-gray-400">{field.hint}</p>
                    </div>
                    <input type="file" className="hidden" accept=".pdf,.jpg,.jpeg,.png,.docx"
                      ref={el => { fileRefs.current[field.key] = el }}
                      onChange={e => handleFile(field.key, e)} />
                  </label>
                )}
              </div>
            ))}
          </div>

          {/* Notes */}
          <h3 className="text-lg font-bold text-[#0F2557] mb-4 flex items-center gap-2">
            <span className="w-7 h-7 bg-[#0F2557] text-white rounded-full flex items-center justify-center text-sm font-bold">3</span>
            Additional Notes
          </h3>
          <textarea value={form.notes} onChange={e => setForm(prev => ({ ...prev, notes: e.target.value }))}
            placeholder="Any additional information, special instructions, or questions for our team..."
            rows={4} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#059669] transition-all resize-none mb-6" />

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-red-700 text-sm mb-4">{error}</div>
          )}

          <button type="submit" disabled={loading}
            className="w-full bg-[#059669] hover:bg-[#047857] disabled:bg-gray-300 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 text-base shadow-md">
            {loading ? <><Loader2 className="w-5 h-5 animate-spin" /> Submitting...</> : <><Upload className="w-5 h-5" /> Submit Documents Securely</>}
          </button>
          <p className="text-center text-xs text-gray-400 mt-3">
            By submitting, you agree that your documents are handled securely and confidentially.
          </p>
        </motion.form>
      </div>
    </section>
  )
}
