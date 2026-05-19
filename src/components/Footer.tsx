'use client'

import { Building2, Phone, Mail, MapPin, MessageCircle, ExternalLink } from 'lucide-react'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#0A1A40] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-[#059669] rounded-lg flex items-center justify-center">
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-black text-lg leading-none">RegisterZW</div>
                <div className="text-xs text-emerald-400 leading-none">Zimbabwe Registration Services</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Professional company registration services for individuals, startups, and businesses in Zimbabwe.
              Registered with full guidance from name search to official company documents.
            </p>
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/[^0-9]/g, '') || '263771234567'}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 bg-[#25D366] hover:bg-[#20BD5C] text-white text-sm font-semibold px-4 py-2.5 rounded-full transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-2.5">
              {[
                { label: 'How Registration Works', href: '#how-it-works' },
                { label: 'Document Guide (CR5, CR6)', href: '#documents' },
                { label: 'Our Services', href: '#services' },
                { label: 'Upload Documents', href: '#upload' },
                { label: 'Check Status', href: '#status' },
                { label: 'Get Quotation', href: '#quotation' },
                { label: 'Requirements', href: '#requirements' },
                { label: 'FAQ', href: '#faq' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Our Services</h3>
            <ul className="space-y-2.5">
              {[
                'New Pvt Ltd Registration',
                'New PBC Registration',
                'Name Search',
                'Document Review',
                'Director/Secretary Changes',
                'Address Changes',
                'Company Name Change',
                'ZIMRA/Tax Support',
              ].map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-gray-400 hover:text-white text-sm transition-colors"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Contact Us</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:+263771234567"
                  className="flex items-start gap-3 text-gray-400 hover:text-white transition-colors group"
                >
                  <Phone className="w-4 h-4 mt-0.5 text-[#059669] flex-shrink-0" />
                  <span className="text-sm">+263 77 123 4567</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@registerzw.co.zw"
                  className="flex items-start gap-3 text-gray-400 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 mt-0.5 text-[#059669] flex-shrink-0" />
                  <span className="text-sm">info@registerzw.co.zw</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin className="w-4 h-4 mt-0.5 text-[#059669] flex-shrink-0" />
                <span className="text-sm">123 Samora Machel Avenue, Harare, Zimbabwe</span>
              </li>
            </ul>

            {/* Admin Link */}
            <div className="mt-6 pt-6 border-t border-white/10">
              <a
                href="/admin"
                className="inline-flex items-center gap-1.5 text-gray-500 hover:text-gray-300 text-xs transition-colors"
              >
                <ExternalLink className="w-3 h-3" />
                Admin Dashboard
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {year} RegisterZW. All rights reserved. Zimbabwe Company Registration Services.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-gray-500 text-xs">Serving all provinces of Zimbabwe</span>
            <span className="text-gray-700">|</span>
            <span className="text-gray-500 text-xs">Harare • Bulawayo • Mutare</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
