'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Users, Layers, Handshake, ArrowRight, Award, CheckCircle2 } from 'lucide-react';
import type { AboutSectionData } from '../../types';
import { gsapScrollTo } from '../../ui/SmoothScroll';

export default function About({ data }: { data: AboutSectionData }) {
  const getBadgeIcon = (iconName: string) => {
    switch (iconName.toLowerCase()) {
      case 'users':
        return <Users className="h-5 w-5 text-[#c8651b]" />;
      case 'layers':
        return <Layers className="h-5 w-5 text-[#c8651b]" />;
      case 'handshake':
        return <Handshake className="h-5 w-5 text-[#c8651b]" />;
      default:
        return <Users className="h-5 w-5 text-[#c8651b]" />;
    }
  };

  const scrollTo = (href: string) => {
    gsapScrollTo(href, 88, 1.3);
  };

  return (
    <section
      id={data.id}
      className="relative bg-[#fafaf8] py-10 sm:py-12 lg:py-14 border-b border-gray-200/70 overflow-hidden"
    >
      {/* Subtle Background Glow Accent */}
      <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-[#c8651b]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 h-80 w-80 rounded-full bg-[#ea580c]/5 blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Heading, Narrative, Pillars & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Eyebrow Pill */}
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="h-1.5 w-1.5 rounded-full bg-[#c8651b]" />
              <span className="text-xs sm:text-sm font-bold tracking-wider text-[#c8651b] uppercase">
                {data.eyebrow}
              </span>
            </div>

            {/* Imposing Title */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111827] leading-[1.15] mb-5 tracking-tight">
              {data.title}{' '}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#c8651b] via-[#ea580c] to-[#d97706]">
                {data.title_highlight}
              </span>
            </h2>

            {/* Description */}
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-5">
              {data.description}
            </p>

            {/* Secondary Highlight Quote */}
            {data.secondary_text && (
              <div className="border-l-2 border-[#c8651b] pl-4 py-1 text-sm sm:text-base text-gray-500 italic mb-8">
                {data.secondary_text}
              </div>
            )}

            {/* 3 Interactive Feature Pillar Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full mb-8">
              {data.badges.map((badge, idx) => (
                <div
                  key={idx}
                  className="group flex flex-col p-4 rounded-2xl bg-white border border-gray-200/90 shadow-sm hover:border-[#c8651b]/40 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#c8651b]/10 mb-3 border border-[#c8651b]/20 group-hover:bg-[#c8651b] group-hover:text-white transition-colors duration-200">
                    <span className="group-hover:brightness-0 group-hover:invert transition duration-200">
                      {getBadgeIcon(badge.icon)}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-gray-900 group-hover:text-[#c8651b] transition-colors leading-snug mb-1">
                    {badge.text}
                  </h4>
                  {badge.description && (
                    <p className="text-xs text-gray-500 leading-relaxed mt-auto">
                      {badge.description}
                    </p>
                  )}
                </div>
              ))}
            </div>

            {/* Optional CTA Button */}
            {data.button_text && (
              <a
                href={data.button_href || '#services'}
                onClick={(e) => {
                  const href = data.button_href || '#services';
                  if (href.startsWith('#')) {
                    e.preventDefault();
                    scrollTo(href);
                  }
                }}
                className="group inline-flex items-center gap-2 rounded-full bg-[#c8651b] px-6 py-3 text-sm font-bold text-white shadow-md shadow-[#c8651b]/20 hover:bg-[#b45309] hover:shadow-lg transition-all active:scale-95"
              >
                <span>{data.button_text}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            )}
          </motion.div>

          {/* Right Column: Image with Signature Amber L-Brackets & Floating Badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[510px] p-3 sm:p-4">
              {/* Clean Outer Corner Accents (outside image, zero shadow overlap) */}
              <div className="pointer-events-none absolute top-0 left-0 h-14 w-14 sm:h-16 sm:w-16 border-t-[3.5px] border-l-[3.5px] border-[#c8651b] rounded-tl-2xl sm:rounded-tl-3xl" />
              <div className="pointer-events-none absolute bottom-0 right-0 h-14 w-14 sm:h-16 sm:w-16 border-b-[3.5px] border-r-[3.5px] border-[#c8651b] rounded-br-2xl sm:rounded-br-3xl" />

              {/* Main HD Image Frame */}
              <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden rounded-xl sm:rounded-2xl bg-white shadow-[0_14px_34px_rgba(15,23,42,0.12)] border border-gray-200/90 group">
                <Image
                  src={data.image}
                  alt={`${data.title} ${data.title_highlight}`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Subtle soft vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Floating Glass Badge (Top Right) */}
              {data.experience_badge && (
                <div className="absolute top-0 right-0 sm:-top-1 sm:-right-1 z-20 flex items-center gap-2.5 rounded-2xl bg-white/95 backdrop-blur-md border border-gray-200/90 px-3.5 py-2 sm:px-4 sm:py-2.5 shadow-lg">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#c8651b] to-[#ea580c] text-white shadow-sm">
                    <Award className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-base font-black text-gray-900 leading-none">
                      {data.experience_badge.years}
                    </span>
                    <p className="text-[10px] text-gray-500 font-semibold leading-tight">
                      {data.experience_badge.text}
                    </p>
                  </div>
                </div>
              )}

              {/* Floating Glass Stat Badge (Bottom Left) */}
              {data.stat_badge && (
                <div className="absolute bottom-0 left-0 sm:-bottom-1 sm:-left-1 z-20 flex items-center gap-2.5 rounded-2xl bg-[#0c1017]/95 backdrop-blur-md border border-white/10 px-3.5 py-2 sm:px-4 sm:py-2.5 shadow-xl text-white">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#c8651b]/20 text-[#f59e0b] border border-[#c8651b]/30">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-base font-black text-[#f59e0b] leading-none">
                      {data.stat_badge.value}
                    </span>
                    <p className="text-[10px] text-gray-300 font-medium leading-tight">
                      {data.stat_badge.label}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
