'use client'

import { useState, useEffect, useCallback } from 'react'
import { Users, FileText, MessageCircle, LogOut, RefreshCw, ChevronDown, Download, Search } from 'lucide-react'

const STATUS_OPTIONS = [
  'Documents Received', 'Under Review', 'Name Search Submitted', 'Name Approved',
  'Documents Being Prepared', 'Awaiting Client Signature', 'Submitted to Registry',
  'Pending Registry Approval', 'Approved', 'Documents Ready', 'Correction Required',
]

interface Document { id: string; fieldName: string; fileName: string; filePath: string }
interface Client {
  id: string; fullName: string; phone: string; email: string; companyName: string
  service: string; status: string; referenceNo: string; statusNote: string | null
  notes: string; createdAt: string; documents: Document[]
}

export default function AdminPage() {
  const [password, setPassword] = useState('')
  const [authed, setAuthed] = useState(false)
  const [authError, setAuthError] = useState('')
  const [clients, setClients] = useState<Client[]>([])
  const [loading, setLoading] = useState(false)
  const [search, setSearch] = useState('')
  const [expanded, setExpanded] = useState<string | null>(null)
  const [updating, setUpdating] = useState<string | null>(null)
  const [statusEdits, setStatusEdits] = useState<Record<string, { status: string; note: string }>>({})

  const fetchClients = useCallback(async (pwd: string) => {
    setLoading(true)
    try {
      const res = await fetch('/api/clients', { headers: { 'x-admin-password': pwd } })
      if (!res.ok) throw new Error('Unauthorized')
      const data = await res.json()
      setClients(data.clients)
    } catch {
      setAuthed(false)
    } finally {
      setLoading(false)
    }
  }, [])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setAuthError('')
    const res = await fetch('/api/clients', { headers: { 'x-admin-password': password } })
    if (res.ok) {
      setAuthed(true)
      const data = await res.json()
      setClients(data.clients)
    } else {
      setAuthError('Invalid password. Please try again.')
    }
  }

  const handleStatusUpdate = async (clientId: string) => {
    const edit = statusEdits[clientId]
    if (!edit) return
    setUpdating(clientId)
    try {
      await fetch('/api/clients', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', 'x-admin-password': password },
        body: JSON.stringify({ id: clientId, status: edit.status, statusNote: edit.note }),
      })
      await fetchClients(password)
    } finally {
      setUpdating(null)
    }
  }

  useEffect(() => {
    clients.forEach(c => {
      if (!statusEdits[c.id]) {
        setStatusEdits(prev => ({ ...prev, [c.id]: { status: c.status, note: c.statusNote || '' } }))
      }
    })
  }, [clients, statusEdits])

  const filtered = clients.filter(c =>
    [c.fullName, c.companyName, c.referenceNo, c.email, c.phone, c.service, c.status]
      .some(v => v?.toLowerCase().includes(search.toLowerCase()))
  )

  if (!authed) {
    return (
      <div className="min-h-screen bg-[#0F2557] flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-[#0F2557] rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl font-black text-[#0F2557]">Admin Dashboard</h1>
            <p className="text-gray-500 text-sm mt-1">RegisterZW Management Panel</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Admin Password</label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)}
                placeholder="Enter admin password" autoFocus
                className="w-full border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#059669]" />
            </div>
            {authError && <p className="text-red-600 text-sm">{authError}</p>}
            <button type="submit" className="w-full bg-[#0F2557] hover:bg-[#1a3a7c] text-white font-bold py-3 rounded-xl transition-colors">
              Login
            </button>
          </form>
          <div className="mt-6 text-center">
            <a href="/" className="text-sm text-gray-400 hover:text-gray-600">← Back to Website</a>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#0F2557] text-white px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black">RegisterZW Admin</h1>
          <p className="text-blue-300 text-sm">{clients.length} total clients</p>
        </div>
        <div className="flex gap-3">
          <button onClick={() => fetchClients(password)}
            className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-xl text-sm font-semibold transition-colors">
            <RefreshCw className="w-4 h-4" /> Refresh
          </button>
          <a href="/" className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-xl text-sm font-semibold transition-colors">
            <LogOut className="w-4 h-4" /> Exit
          </a>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Total Clients', value: clients.length, color: 'bg-blue-50 text-[#0F2557]' },
            { label: 'Approved', value: clients.filter(c => c.status === 'Approved' || c.status === 'Documents Ready').length, color: 'bg-emerald-50 text-emerald-700' },
            { label: 'In Progress', value: clients.filter(c => !['Approved', 'Documents Ready', 'Correction Required'].includes(c.status)).length, color: 'bg-yellow-50 text-yellow-700' },
            { label: 'Need Attention', value: clients.filter(c => c.status === 'Correction Required').length, color: 'bg-red-50 text-red-700' },
          ].map(s => (
            <div key={s.label} className={`${s.color} rounded-2xl p-4`}>
              <p className="text-3xl font-black">{s.value}</p>
              <p className="text-sm font-semibold opacity-70 mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name, company, reference, email..."
            className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#059669]" />
        </div>

        {/* Client List */}
        {loading ? (
          <div className="text-center py-20 text-gray-400">Loading clients...</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-400">No clients found.</div>
        ) : (
          <div className="space-y-3">
            {filtered.map(client => {
              const edit = statusEdits[client.id] || { status: client.status, note: client.statusNote || '' }
              const isOpen = expanded === client.id
              return (
                <div key={client.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
                  {/* Summary row */}
                  <button onClick={() => setExpanded(isOpen ? null : client.id)}
                    className="w-full flex items-center gap-4 p-4 text-left hover:bg-gray-50 transition-colors">
                    <div className="flex-1 min-w-0 grid grid-cols-1 sm:grid-cols-4 gap-1 sm:gap-4">
                      <div>
                        <p className="font-bold text-[#0F2557] truncate">{client.fullName}</p>
                        <p className="text-xs text-gray-400 truncate">{client.companyName || '—'}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 font-medium">{client.service}</p>
                        <p className="text-xs text-gray-400">#{client.referenceNo}</p>
                      </div>
                      <div>
                        <span className={`inline-block text-xs font-bold px-2 py-1 rounded-full ${
                          ['Approved', 'Documents Ready'].includes(client.status) ? 'bg-emerald-100 text-emerald-700' :
                          client.status === 'Correction Required' ? 'bg-red-100 text-red-700' :
                          'bg-blue-100 text-blue-700'}`}>
                          {client.status}
                        </span>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400">{new Date(client.createdAt).toLocaleDateString('en-ZW')}</p>
                        <p className="text-xs text-gray-400">{client.documents.length} docs</p>
                      </div>
                    </div>
                    <ChevronDown className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {/* Expanded detail */}
                  {isOpen && (
                    <div className="border-t border-gray-100 p-5 bg-gray-50 space-y-5">
                      {/* Client info */}
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
                        {[['Phone', client.phone], ['Email', client.email], ['Service', client.service], ['Reference', client.referenceNo], ['Submitted', new Date(client.createdAt).toLocaleDateString('en-ZW')]].map(([l, v]) => (
                          <div key={l}>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-wide">{l}</p>
                            <p className="text-gray-800 font-medium mt-0.5">{v}</p>
                          </div>
                        ))}
                      </div>

                      {client.notes && (
                        <div className="bg-blue-50 border border-blue-100 rounded-xl p-3">
                          <p className="text-xs font-bold text-blue-400 mb-1">Client Notes</p>
                          <p className="text-sm text-blue-800">{client.notes}</p>
                        </div>
                      )}

                      {/* Documents */}
                      {client.documents.length > 0 && (
                        <div>
                          <p className="text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                            <FileText className="w-4 h-4" /> Documents ({client.documents.length})
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {client.documents.map(doc => (
                              <a key={doc.id} href={doc.filePath} target="_blank" rel="noopener noreferrer"
                                className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50 hover:border-[#059669] transition-colors">
                                <Download className="w-3 h-3" />
                                {doc.fieldName} — {doc.fileName}
                              </a>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Status Update */}
                      <div className="bg-white rounded-xl border border-gray-200 p-4">
                        <p className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                          <MessageCircle className="w-4 h-4" /> Update Status
                        </p>
                        <div className="grid sm:grid-cols-2 gap-3 mb-3">
                          <div>
                            <label className="block text-xs font-bold text-gray-500 mb-1">Status</label>
                            <select value={edit.status}
                              onChange={e => setStatusEdits(prev => ({ ...prev, [client.id]: { ...edit, status: e.target.value } }))}
                              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#059669] bg-white">
                              {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-gray-500 mb-1">Status Note (optional)</label>
                            <input value={edit.note}
                              onChange={e => setStatusEdits(prev => ({ ...prev, [client.id]: { ...edit, note: e.target.value } }))}
                              placeholder="Add a note for the client..."
                              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#059669]" />
                          </div>
                        </div>
                        <button onClick={() => handleStatusUpdate(client.id)} disabled={updating === client.id}
                          className="bg-[#059669] hover:bg-[#047857] disabled:bg-gray-300 text-white font-bold px-5 py-2 rounded-lg text-sm transition-colors">
                          {updating === client.id ? 'Updating...' : 'Update & Notify Client'}
                        </button>
                        <p className="text-xs text-gray-400 mt-2">An email notification will be sent to the client automatically.</p>
                      </div>

                      {/* WhatsApp quick contact */}
                      <a href={`https://wa.me/${client.phone.replace(/\D/g, '')}?text=${encodeURIComponent(`Hello ${client.fullName}, this is RegisterZW regarding your registration reference #${client.referenceNo}.`)}`}
                        target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-[#25D366] text-white font-semibold px-4 py-2 rounded-lg text-sm hover:bg-[#20BD5C] transition-colors">
                        <MessageCircle className="w-4 h-4" /> WhatsApp {client.fullName}
                      </a>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
