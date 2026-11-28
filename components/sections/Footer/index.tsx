'use client';

import Image from 'next/image';
import {
  MapPin,
  Phone,
  Mail,
  ChevronRight,
  Clock,
  ShieldCheck
} from 'lucide-react';
import type { FooterData } from '../../types';
import { gsapScrollTo } from '../../ui/SmoothScroll';

export default function Footer({ data }: { data: FooterData }) {

  const renderSocialIcon = (icon?: string) => {
    switch (icon?.toLowerCase()) {
      case 'linkedin':
        return (
          <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
          </svg>
        );
      case 'twitter':
        return (
          <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        );
      case 'facebook':
        return (
          <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
          </svg>
        );
      case 'instagram':
        return (
          <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
          </svg>
        );
      default:
        return null;
    }
  };

  const scrollTo = (href: string) => {
    gsapScrollTo(href, 88, 1.3);
  };

  return (
    <footer className="relative bg-[#070a10] text-gray-300 pt-10 sm:pt-12 lg:pt-14 pb-6 sm:pb-8 border-t border-white/10 overflow-hidden">
      {/* Background Cyber Dot Texture & Ambient Amber Glows */}
      <div
        className="absolute inset-0 bg-[radial-gradient(#c8651b_1px,transparent_1px)] [background-size:28px_28px] opacity-[0.035] pointer-events-none"
        aria-hidden="true"
      />
      <div className="absolute top-0 right-1/4 h-96 w-96 rounded-full bg-[#c8651b]/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 h-80 w-80 rounded-full bg-[#ea580c]/5 blur-[120px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10">
        {/* Main 3 Columns Grid */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 pb-8 sm:pb-10 border-b border-white/10">
          {/* Column 1: Brand Info & Compliance Badges (5 cols on lg) */}
          <div className="lg:col-span-5 flex flex-col">
            {/* Logo - Strictly NO hover effect/transform as requested */}
            <div className="relative h-14 sm:h-16 w-52 sm:w-60 -ml-1">
              <Image
                src={data.logo || '/logo/logo-w.png'}
                alt={data.logo_text}
                fill
                priority
                className="object-contain object-left pointer-events-none"
              />
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-gray-400 mt-1 sm:mt-1.5 max-w-sm">
              {data.description}
            </p>

            {/* Enterprise Trust Badges */}
            {data.badges && data.badges.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 mt-4">
                {data.badges.map((badge, bIdx) => (
                  <span
                    key={bIdx}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-white/5 border border-white/10 px-2.5 py-1 text-[11px] font-semibold text-gray-300 shadow-xs"
                  >
                    <ShieldCheck className="h-3 w-3 text-[#f59e0b]" />
                    <span>{badge.label}</span>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Column 2: Quick Links (Header Navigation Menu - 2 Columns Grid) */}
          <div className="lg:col-span-4 flex flex-col gap-4 lg:border-l lg:border-white/10 lg:pl-8">
            <h4 className="text-sm font-extrabold text-white tracking-wider uppercase flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#c8651b]" />
              {data.quick_links_title}
            </h4>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
              {data.links.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      if (link.href.startsWith('#')) {
                        e.preventDefault();
                        scrollTo(link.href);
                      }
                    }}
                    className="group inline-flex items-center gap-1.5 text-xs sm:text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    <ChevronRight className="h-3.5 w-3.5 text-[#c8651b] transition-transform group-hover:translate-x-1 shrink-0" />
                    <span className="group-hover:text-amber-400 transition-colors whitespace-nowrap">
                      {link.name}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info (3 cols on lg) */}
          <div className="lg:col-span-3 flex flex-col gap-4 lg:border-l lg:border-white/10 lg:pl-8">
            <h4 className="text-sm font-extrabold text-white tracking-wider uppercase flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#c8651b]" />
              {data.contact_title}
            </h4>
            <div className="space-y-3.5 text-xs sm:text-sm text-gray-400">
              {/* Address */}
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#c8651b]/15 text-[#f59e0b] border border-[#c8651b]/25">
                  <MapPin className="h-3.5 w-3.5" />
                </div>
                <span className="leading-snug text-gray-300">{data.address}</span>
              </div>

              {/* Phone Hotline with Live Beacon */}
              <div className="flex items-center gap-3">
                <div className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#c8651b]/15 text-[#f59e0b] border border-[#c8651b]/25">
                  <Phone className="h-3.5 w-3.5" />
                  <span className="absolute -top-0.5 -right-0.5 flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                </div>
                <a
                  href={data.phone_href}
                  className="hover:text-amber-400 transition-colors text-gray-200 font-medium"
                >
                  {data.phone}
                </a>
              </div>

              {/* Official Email */}
              <div className="flex items-center gap-3">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#c8651b]/15 text-[#f59e0b] border border-[#c8651b]/25">
                  <Mail className="h-3.5 w-3.5" />
                </div>
                <a
                  href={data.email_href}
                  className="hover:text-amber-400 transition-colors text-gray-200 font-medium"
                >
                  {data.email}
                </a>
              </div>

              {/* Working Hours */}
              {data.hours && (
                <div className="flex items-center gap-3 pt-1 text-xs text-gray-400">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/5 text-gray-400 border border-white/10">
                    <Clock className="h-3.5 w-3.5" />
                  </div>
                  <span>{data.hours}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright, System Status & Socials */}
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-4 pt-6 sm:pt-8">
          <p className="text-xs text-gray-500 text-center md:text-left">
            {data.copyright}
          </p>

          {/* Status Indicator */}
          {data.status_badge && (
            <div className="hidden lg:flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-[11px] text-gray-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>{data.status_badge}</span>
            </div>
          )}

          {/* Social Icons - Above copyright on mobile, right-aligned on desktop */}
          <div className="flex items-center justify-center gap-3 sm:mr-16 md:mr-20 lg:mr-24">
            {data.socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                aria-label={social.name}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white/[0.08] hover:bg-gradient-to-tr hover:from-[#c8651b] hover:to-[#ea580c] text-gray-200 hover:text-white border border-white/15 hover:border-transparent transition-all duration-300 shadow-sm hover:shadow-[0_0_16px_rgba(200,101,27,0.55)] hover:-translate-y-1 active:scale-95"
              >
                {renderSocialIcon(social.icon)}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
