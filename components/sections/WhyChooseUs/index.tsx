'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  Trophy,
  Handshake,
  TrendingUp,
  Lightbulb,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Award
} from 'lucide-react';
import type { WhyChooseUsSectionData } from '../../types';

export default function WhyChooseUs({ data }: { data: WhyChooseUsSectionData }) {
  const getFeatureIcon = (iconName?: string) => {
    switch (iconName?.toLowerCase()) {
      case 'trophy':
      case 'award':
        return <Trophy className="h-5 w-5" />;
      case 'handshake':
      case 'users':
        return <Handshake className="h-5 w-5" />;
      case 'trending-up':
      case 'chart':
        return <TrendingUp className="h-5 w-5" />;
      case 'lightbulb':
      case 'bulb':
        return <Lightbulb className="h-5 w-5" />;
      default:
        return <Award className="h-5 w-5" />;
    }
  };

  // Trust gauge calculation
  const gaugePercent = data.trust_gauge?.percentage ?? 98;
  const radius = 22;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (gaugePercent / 100) * circumference;

  return (
    <section
      id={data.id}
      className="relative bg-[#f8fafc] py-10 sm:py-12 lg:py-14 border-b border-gray-200/80 overflow-hidden"
    >
      {/* Background Cyber Dot Texture & Ambient Amber Glows */}
      <div
        className="absolute inset-0 bg-[radial-gradient(#c8651b_1px,transparent_1px)] [background-size:28px_28px] opacity-[0.035] pointer-events-none"
        aria-hidden="true"
      />
      <div className="absolute top-1/4 -left-20 h-96 w-96 rounded-full bg-[#c8651b]/6 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 h-80 w-80 rounded-full bg-[#ea580c]/5 blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Image with Signature Amber L-Brackets & Floating High-Tech Cockpit Widgets */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-[520px] p-3 sm:p-4">
              {/* Clean Outer Corner Accents (outside image, zero shadow overlap) */}
              <div className="pointer-events-none absolute top-0 left-0 h-14 w-14 sm:h-16 sm:w-16 border-t-[3.5px] border-l-[3.5px] border-[#c8651b] rounded-tl-2xl sm:rounded-tl-3xl" />
              <div className="pointer-events-none absolute bottom-0 right-0 h-14 w-14 sm:h-16 sm:w-16 border-b-[3.5px] border-r-[3.5px] border-[#c8651b] rounded-br-2xl sm:rounded-br-3xl" />

              {/* Main HD Image Frame */}
              <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden rounded-xl sm:rounded-2xl bg-gray-950 shadow-[0_14px_34px_rgba(15,23,42,0.16)] border border-gray-200/90 group">
                <Image
                  src={data.image}
                  alt={`${data.title} ${data.title_highlight}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 42vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Subtle Cinematic Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent pointer-events-none" />
              </div>

              {/* Floating Top-Right Glass Badge with Live Beacon */}
              {data.floating_badge && (
                <div className="absolute top-0 right-0 sm:-top-1 sm:-right-1 z-20 flex items-center gap-2.5 rounded-2xl bg-white/95 backdrop-blur-md border border-gray-200/90 px-3 py-2 sm:px-3.5 sm:py-2.5 shadow-lg">
                  <div className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-[#c8651b]/10 text-[#c8651b] border border-[#c8651b]/20">
                    <ShieldCheck className="h-4 w-4" />
                    <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                    </span>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-900 leading-tight">
                      {data.floating_badge.title}
                    </p>
                    <p className="text-[10px] text-gray-500 font-medium">
                      {data.floating_badge.subtitle}
                    </p>
                  </div>
                </div>
              )}

              {/* Floating Bottom-Left Glass Card with Circular SVG Trust Gauge */}
              {data.trust_gauge && (
                <div className="absolute bottom-0 left-0 sm:-bottom-1 sm:-left-2 z-20 flex items-center gap-3 rounded-2xl bg-[#0c1017]/95 backdrop-blur-md border border-white/15 p-3 sm:p-3.5 shadow-xl text-white">
                  {/* SVG Radial Gauge */}
                  <div className="relative flex items-center justify-center">
                    <svg className="h-13 w-13 -rotate-90 transform" viewBox="0 0 54 54">
                      {/* Background Track */}
                      <circle
                        cx="27"
                        cy="27"
                        r={radius}
                        className="text-white/15"
                        strokeWidth="4"
                        stroke="currentColor"
                        fill="transparent"
                      />
                      {/* Active Glowing Amber Progress */}
                      <circle
                        cx="27"
                        cy="27"
                        r={radius}
                        stroke="#f59e0b"
                        strokeWidth="4"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        strokeLinecap="round"
                        fill="transparent"
                        className="transition-all duration-1000 ease-out drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]"
                      />
                    </svg>
                    <span className="absolute text-[11px] font-black text-white">
                      {data.trust_gauge.value}
                    </span>
                  </div>

                  <div>
                    <p className="text-xs font-bold text-white leading-tight">
                      {data.trust_gauge.label}
                    </p>
                    <p className="text-[10px] text-amber-400 font-medium mt-0.5 flex items-center gap-1">
                      <Zap className="h-3 w-3 inline text-amber-400" />
                      Enterprise SLA Guaranteed
                    </p>
                  </div>
                </div>
              )}

              {/* Floating Bottom-Right Stat Pill (if stat present) */}
              {data.floating_stat && (
                <div className="hidden sm:flex absolute -bottom-3 right-4 z-20 items-center gap-2 rounded-xl bg-white/95 backdrop-blur-md border border-gray-200/90 px-3 py-1.5 shadow-lg">
                  <span className="text-xs font-black text-[#c8651b]">
                    {data.floating_stat.value}
                  </span>
                  <span className="text-[10px] text-gray-500 font-medium">
                    {data.floating_stat.label}
                  </span>
                </div>
              )}
            </div>
          </motion.div>

          {/* Right Column: Heading, Description & Elevated Horizontal Feature Cards */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Eyebrow Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#c8651b]/10 border border-[#c8651b]/20 mb-3.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#c8651b] animate-pulse" />
              <span className="text-xs font-bold tracking-wider text-[#c8651b] uppercase">
                {data.eyebrow}
              </span>
            </div>

            {/* Imposing Title */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-950 leading-[1.15] mb-4 tracking-tight">
              {data.title}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c8651b] via-[#ea580c] to-[#d97706]">
                {data.title_highlight}
              </span>
            </h2>

            {/* Description */}
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-7 max-w-2xl">
              {data.description}
            </p>

            {/* 2x2 Elevated Horizontal Feature Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-4.5 w-full">
              {data.items.map((item, idx) => (
                <div
                  key={item.id || idx}
                  className="group relative flex items-start gap-3.5 p-4 sm:p-4.5 rounded-2xl bg-white border border-gray-200/80 hover:border-[#c8651b]/45 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
                >
                  {/* Left Icon Box with High-Tech Styling */}
                  <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0c1017] to-[#1e293b] border border-[#c8651b]/30 text-amber-500 group-hover:bg-[#c8651b] group-hover:text-white group-hover:border-[#c8651b] group-hover:shadow-[0_0_12px_rgba(200,101,27,0.4)] transition-all duration-300">
                    {getFeatureIcon(item.icon)}
                  </div>

                  {/* Content Area */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <h4 className="text-sm sm:text-base font-extrabold text-gray-900 group-hover:text-[#c8651b] transition-colors leading-snug truncate">
                        {item.title}
                      </h4>
                      {item.stat && (
                        <span className="text-[10px] font-bold text-[#c8651b] bg-[#c8651b]/10 border border-[#c8651b]/20 px-2 py-0.5 rounded-md whitespace-nowrap">
                          {item.stat}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-600 leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  {/* Subtle Interactive Bottom Glow Bar on Hover */}
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#c8651b] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Enterprise Guarantees Ribbon */}
        {data.guarantees && data.guarantees.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.25 }}
            className="mt-12 sm:mt-14 rounded-2xl bg-gradient-to-r from-[#0c1017] via-[#111827] to-[#0c1017] p-4 sm:p-5 border border-white/10 shadow-2xl text-white"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 items-center">
              {data.guarantees.map((guarantee, gIdx) => (
                <div
                  key={gIdx}
                  className="flex items-center gap-3 px-2 py-1"
                >
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-gray-200 tracking-wide">
                    {guarantee}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
