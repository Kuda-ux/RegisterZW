'use client'

import { useState, useEffect, useCallback } from 'react'
import {
  Users, FileText, MessageCircle, LogOut, RefreshCw, ChevronDown,
  Search, Eye, EyeOff, Building2, Phone, Mail, Calendar,
  CheckCircle, Clock, AlertCircle, TrendingUp, Inbox, DollarSign,
  Filter, Send, ChevronRight,
} from 'lucide-react'

const STATUS_OPTIONS = [
  'Documents Received', 'Under Review', 'Name Search Submitted', 'Name Approved',
  'Documents Being Prepared', 'Awaiting Client Signature', 'Submitted to Registry',
  'Pending Registry Approval', 'Approved', 'Documents Ready', 'Correction Required',
]

const STATUS_COLORS: Record<string, string> = {
  'Documents Received': 'bg-sky-100 text-sky-700',
  'Under Review': 'bg-blue-100 text-blue-700',
  'Name Search Submitted': 'bg-indigo-100 text-indigo-700',
  'Name Approved': 'bg-violet-100 text-violet-700',
  'Documents Being Prepared': 'bg-amber-100 text-amber-700',
  'Awaiting Client Signature': 'bg-orange-100 text-orange-700',
  'Submitted to Registry': 'bg-purple-100 text-purple-700',
  'Pending Registry Approval': 'bg-yellow-100 text-yellow-700',
  'Approved': 'bg-emerald-100 text-emerald-700',
  'Documents Ready': 'bg-green-100 text-green-700',
  'Correction Required': 'bg-red-100 text-red-700',
}

interface Document { id: string; fieldName: string; fileName: string; filePath: string }
interface Client {
  id: string; fullName: string; phone: string; email: string; companyName: string
  service: string; status: string; referenceNo: string; statusNote: string | null
  notes: string; createdAt: string; documents: Document[]
}
interface ContactMessage {
  id: string; name: string; email: string; phone: string; subject: string; message: string; read: boolean; createdAt: string
}
interface Quotation {
  id: string; clientName: string | null; email: string | null; phone: string | null
  services: string; subtotal: number; addons: number; total: number; status: string; createdAt: string
}

export default function AdminPage() {
  const [pwd, setPwd] = useState('')
  const [showPwd, setShowPwd] = useState(false)
  const [authed, setAuthed] = useState(false)
  const [authError, setAuthError] = useState('')
  const [loggingIn, setLoggingIn] = useState(false)
  const [activeTab, setActiveTab] = useState<'clients' | 'inbox' | 'quotations'>('clients')

  const [clients, setClients] = useState<Client[]>([])
  const [messages, setMessages] = useState<ContactMessage[]>([])
  const [quotations, setQuotations] = useState<Quotation[]>([])
  const [loading, setLoading] = useState(false)

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [expanded, setExpanded] = useState<string | null>(null)
  const [updating, setUpdating] = useState<string | null>(null)
  const [statusEdits, setStatusEdits] = useState<Record<string, { status: string; note: string }>>({})
  const [expandedMsg, setExpandedMsg] = useState<string | null>(null)

  const headers = useCallback((extra?: Record<string, string>) => ({
    'x-admin-password': pwd,
    'Content-Type': 'application/json',
    ...extra,
  }), [pwd])

  const fetchAll = useCallback(async (password: string) => {
    setLoading(true)
    try {
      const [cRes, mRes, qRes] = await Promise.all([
        fetch('/api/clients', { headers: { 'x-admin-password': password } }),
        fetch('/api/admin/messages', { headers: { 'x-admin-password': password } }),
        fetch('/api/admin/quotations', { headers: { 'x-admin-password': password } }),
      ])
      if (!cRes.ok) throw new Error('Unauthorized')
      const [cData, mData, qData] = await Promise.all([cRes.json(), mRes.json(), qRes.json()])
      setClients(cData.clients || [])
      setMessages(mData.messages || [])
      setQuotations(qData.quotations || [])
    } catch {
      setAuthed(false)
    } finally {
      setLoading(false)
    }
  }, [])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setAuthError('')
    setLoggingIn(true)
    try {
      const res = await fetch('/api/clients', { headers: { 'x-admin-password': pwd } })
      if (res.ok) {
        sessionStorage.setItem('rzw_admin', pwd)
        setAuthed(true)
        await fetchAll(pwd)
      } else {
        setAuthError('Incorrect password. Please try again.')
      }
    } finally {
      setLoggingIn(false)
    }
  }

  const handleLogout = () => {
    sessionStorage.removeItem('rzw_admin')
    setAuthed(false)
    setPwd('')
    setClients([])
    setMessages([])
    setQuotations([])
  }

  useEffect(() => {
    const saved = sessionStorage.getItem('rzw_admin')
    if (saved) { setPwd(saved); setAuthed(true); fetchAll(saved) }
  }, [fetchAll])

  useEffect(() => {
    clients.forEach(c => {
      setStatusEdits(prev => prev[c.id] ? prev : { ...prev, [c.id]: { status: c.status, note: c.statusNote || '' } })
    })
  }, [clients])

  const handleStatusUpdate = async (clientId: string) => {
    const edit = statusEdits[clientId]
    if (!edit) return
    setUpdating(clientId)
    try {
      const res = await fetch('/api/clients', {
        method: 'PATCH',
        headers: headers(),
        body: JSON.stringify({ id: clientId, status: edit.status, statusNote: edit.note }),
      })
      if (res.ok) await fetchAll(pwd)
    } finally {
      setUpdating(null)
    }
  }

  const markMessageRead = async (id: string, read: boolean) => {
    await fetch('/api/admin/messages', { method: 'PATCH', headers: headers(), body: JSON.stringify({ id, read }) })
    setMessages(prev => prev.map(m => m.id === id ? { ...m, read } : m))
  }

  const filteredClients = clients.filter(c => {
    const matchSearch = [c.fullName, c.companyName, c.referenceNo, c.email, c.phone, c.service]
      .some(v => v?.toLowerCase().includes(search.toLowerCase()))
    const matchStatus = statusFilter === 'All' || c.status === statusFilter
    return matchSearch && matchStatus
  })

  const unreadCount = messages.filter(m => !m.read).length

  // ─── LOGIN SCREEN ───────────────────────────────────────────────────────────
  if (!authed) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0F2557] to-[#1a3a7c] flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden">
          <div className="bg-[#0F2557] px-8 py-8 text-center">
            <div className="w-16 h-16 bg-[#059669] rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Building2 className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-black text-white">RegisterZW</h1>
            <p className="text-blue-300 text-sm mt-1">Admin Management Portal</p>
          </div>
          <div className="px-8 py-8">
            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Admin Password</label>
                <div className="relative">
                  <input
                    type={showPwd ? 'text' : 'password'}
                    value={pwd}
                    onChange={e => setPwd(e.target.value)}
                    placeholder="Enter your admin password"
                    autoFocus
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 pr-12 focus:outline-none focus:ring-2 focus:ring-[#059669] text-gray-900"
                  />
                  <button type="button" onClick={() => setShowPwd(v => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    {showPwd ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
                {authError && (
                  <p className="text-red-600 text-sm mt-2 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />{authError}
                  </p>
                )}
              </div>
              <button type="submit" disabled={loggingIn || !pwd}
                className="w-full bg-[#0F2557] hover:bg-[#1a3a7c] disabled:bg-gray-300 text-white font-bold py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2">
                {loggingIn ? <><RefreshCw className="w-4 h-4 animate-spin" /> Verifying...</> : 'Sign In to Dashboard'}
              </button>
            </form>
            <div className="mt-6 text-center border-t border-gray-100 pt-5">
              <a href="/" className="text-sm text-gray-400 hover:text-[#059669] transition-colors">
                ← Back to RegisterZW Website
              </a>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // ─── DASHBOARD ──────────────────────────────────────────────────────────────
  const approved = clients.filter(c => ['Approved', 'Documents Ready'].includes(c.status)).length
  const inProgress = clients.filter(c => !['Approved', 'Documents Ready', 'Correction Required'].includes(c.status)).length
  const needAttention = clients.filter(c => c.status === 'Correction Required').length
  const totalRevenue = quotations.reduce((sum, q) => sum + (q.total || 0), 0)

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* ── TOP NAV ─────────────────────────────────────────────────────── */}
      <header className="bg-[#0F2557] text-white sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#059669] rounded-lg flex items-center justify-center">
              <Building2 className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="font-black text-base leading-none">RegisterZW</span>
              <span className="text-blue-300 text-xs block leading-none">Admin Portal</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => fetchAll(pwd)} disabled={loading}
              className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors">
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} /> Refresh
            </button>
            <a href="/" target="_blank"
              className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors">
              <ChevronRight className="w-4 h-4" /> Website
            </a>
            <button onClick={handleLogout}
              className="flex items-center gap-1.5 bg-red-500/20 hover:bg-red-500/30 text-red-200 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors">
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </div>
      </header>

      {/* ── STATS ROW ───────────────────────────────────────────────────── */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="flex items-center gap-3 bg-blue-50 rounded-xl px-4 py-3">
              <div className="w-10 h-10 bg-[#0F2557] rounded-xl flex items-center justify-center flex-shrink-0">
                <Users className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-2xl font-black text-[#0F2557]">{clients.length}</p>
                <p className="text-xs font-semibold text-gray-500">Total Clients</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-emerald-50 rounded-xl px-4 py-3">
              <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-2xl font-black text-emerald-700">{approved}</p>
                <p className="text-xs font-semibold text-gray-500">Approved</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-amber-50 rounded-xl px-4 py-3">
              <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-2xl font-black text-amber-700">{inProgress}</p>
                <p className="text-xs font-semibold text-gray-500">In Progress</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-red-50 rounded-xl px-4 py-3">
              <div className="w-10 h-10 bg-red-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <AlertCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-2xl font-black text-red-600">{needAttention}</p>
                <p className="text-xs font-semibold text-gray-500">Needs Attention</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── TABS ────────────────────────────────────────────────────────── */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex gap-1">
          {([
            { key: 'clients' as const, label: 'Clients', icon: Users, count: clients.length, countColor: 'bg-gray-400' },
            { key: 'inbox' as const, label: 'Inbox', icon: Inbox, count: unreadCount, countColor: unreadCount > 0 ? 'bg-red-500' : 'bg-gray-400' },
            { key: 'quotations' as const, label: 'Quotations', icon: TrendingUp, count: quotations.length, countColor: 'bg-gray-400' },
          ]).map(tab => (
            <button key={tab.key} onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-5 py-4 text-sm font-semibold border-b-2 transition-colors ${
                activeTab === tab.key
                  ? 'border-[#059669] text-[#059669]'
                  : 'border-transparent text-gray-500 hover:text-gray-800'}`}>
              <tab.icon className="w-4 h-4" />
              {tab.label}
              <span className={`${tab.countColor} text-white text-xs font-bold px-1.5 py-0.5 rounded-full min-w-[20px] text-center`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex-1 w-full">

        {/* ══ CLIENTS TAB ═══════════════════════════════════════════════ */}
        {activeTab === 'clients' && (
          <div className="space-y-4">
            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input value={search} onChange={e => setSearch(e.target.value)}
                  placeholder="Search name, company, reference, email, phone..."
                  className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#059669] text-sm" />
              </div>
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
                  className="pl-9 pr-8 py-3 border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#059669] text-sm font-medium text-gray-700 appearance-none">
                  <option value="All">All Statuses</option>
                  {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>

            <p className="text-xs text-gray-400 font-medium">{filteredClients.length} client{filteredClients.length !== 1 ? 's' : ''} shown</p>

            {loading ? (
              <div className="flex items-center justify-center py-20 gap-3 text-gray-400">
                <RefreshCw className="w-5 h-5 animate-spin" /> Loading clients...
              </div>
            ) : filteredClients.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
                <Users className="w-12 h-12 text-gray-200 mx-auto mb-3" />
                <p className="text-gray-500 font-semibold">No clients found</p>
                <p className="text-gray-400 text-sm mt-1">Try adjusting your search or filter</p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredClients.map(client => {
                  const edit = statusEdits[client.id] || { status: client.status, note: client.statusNote || '' }
                  const isOpen = expanded === client.id
                  const statusColor = STATUS_COLORS[client.status] || 'bg-gray-100 text-gray-600'
                  return (
                    <div key={client.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                      <button onClick={() => setExpanded(isOpen ? null : client.id)}
                        className="w-full flex items-center gap-4 p-4 text-left hover:bg-gray-50/50 transition-colors">
                        <div className="w-10 h-10 bg-[#0F2557] rounded-xl flex items-center justify-center flex-shrink-0 text-white font-black text-sm">
                          {client.fullName.charAt(0)}
                        </div>
                        <div className="flex-1 min-w-0 grid grid-cols-1 sm:grid-cols-4 gap-1 sm:gap-4">
                          <div>
                            <p className="font-bold text-[#0F2557] truncate">{client.fullName}</p>
                            <p className="text-xs text-gray-400 truncate">{client.companyName || 'No company name yet'}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-700 font-medium truncate">{client.service}</p>
                            <p className="text-xs text-gray-400 font-mono">#{client.referenceNo}</p>
                          </div>
                          <div>
                            <span className={`inline-block text-xs font-bold px-2.5 py-1 rounded-full ${statusColor}`}>
                              {client.status}
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-xs text-gray-400">{new Date(client.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</p>
                              <p className="text-xs text-gray-400">{client.documents.length} doc{client.documents.length !== 1 ? 's' : ''}</p>
                            </div>
                          </div>
                        </div>
                        <ChevronDown className={`w-5 h-5 text-gray-300 flex-shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                      </button>

                      {isOpen && (
                        <div className="border-t border-gray-100 bg-gray-50/50">
                          <div className="p-5 space-y-5">
                            {/* Client Details */}
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                              <div className="flex items-start gap-2">
                                <Phone className="w-4 h-4 text-[#059669] mt-0.5 flex-shrink-0" />
                                <div>
                                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wide">Phone</p>
                                  <a href={`tel:${client.phone}`} className="text-sm text-gray-800 font-medium hover:text-[#059669]">{client.phone}</a>
                                </div>
                              </div>
                              <div className="flex items-start gap-2">
                                <Mail className="w-4 h-4 text-[#059669] mt-0.5 flex-shrink-0" />
                                <div>
                                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wide">Email</p>
                                  <a href={`mailto:${client.email}`} className="text-sm text-gray-800 font-medium hover:text-[#059669] truncate block max-w-[160px]">{client.email}</a>
                                </div>
                              </div>
                              <div className="flex items-start gap-2">
                                <Calendar className="w-4 h-4 text-[#059669] mt-0.5 flex-shrink-0" />
                                <div>
                                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wide">Submitted</p>
                                  <p className="text-sm text-gray-800 font-medium">{new Date(client.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })}</p>
                                </div>
                              </div>
                            </div>

                            {client.notes && (
                              <div className="bg-blue-50 border border-blue-100 rounded-xl p-3">
                                <p className="text-xs font-bold text-blue-500 mb-1 uppercase tracking-wide">Client Notes</p>
                                <p className="text-sm text-blue-900">{client.notes}</p>
                              </div>
                            )}

                            {/* Submitted Documents */}
                            {client.documents.length > 0 && (
                              <div>
                                <p className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 flex items-center gap-1.5">
                                  <FileText className="w-4 h-4" /> Submitted Documents ({client.documents.length})
                                </p>
                                <div className="flex flex-wrap gap-2">
                                  {client.documents.map(doc => (
                                    <a
                                      key={doc.id}
                                      href={doc.filePath}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      download={doc.fileName}
                                      title={`Download ${doc.fileName}`}
                                      className="flex items-center gap-2 bg-white border border-[#059669]/40 hover:border-[#059669] hover:bg-emerald-50 rounded-lg px-3 py-2 text-xs font-medium text-gray-700 hover:text-[#059669] transition-all group"
                                    >
                                      <FileText className="w-3.5 h-3.5 text-[#059669] flex-shrink-0" />
                                      <div className="min-w-0">
                                        <span className="capitalize font-bold block">{doc.fieldName.replace(/([A-Z])/g, ' $1')}</span>
                                        <span className="text-gray-400 block truncate max-w-[140px]">{doc.fileName}</span>
                                      </div>
                                      <svg className="w-3 h-3 text-gray-400 group-hover:text-[#059669] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3M3 17V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                                      </svg>
                                    </a>
                                  ))}
                                </div>
                              </div>
                            )}

                            {/* Status Update Panel */}
                            <div className="bg-white rounded-xl border border-gray-200 p-4">
                              <p className="text-sm font-bold text-gray-700 mb-4 flex items-center gap-2">
                                <Send className="w-4 h-4 text-[#059669]" />
                                Update Registration Status
                                <span className="text-xs text-gray-400 font-normal ml-auto">Client will be notified by email</span>
                              </p>
                              <div className="grid sm:grid-cols-2 gap-3 mb-4">
                                <div>
                                  <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wide">New Status</label>
                                  <select value={edit.status}
                                    onChange={e => setStatusEdits(prev => ({ ...prev, [client.id]: { ...edit, status: e.target.value } }))}
                                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#059669] bg-white text-gray-800">
                                    {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                                  </select>
                                </div>
                                <div>
                                  <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wide">Message to Client (optional)</label>
                                  <input value={edit.note}
                                    onChange={e => setStatusEdits(prev => ({ ...prev, [client.id]: { ...edit, note: e.target.value } }))}
                                    placeholder="e.g. Please resubmit your ID document..."
                                    className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#059669]" />
                                </div>
                              </div>
                              <div className="flex items-center gap-3 flex-wrap">
                                <button onClick={() => handleStatusUpdate(client.id)} disabled={updating === client.id}
                                  className="flex items-center gap-2 bg-[#059669] hover:bg-[#047857] disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold px-5 py-2.5 rounded-lg text-sm transition-colors">
                                  {updating === client.id ? <><RefreshCw className="w-4 h-4 animate-spin" /> Updating...</> : <><CheckCircle className="w-4 h-4" /> Update & Notify Client</>}
                                </button>
                                <a href={`https://wa.me/${client.phone.replace(/\D/g, '')}?text=${encodeURIComponent(`Hello ${client.fullName}, this is RegisterZW regarding your company registration (Ref: #${client.referenceNo}). `)}`}
                                  target="_blank" rel="noopener noreferrer"
                                  className="flex items-center gap-2 bg-[#25D366] hover:bg-[#20BD5C] text-white font-bold px-4 py-2.5 rounded-lg text-sm transition-colors">
                                  <MessageCircle className="w-4 h-4" /> WhatsApp
                                </a>
                                <a href={`mailto:${client.email}?subject=Re: Your Registration #${client.referenceNo}`}
                                  className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold px-4 py-2.5 rounded-lg text-sm transition-colors">
                                  <Mail className="w-4 h-4" /> Email
                                </a>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )}

        {/* ══ INBOX TAB ═════════════════════════════════════════════════ */}
        {activeTab === 'inbox' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-xs text-gray-400 font-medium">{messages.length} message{messages.length !== 1 ? 's' : ''} · {unreadCount} unread</p>
            </div>

            {messages.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
                <Inbox className="w-12 h-12 text-gray-200 mx-auto mb-3" />
                <p className="text-gray-500 font-semibold">No messages yet</p>
                <p className="text-gray-400 text-sm mt-1">Messages from the contact form will appear here</p>
              </div>
            ) : (
              <div className="space-y-3">
                {messages.map(msg => {
                  const isOpen = expandedMsg === msg.id
                  return (
                    <div key={msg.id} className={`bg-white rounded-2xl border overflow-hidden shadow-sm transition-all ${!msg.read ? 'border-[#059669]/30 shadow-[#059669]/5' : 'border-gray-100'}`}>
                      <button onClick={() => {
                        setExpandedMsg(isOpen ? null : msg.id)
                        if (!msg.read) markMessageRead(msg.id, true)
                      }} className="w-full flex items-center gap-4 p-4 text-left hover:bg-gray-50/50 transition-colors">
                        <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${!msg.read ? 'bg-[#059669]' : 'bg-gray-200'}`} />
                        <div className="flex-1 min-w-0 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
                          <div>
                            <p className={`font-bold truncate ${!msg.read ? 'text-[#0F2557]' : 'text-gray-700'}`}>{msg.name}</p>
                            <p className="text-xs text-gray-400 truncate">{msg.email}</p>
                          </div>
                          <div className="sm:col-span-2">
                            <p className={`text-sm truncate ${!msg.read ? 'font-semibold text-gray-800' : 'text-gray-600'}`}>{msg.subject || 'General Enquiry'}</p>
                            <p className="text-xs text-gray-400 truncate">{msg.message.substring(0, 80)}...</p>
                          </div>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <p className="text-xs text-gray-400">{new Date(msg.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })}</p>
                          {!msg.read && <span className="text-xs font-bold text-[#059669]">NEW</span>}
                        </div>
                        <ChevronDown className={`w-4 h-4 text-gray-300 flex-shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                      </button>

                      {isOpen && (
                        <div className="border-t border-gray-100 p-5 bg-gray-50/50 space-y-4">
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                            <div>
                              <p className="text-xs font-bold text-gray-400 uppercase tracking-wide">From</p>
                              <p className="text-sm font-semibold text-gray-800 mt-0.5">{msg.name}</p>
                            </div>
                            <div>
                              <p className="text-xs font-bold text-gray-400 uppercase tracking-wide">Email</p>
                              <a href={`mailto:${msg.email}`} className="text-sm font-medium text-[#059669] mt-0.5 block">{msg.email}</a>
                            </div>
                            {msg.phone && (
                              <div>
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-wide">Phone</p>
                                <a href={`tel:${msg.phone}`} className="text-sm font-medium text-gray-800 mt-0.5 block">{msg.phone}</a>
                              </div>
                            )}
                          </div>
                          <div className="bg-white rounded-xl border border-gray-200 p-4">
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-2">{msg.subject || 'Message'}</p>
                            <p className="text-sm text-gray-800 leading-relaxed whitespace-pre-wrap">{msg.message}</p>
                          </div>
                          <div className="flex items-center gap-3 flex-wrap">
                            <a href={`mailto:${msg.email}?subject=Re: ${msg.subject || 'Your Enquiry'}`}
                              className="flex items-center gap-2 bg-[#059669] hover:bg-[#047857] text-white font-bold px-4 py-2 rounded-lg text-sm transition-colors">
                              <Mail className="w-4 h-4" /> Reply via Email
                            </a>
                            {msg.phone && (
                              <a href={`https://wa.me/${msg.phone.replace(/\D/g, '')}?text=${encodeURIComponent(`Hello ${msg.name}, thank you for contacting RegisterZW. `)}`}
                                target="_blank" rel="noopener noreferrer"
                                className="flex items-center gap-2 bg-[#25D366] hover:bg-[#20BD5C] text-white font-bold px-4 py-2 rounded-lg text-sm transition-colors">
                                <MessageCircle className="w-4 h-4" /> WhatsApp
                              </a>
                            )}
                            {msg.read && (
                              <button onClick={() => markMessageRead(msg.id, false)}
                                className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-600 font-medium px-4 py-2 rounded-lg text-sm transition-colors">
                                Mark as Unread
                              </button>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )}

        {/* ══ QUOTATIONS TAB ════════════════════════════════════════════ */}
        {activeTab === 'quotations' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <p className="text-xs text-gray-400 font-medium">{quotations.length} quotation{quotations.length !== 1 ? 's' : ''} received</p>
              <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-100 rounded-xl px-4 py-2">
                <DollarSign className="w-4 h-4 text-emerald-600" />
                <span className="text-sm font-bold text-emerald-700">Pipeline Value: </span>
                <span className="text-sm font-black text-emerald-700">${totalRevenue.toFixed(2)}</span>
              </div>
            </div>

            {quotations.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
                <TrendingUp className="w-12 h-12 text-gray-200 mx-auto mb-3" />
                <p className="text-gray-500 font-semibold">No quotations yet</p>
                <p className="text-gray-400 text-sm mt-1">Quotation requests from clients will appear here</p>
              </div>
            ) : (
              <div className="space-y-3">
                {quotations.map(q => {
                  let serviceList: string[] = []
                  try { serviceList = JSON.parse(q.services) } catch { serviceList = [q.services] }
                  return (
                    <div key={q.id} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="font-bold text-[#0F2557]">{q.clientName || 'Anonymous'}</p>
                            <span className="text-xs bg-emerald-100 text-emerald-700 font-bold px-2 py-0.5 rounded-full">{q.status}</span>
                          </div>
                          <div className="flex items-center gap-4 text-xs text-gray-400 mb-3">
                            {q.email && <span className="flex items-center gap-1"><Mail className="w-3 h-3" />{q.email}</span>}
                            {q.phone && <span className="flex items-center gap-1"><Phone className="w-3 h-3" />{q.phone}</span>}
                            <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{new Date(q.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {serviceList.map((s, i) => (
                              <span key={i} className="text-xs bg-blue-50 text-blue-700 border border-blue-100 px-2.5 py-1 rounded-full font-medium">{s}</span>
                            ))}
                          </div>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <p className="text-2xl font-black text-[#0F2557]">${q.total.toFixed(2)}</p>
                          <p className="text-xs text-gray-400">USD</p>
                          {q.email && (
                            <a href={`mailto:${q.email}?subject=Following up on your RegisterZW quotation`}
                              className="inline-flex items-center gap-1 mt-2 text-xs bg-[#0F2557] text-white font-semibold px-3 py-1.5 rounded-lg hover:bg-[#1a3a7c] transition-colors">
                              <Send className="w-3 h-3" /> Follow Up
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )}

      </main>

      <footer className="border-t border-gray-200 bg-white py-4 text-center text-xs text-gray-400">
        RegisterZW Admin Portal · Secure Session · {new Date().getFullYear()}
      </footer>
    </div>
  )
}
