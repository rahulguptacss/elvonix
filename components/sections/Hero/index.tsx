'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, ShieldCheck, Award, Sparkles } from 'lucide-react';
import type { HeroSectionData } from '../../types';
import { gsapScrollTo } from '../../ui/SmoothScroll';

function parseStatValue(raw: string) {
  const match = raw.match(/^([^\d]*)([\d,.]+)(.*)$/);
  if (!match) return { prefix: '', target: 0, suffix: raw, decimals: 0 };
  const prefix = match[1];
  const numStr = match[2].replace(/,/g, '');
  const suffix = match[3];
  const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0;
  const target = parseFloat(numStr) || 0;
  return { prefix, target, suffix, decimals };
}

function StatCounter({ value }: { value: string }) {
  const { prefix, target, suffix, decimals } = parseStatValue(value);
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-20px' });

  useEffect(() => {
    if (!isInView || target === 0) return;

    let startTime: number | null = null;
    let rafId: number;
    const duration = 2000;

    const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

    const step = (now: number) => {
      if (!startTime) startTime = now;
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = easeOutExpo(progress);
      setCount(eased * target);

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target]);

  const formatted = decimals > 0 ? count.toFixed(decimals) : Math.round(count).toString();

  return (
    <span ref={ref} className="inline-block tabular-nums">
      {prefix}{formatted}{suffix}
    </span>
  );
}

export default function Hero({ data }: { data: HeroSectionData }) {
  const scrollTo = (href: string) => {
    gsapScrollTo(href, 88, 1.3);
  };

  return (
    <section
      id={data.id}
      className="relative min-h-screen lg:h-screen lg:min-h-[660px] lg:max-h-[1000px] bg-[#070a10] text-white pt-20 sm:pt-24 lg:pt-0 pb-12 sm:pb-16 lg:pb-0 flex items-center overflow-x-clip overflow-y-visible lg:overflow-hidden"
    >
      {/* Background Cyber Dot Grid Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#c8651b_1px,transparent_1px)] [background-size:28px_28px] opacity-10 pointer-events-none" />

      {/* Atmospheric Ambient Glows */}
      <div className="absolute top-1/4 -left-28 h-[420px] w-[420px] rounded-full bg-[#c8651b]/15 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 h-[380px] w-[380px] rounded-full bg-[#ea580c]/10 blur-[130px] pointer-events-none" />
      <div className="absolute top-10 right-1/3 h-64 w-64 rounded-full bg-[#2563eb]/5 blur-[120px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full z-10 lg:pt-16">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Hero Copy, CTA & Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Glowing Eyebrow Pill */}
            <div className="inline-flex items-center gap-2 sm:gap-2.5 rounded-full px-3 py-1 sm:px-3.5 sm:py-1.5 bg-[#c8651b]/10 border border-[#c8651b]/30 backdrop-blur-md mb-3 sm:mb-4 lg:mb-5 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ea580c] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#f59e0b]" />
              </span>
              <span className="text-[11px] sm:text-xs font-bold tracking-widest text-[#f59e0b] uppercase">
                {data.eyebrow}
              </span>
            </div>

            {/* Main Imposing Headline */}
            <h1 className="text-[28px] sm:text-4xl md:text-5xl lg:text-[46px] xl:text-[54px] font-black leading-[1.12] tracking-tight text-white mb-2.5 sm:mb-4 lg:mb-5">
              {data.title_start}{' '}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#ea580c] via-[#f59e0b] to-[#d97706] drop-shadow-[0_4px_24px_rgba(200,101,27,0.35)]">
                {data.title_highlight}
              </span>
            </h1>

            {/* Subtitle Description */}
            <p className="text-xs sm:text-base lg:text-lg leading-relaxed text-gray-300/95 max-w-xl mb-4 sm:mb-6 lg:mb-7">
              {data.description}
            </p>

            {/* Dual CTA Button Dock */}
            <div className="flex flex-row items-center gap-2.5 sm:gap-3.5 mb-5 sm:mb-7 lg:mb-8 w-full sm:w-auto">
              <a
                href={data.primary_button_href}
                onClick={(e) => {
                  if (data.primary_button_href.startsWith('#')) {
                    e.preventDefault();
                    scrollTo(data.primary_button_href);
                  }
                }}
                className="group relative inline-flex items-center justify-center gap-1.5 sm:gap-2.5 rounded-full bg-gradient-to-r from-[#c8651b] via-[#ea580c] to-[#c8651b] bg-[length:200%_auto] px-4.5 py-2.5 sm:px-7 sm:py-3.5 text-xs sm:text-base font-bold text-white shadow-lg shadow-[#c8651b]/35 hover:shadow-xl hover:shadow-[#c8651b]/55 hover:bg-[right_center] transition-all duration-300 active:scale-95 whitespace-nowrap"
              >
                <span>{data.primary_button_text}</span>
                <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              {data.secondary_button_text && (
                <a
                  href={data.secondary_button_href || '#services'}
                  onClick={(e) => {
                    const href = data.secondary_button_href || '#services';
                    if (href.startsWith('#')) {
                      e.preventDefault();
                      scrollTo(href);
                    }
                  }}
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-white/5 border border-white/15 px-4 py-2.5 sm:px-6 sm:py-3.5 text-xs sm:text-base font-semibold text-gray-200 hover:text-white hover:bg-white/10 hover:border-[#c8651b]/50 transition-all duration-200 whitespace-nowrap"
                >
                  <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#f59e0b]" />
                  <span>{data.secondary_button_text}</span>
                </a>
              )}
            </div>

            {/* Dynamic Social Proof Metrics Strip */}
            {data.stats && data.stats.length > 0 && (
              <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-3.5 sm:pt-5 border-t border-white/10 w-full max-w-lg">
                {data.stats.map((stat, idx) => (
                  <div key={idx} className="flex flex-col">
                    <span className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#f59e0b] tracking-tight">
                      <StatCounter value={stat.value} />
                    </span>
                    <span className="text-[10px] sm:text-xs lg:text-sm text-gray-400 font-medium leading-snug mt-0.5 sm:mt-1">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Right Column: High-Impact Visual Showcase with L-Brackets & Floating Badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 flex justify-center lg:justify-end mt-4 sm:mt-6 lg:mt-0 px-2 sm:px-0"
          >
            <div className="relative w-full max-w-[320px] sm:max-w-[420px] xl:max-w-[490px]">
              {/* Signature Amber L-Brackets */}
              <div className="absolute -top-2.5 -left-2.5 sm:-top-3.5 sm:-left-3.5 h-12 w-12 sm:h-16 sm:w-16 border-t-[3px] sm:border-t-[4px] border-l-[3px] sm:border-l-[4px] border-[#c8651b] rounded-tl-xl sm:rounded-tl-2xl pointer-events-none z-20 shadow-[-2px_-2px_12px_rgba(200,101,27,0.3)]" />
              <div className="absolute -bottom-2.5 -right-2.5 sm:-bottom-3.5 sm:-right-3.5 h-12 w-12 sm:h-16 sm:w-16 border-b-[3px] sm:border-b-[4px] border-r-[3px] sm:border-r-[4px] border-[#c8651b] rounded-br-xl sm:rounded-br-2xl pointer-events-none z-20 shadow-[2px_2px_12px_rgba(200,101,27,0.3)]" />

              {/* Main Image Frame with Ambient Glow */}
              <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden rounded-xl sm:rounded-2xl border border-white/15 bg-[#0a0e16] shadow-2xl shadow-black/80 group">
                <Image
                  src={data.image}
                  alt={`${data.title_start} ${data.title_highlight}`}
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Subtle Clean Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#070a10]/30 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Floating Glass Pill (Top Right) */}
              {data.floating_badge && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="absolute -top-3 sm:-top-5 -right-2 sm:-right-5 z-20 flex items-center gap-2 sm:gap-3 rounded-xl sm:rounded-2xl bg-[#0a0e16]/90 backdrop-blur-xl border border-white/15 px-2.5 py-1.5 sm:px-4 sm:py-3 shadow-xl"
                >
                  <div className="flex h-7 w-7 sm:h-9 sm:w-9 items-center justify-center rounded-lg sm:rounded-xl bg-[#c8651b]/20 text-[#f59e0b] border border-[#c8651b]/30">
                    <ShieldCheck className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] sm:text-xs font-bold text-white leading-tight">
                      {data.floating_badge.title}
                    </p>
                    <p className="text-[9px] sm:text-[10px] text-gray-400 font-medium">
                      {data.floating_badge.subtitle}
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Floating Glass Stat Card (Bottom Left) */}
              {data.experience_badge && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="absolute -bottom-3 sm:-bottom-5 -left-2 sm:-left-5 z-20 flex items-center gap-2 sm:gap-3 rounded-xl sm:rounded-2xl bg-[#0a0e16]/90 backdrop-blur-xl border border-[#c8651b]/30 px-2.5 py-1.5 sm:px-4 sm:py-3 shadow-2xl ring-1 ring-white/10"
                >
                  <div className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-lg sm:rounded-xl bg-gradient-to-br from-[#c8651b] to-[#ea580c] text-white shadow-md shadow-[#c8651b]/40">
                    <Award className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <div>
                    <span className="text-sm sm:text-lg font-black text-white leading-none">
                      <StatCounter value={data.experience_badge.years} />
                    </span>
                    <p className="text-[9px] sm:text-[11px] text-gray-300 font-medium leading-tight">
                      {data.experience_badge.text}
                    </p>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
