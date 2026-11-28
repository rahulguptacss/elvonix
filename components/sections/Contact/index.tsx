'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  Send,
  CheckCircle2,
  Clock,
  ShieldCheck,
  User,
  Layers,
  MessageSquare,
  PhoneCall,
  Lock,
  ArrowRight,
  ChevronDown,
  Check
} from 'lucide-react';
import type { ContactSectionData } from '../../types';

export default function Contact({ data }: { data: ContactSectionData }) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    subject: data.form.subject_options[0] || 'General Inquiry',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormData({
          firstName: '',
          lastName: '',
          phone: '',
          subject: data.form.subject_options[0] || 'General Inquiry',
          message: ''
        });
      }, 4000);
    }, 600);
  };

  const getChannelIcon = (iconName: string) => {
    switch (iconName.toLowerCase()) {
      case 'phone':
        return <PhoneCall className="h-5 w-5" />;
      case 'mail':
        return <Mail className="h-5 w-5" />;
      case 'map-pin':
      default:
        return <MapPin className="h-5 w-5" />;
    }
  };

  return (
    <section
      id={data.id}
      className="relative bg-[#fafaf8] py-10 sm:py-12 lg:py-14 border-b border-gray-200/80 overflow-hidden"
    >
      {/* Background Cyber Dot Texture & Ambient Amber Glows */}
      <div
        className="absolute inset-0 bg-[radial-gradient(#c8651b_1px,transparent_1px)] [background-size:28px_28px] opacity-[0.035] pointer-events-none"
        aria-hidden="true"
      />
      <div className="absolute top-1/4 -right-20 h-96 w-96 rounded-full bg-[#c8651b]/6 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 h-80 w-80 rounded-full bg-[#ea580c]/5 blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-3xl mx-auto mb-10 sm:mb-12"
        >
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#c8651b]/10 border border-[#c8651b]/20 mb-3.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#c8651b] animate-pulse" />
            <span className="text-xs font-bold tracking-wider text-[#c8651b] uppercase">
              {data.eyebrow}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#c8651b] animate-pulse" />
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-950 leading-[1.15] mb-4 tracking-tight">
            {data.title}{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c8651b] via-[#ea580c] to-[#d97706]">
              {data.title_highlight}
            </span>
          </h2>

          <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
            {data.subtitle}
          </p>
        </motion.div>

        {/* 3 Quick-Touch Channel Pillar Cards */}
        {data.channels && data.channels.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12 sm:mb-14"
          >
            {data.channels.map((channel, cIdx) => {
              const isPhone = channel.icon.toLowerCase().includes('phone');
              const isMail = channel.icon.toLowerCase().includes('mail');

              return (
                <div
                  key={cIdx}
                  className="group relative flex items-start gap-4 rounded-2xl bg-white border border-gray-200/90 p-5 shadow-sm hover:border-[#c8651b]/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  {/* High-Tech Squircle Icon Container */}
                  <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0c1017] to-[#1e293b] border border-[#c8651b]/30 text-amber-500 group-hover:bg-[#c8651b] group-hover:text-white group-hover:border-[#c8651b] group-hover:shadow-[0_0_15px_rgba(200,101,27,0.4)] transition-all duration-300">
                    {getChannelIcon(channel.icon)}
                    {isPhone && (
                      <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                      </span>
                    )}
                  </div>

                  {/* Channel Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                        {channel.title}
                      </p>
                      {channel.tag && (
                        <span className="text-[10px] font-bold text-[#c8651b] bg-[#c8651b]/10 px-2 py-0.5 rounded-md border border-[#c8651b]/20 whitespace-nowrap">
                          {channel.tag}
                        </span>
                      )}
                    </div>

                    {channel.href ? (
                      <a
                        href={channel.href}
                        className="text-sm sm:text-base font-extrabold text-gray-900 group-hover:text-[#c8651b] transition-colors truncate block"
                      >
                        {channel.value}
                      </a>
                    ) : (
                      <p className="text-sm sm:text-base font-extrabold text-gray-900 truncate">
                        {channel.value}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </motion.div>
        )}

        {/* 2-Column Command Hub: Form & Global Operations Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Consultation Form Card with Signature Top-Left Amber Bracket */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 relative flex flex-col"
          >
            {/* Pure Orange Corner Border Line (Zero Background, Zero Inner Fill) */}
            <svg
              className="absolute -top-3.5 -left-3.5 h-16 w-16 pointer-events-none z-20 overflow-visible"
              viewBox="0 0 64 64"
              fill="none"
              style={{ filter: 'drop-shadow(0 0 6px rgba(200, 101, 27, 0.45))' }}
            >
              <path
                d="M 64 2 L 18 2 A 16 16 0 0 0 2 18 L 2 64"
                stroke="#c8651b"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />
            </svg>

            <div className="flex-1 rounded-3xl bg-white border border-gray-200/90 p-7 sm:p-9 shadow-lg flex flex-col justify-between">
              <div>
                {/* Form Header */}
                <div className="flex items-center justify-between gap-2 mb-7">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-gray-950">
                      {data.form.title}
                    </h3>
                    {data.form.subtitle && (
                      <p className="text-xs text-gray-500 mt-1">
                        {data.form.subtitle}
                      </p>
                    )}
                  </div>
                  {data.form.ssl_badge && (
                    <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-bold text-[#c8651b] bg-[#c8651b]/10 px-3 py-1.5 rounded-full border border-[#c8651b]/20 shrink-0">
                      <Lock className="h-3.5 w-3.5" />
                      <span>{data.form.ssl_badge}</span>
                    </div>
                  )}
                </div>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-16 text-center"
                  >
                    <div className="h-16 w-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 flex items-center justify-center mb-4">
                      <CheckCircle2 className="h-10 w-10 animate-bounce" />
                    </div>
                    <h4 className="text-xl font-bold text-gray-950 mb-2">
                      {data.form.success_title || 'Message Received!'}
                    </h4>
                    <p className="text-sm text-gray-600 max-w-sm">
                      {data.form.success_message}
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* First & Last Name */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                        <input
                          type="text"
                          required
                          placeholder={data.form.first_name_placeholder}
                          value={formData.firstName}
                          onChange={(e) =>
                            setFormData({ ...formData, firstName: e.target.value })
                          }
                          className="w-full rounded-xl border border-gray-200 bg-[#fafaf8] pl-10 pr-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:bg-white focus:border-[#c8651b] focus:ring-2 focus:ring-[#c8651b]/20 focus:outline-none transition-all shadow-xs"
                        />
                      </div>
                      <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                        <input
                          type="text"
                          required
                          placeholder={data.form.last_name_placeholder}
                          value={formData.lastName}
                          onChange={(e) =>
                            setFormData({ ...formData, lastName: e.target.value })
                          }
                          className="w-full rounded-xl border border-gray-200 bg-[#fafaf8] pl-10 pr-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:bg-white focus:border-[#c8651b] focus:ring-2 focus:ring-[#c8651b]/20 focus:outline-none transition-all shadow-xs"
                        />
                      </div>
                    </div>

                    {/* Phone & Subject Dropdown */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                        <input
                          type="tel"
                          required
                          placeholder={data.form.phone_placeholder}
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          className="w-full rounded-xl border border-gray-200 bg-[#fafaf8] pl-10 pr-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:bg-white focus:border-[#c8651b] focus:ring-2 focus:ring-[#c8651b]/20 focus:outline-none transition-all shadow-xs"
                        />
                      </div>
                      {/* Custom Modern Dropdown */}
                      <div ref={dropdownRef} className="relative">
                        <button
                          type="button"
                          onClick={() => setDropdownOpen(!dropdownOpen)}
                          className={`w-full flex items-center justify-between rounded-xl border pl-10 pr-3.5 py-3 text-sm transition-all shadow-xs cursor-pointer text-left ${
                            dropdownOpen
                              ? 'border-[#c8651b] bg-white ring-2 ring-[#c8651b]/20 text-gray-900'
                              : 'border-gray-200 bg-[#fafaf8] text-gray-800 hover:border-gray-300 hover:bg-white'
                          }`}
                        >
                          <Layers
                            className={`absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 pointer-events-none transition-colors ${
                              dropdownOpen ? 'text-[#c8651b]' : 'text-gray-400'
                            }`}
                          />
                          <span className="truncate pr-2 font-medium">
                            {formData.subject}
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 text-gray-400 shrink-0 transition-transform duration-200 ${
                              dropdownOpen ? 'rotate-180 text-[#c8651b]' : ''
                            }`}
                          />
                        </button>

                        <AnimatePresence>
                          {dropdownOpen && (
                            <motion.div
                              initial={{ opacity: 0, y: -6, scale: 0.98 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: -6, scale: 0.98 }}
                              transition={{ duration: 0.15, ease: 'easeOut' }}
                              className="absolute left-0 right-0 top-full mt-1.5 z-50 rounded-2xl bg-white border border-gray-200 shadow-2xl p-1.5 space-y-0.5 max-h-60 overflow-y-auto"
                            >
                              {data.form.subject_options.map((opt) => {
                                const isSelected = formData.subject === opt;
                                return (
                                  <button
                                    key={opt}
                                    type="button"
                                    onClick={() => {
                                      setFormData((prev) => ({ ...prev, subject: opt }));
                                      setDropdownOpen(false);
                                    }}
                                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors text-left ${
                                      isSelected
                                        ? 'bg-[#c8651b]/10 text-[#c8651b]'
                                        : 'text-gray-700 hover:bg-[#fafaf8] hover:text-[#c8651b]'
                                    }`}
                                  >
                                    <span className="truncate pr-2">{opt}</span>
                                    {isSelected && (
                                      <Check className="h-4 w-4 text-[#c8651b] shrink-0" />
                                    )}
                                  </button>
                                );
                              })}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* Message Area */}
                    <div className="relative">
                      <MessageSquare className="absolute left-3.5 top-3.5 h-4 w-4 text-gray-400 pointer-events-none" />
                      <textarea
                        rows={4}
                        required
                        placeholder={data.form.message_placeholder}
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        className="w-full rounded-xl border border-gray-200 bg-[#fafaf8] pl-10 pr-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:bg-white focus:border-[#c8651b] focus:ring-2 focus:ring-[#c8651b]/20 focus:outline-none transition-all resize-none shadow-xs"
                      />
                    </div>

                    {/* Submit Action */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={loading}
                        className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#c8651b] via-[#ea580c] to-[#c8651b] bg-[length:200%_auto] px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#c8651b]/30 hover:shadow-xl hover:shadow-[#c8651b]/50 hover:bg-[right_center] transition-all duration-300 disabled:opacity-70 active:scale-95 cursor-pointer"
                      >
                        <span>{loading ? 'Transmitting...' : data.form.submit_button}</span>
                        <Send className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </form>
                )}
              </div>

              {/* Bottom SLA Assurance Strip */}
              <div className="mt-8 pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3 text-xs text-gray-500">
                {data.form.sla_badge && (
                  <span className="flex items-center gap-1.5 text-emerald-600 font-semibold">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" /> {data.form.sla_badge}
                  </span>
                )}
                {data.form.nda_badge && (
                  <span className="flex items-center gap-1.5 text-gray-600 font-medium">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#c8651b]" /> {data.form.nda_badge}
                  </span>
                )}
                {data.form.spam_badge && (
                  <span className="text-gray-400 font-medium">{data.form.spam_badge}</span>
                )}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Normal Interactive Google Map & Contact Info Card with Signature Bottom-Right Amber Bracket */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="lg:col-span-6 relative flex flex-col min-h-[460px] sm:min-h-[500px] lg:min-h-full"
          >
            {/* Pure Orange Corner Border Line (Zero Background, Zero Inner Fill) */}
            <svg
              className="absolute -bottom-3.5 -right-3.5 h-16 w-16 pointer-events-none z-20 overflow-visible"
              viewBox="0 0 64 64"
              fill="none"
              style={{ filter: 'drop-shadow(0 0 6px rgba(200, 101, 27, 0.45))' }}
            >
              <path
                d="M 0 62 L 46 62 A 16 16 0 0 0 62 46 L 62 0"
                stroke="#c8651b"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />
            </svg>

            <div className="relative flex-1 rounded-3xl overflow-hidden border border-gray-200/90 shadow-lg flex flex-col justify-end p-4 sm:p-6 bg-gray-100">
              {/* Normal Google Map Embed */}
              <iframe
                title="Google Map Location"
                src={
                  data.info.map_embed_url ||
                  `https://maps.google.com/maps?q=${encodeURIComponent(
                    data.info.address
                  )}&t=&z=14&ie=UTF8&iwloc=&output=embed`
                }
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />

              {/* Bottom Dark Obsidian Floating Contact Info Card */}
              <div className="relative z-10 rounded-2xl bg-[#0c1017]/95 backdrop-blur-xl p-5 sm:p-6 text-white border border-white/15 shadow-2xl">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-base font-extrabold text-white flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#f59e0b] animate-pulse" />
                    {data.info.card_title}
                  </h4>
                  {data.info.security_badge && (
                    <span className="text-[10px] text-amber-400/90 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-md font-medium">
                      {data.info.security_badge}
                    </span>
                  )}
                </div>

                <div className="space-y-3.5 text-xs sm:text-sm text-gray-300">
                  {/* Address */}
                  <div className="flex items-start gap-3">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#c8651b]/20 text-amber-400 border border-[#c8651b]/30 mt-0.5">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <span className="leading-snug text-gray-200">{data.info.address}</span>
                  </div>

                  {/* Phone & Email Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#c8651b]/20 text-amber-400 border border-[#c8651b]/30">
                        <Phone className="h-4 w-4" />
                      </div>
                      <a
                        href={data.info.phone_href}
                        className="hover:text-amber-400 transition-colors font-medium text-white truncate"
                      >
                        {data.info.phone}
                      </a>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#c8651b]/20 text-amber-400 border border-[#c8651b]/30">
                        <Mail className="h-4 w-4" />
                      </div>
                      <a
                        href={data.info.email_href}
                        className="hover:text-amber-400 transition-colors font-medium text-white truncate"
                      >
                        {data.info.email}
                      </a>
                    </div>
                  </div>

                  {/* Working Hours & Directions Link */}
                  {data.info.hours && (
                    <div className="flex items-center justify-between pt-3 border-t border-white/10 text-xs text-gray-400">
                      <span className="flex items-center gap-2">
                        <Clock className="h-3.5 w-3.5 text-amber-400" />
                        <span>{data.info.hours}</span>
                      </span>
                      <a
                        href={`https://maps.google.com/?q=${encodeURIComponent(data.info.address)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-400 hover:text-amber-300 transition-colors"
                      >
                        {data.info.directions_label || 'Directions'} <ArrowRight className="h-3 w-3" />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
