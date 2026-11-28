'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  Star,
  Quote,
  ChevronLeft,
  ChevronRight,
  BadgeCheck,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import type { TestimonialsSectionData } from '../../types';

export default function Testimonials({ data }: { data: TestimonialsSectionData }) {
  const items = data.items || [];
  const canSlide = items.length > 3;

  // Responsive items per view: 1 on mobile, 2 on tablet, 3 on desktop
  const [itemsPerView, setItemsPerView] = useState(3);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setItemsPerView(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2);
      } else {
        setItemsPerView(3);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Maximum valid slide index
  const maxIndex = Math.max(0, items.length - itemsPerView);

  const prev = useCallback(() => {
    if (!canSlide) return;
    setCurrentIndex((prevIdx) => (prevIdx <= 0 ? maxIndex : prevIdx - 1));
  }, [canSlide, maxIndex]);

  const next = useCallback(() => {
    if (!canSlide) return;
    setCurrentIndex((prevIdx) => (prevIdx >= maxIndex ? 0 : prevIdx + 1));
  }, [canSlide, maxIndex]);

  // Auto-slide effect: ONLY if items.length > 3
  useEffect(() => {
    if (!canSlide || isPaused) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIdx) => (prevIdx >= maxIndex ? 0 : prevIdx + 1));
    }, 5500);

    return () => clearInterval(interval);
  }, [canSlide, isPaused, maxIndex]);

  // Total dot indicators when canSlide is true
  const totalDots = maxIndex + 1;

  return (
    <section
      id={data.id}
      className="relative bg-white py-10 sm:py-12 lg:py-14 border-b border-gray-200/80 overflow-hidden"
    >
      {/* Background Cyber Dot Texture & Ambient Amber Glows */}
      <div
        className="absolute inset-0 bg-[radial-gradient(#c8651b_1px,transparent_1px)] [background-size:28px_28px] opacity-[0.035] pointer-events-none"
        aria-hidden="true"
      />
      <div className="absolute top-1/4 -left-20 h-96 w-96 rounded-full bg-[#c8651b]/6 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 h-80 w-80 rounded-full bg-[#ea580c]/5 blur-3xl pointer-events-none" />

      {/* Decorative Floating Quote Background Motifs */}
      <motion.div
        animate={{ y: [0, -10, 0], opacity: [0.03, 0.06, 0.03] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-12 left-12 pointer-events-none text-[#c8651b]"
      >
        <Quote className="h-36 w-36" />
      </motion.div>
      <motion.div
        animate={{ y: [0, 10, 0], opacity: [0.03, 0.06, 0.03] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute bottom-12 right-12 pointer-events-none text-[#c8651b]"
      >
        <Quote className="h-36 w-36 rotate-180" />
      </motion.div>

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
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-950 leading-[1.15] tracking-tight mb-4">
            {data.title}{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c8651b] via-[#ea580c] to-[#d97706]">
              {data.title_highlight}
            </span>
          </h2>

          {/* Optional Subtitle */}
          {data.subtitle && (
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto mb-6">
              {data.subtitle}
            </p>
          )}

          {/* Social Proof Trust Summary Strip */}
          {data.summary && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.15 }}
              className="inline-flex flex-wrap items-center justify-center gap-3 sm:gap-6 rounded-2xl bg-white/90 backdrop-blur-md border border-gray-200/90 px-4 sm:px-6 py-2.5 shadow-sm text-xs sm:text-sm text-gray-700"
            >
              <div className="flex items-center gap-1.5">
                <div className="flex items-center gap-0.5 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="font-extrabold text-gray-900">{data.summary.rating}</span>
              </div>
              <span className="hidden sm:inline h-4 w-px bg-gray-200" />
              <div className="flex items-center gap-1.5 font-semibold text-gray-800">
                <Sparkles className="h-4 w-4 text-[#c8651b]" />
                <span>{data.summary.total_reviews}</span>
              </div>
              {data.summary.satisfaction_rate && (
                <>
                  <span className="hidden sm:inline h-4 w-px bg-gray-200" />
                  <div className="flex items-center gap-1.5 font-semibold text-emerald-600">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    <span>{data.summary.satisfaction_rate} Satisfaction</span>
                  </div>
                </>
              )}
            </motion.div>
          )}
        </motion.div>

        {/* Carousel Container with Side Arrows */}
        <div className="relative">
          {/* Previous Arrow Button (Left of cards) */}
          {canSlide && (
            <motion.button
              whileTap={{ scale: 0.9 }}
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="absolute -left-2 sm:-left-5 lg:-left-6 top-1/2 -translate-y-1/2 z-30 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-white/95 backdrop-blur-md border border-gray-200 text-gray-800 hover:border-[#c8651b] hover:text-[#c8651b] hover:scale-105 transition-all shadow-sm active:scale-95"
            >
              <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
            </motion.button>
          )}

          {/* Carousel / Multi-Card Viewport with Auto-slide & Pause on Hover */}
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="relative overflow-hidden -mx-3 px-3 py-4"
          >
            <motion.div
              className="flex"
              animate={{
                x: canSlide ? `-${currentIndex * (100 / itemsPerView)}%` : '0%'
              }}
              transition={{
                duration: 0.6,
                ease: [0.25, 1, 0.5, 1]
              }}
            >
              {items.map((item, idx) => {
                // Signature Amber L-Bracket for first and third cards in row
                const isFirst = idx === 0;
                const isThird = idx === 2;

                return (
                  <div
                    key={item.id || idx}
                    className="w-full sm:w-1/2 lg:w-1/3 shrink-0 px-3 flex"
                  >
                    <motion.div
                      whileHover={{ y: -6, transition: { duration: 0.25 } }}
                      className="relative flex flex-col justify-between w-full rounded-3xl bg-[#fafaf8] border border-gray-200/90 hover:bg-white hover:border-[#c8651b]/45 p-6 sm:p-7 shadow-none hover:shadow-none transition-all duration-300 group overflow-hidden"
                    >
                      {/* Ambient Watermark Quote Mark */}
                      <Quote className="absolute -bottom-6 -right-6 h-28 w-28 text-gray-200/40 pointer-events-none group-hover:text-[#c8651b]/10 group-hover:scale-105 transition-all duration-500" />

                      {/* Signature Amber L-Bracket on First Card (top-left) */}
                      {isFirst && (
                        <div className="absolute -top-3.5 -left-3.5 h-14 w-14 border-t-[4px] border-l-[4px] border-[#c8651b] rounded-tl-2xl pointer-events-none z-20 shadow-[-2px_-2px_12px_rgba(200,101,27,0.35)]" />
                      )}

                      {/* Signature Amber L-Bracket on Third Card (bottom-right) */}
                      {isThird && (
                        <div className="absolute -bottom-3.5 -right-3.5 h-14 w-14 border-b-[4px] border-r-[4px] border-[#c8651b] rounded-br-2xl pointer-events-none z-20 shadow-[2px_2px_12px_rgba(200,101,27,0.35)]" />
                      )}

                      <div className="relative z-10">
                        {/* Top Bar: Avatar, Info & Stars */}
                        <div className="flex items-center gap-3 mb-5">
                          {/* Crisp HD WebP Avatar */}
                          <div className="relative h-13 w-13 rounded-2xl overflow-hidden border-2 border-[#c8651b]/30 shadow-md group-hover:border-[#c8651b] transition-colors shrink-0">
                            <Image
                              src={item.avatar}
                              alt={item.name}
                              fill
                              sizes="52px"
                              className="object-cover"
                            />
                            {/* Live Verification Beacon */}
                            <span className="absolute bottom-1 right-1 flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                            </span>
                          </div>

                          <div>
                            <div className="flex items-center gap-1">
                              <h3 className="text-sm sm:text-base font-extrabold text-gray-900 leading-tight group-hover:text-[#c8651b] transition-colors">
                                {item.name}
                              </h3>
                              <BadgeCheck className="h-3.5 w-3.5 text-[#c8651b] shrink-0" />
                            </div>
                            <p className="text-[11px] text-gray-500 font-medium leading-tight mt-0.5 truncate max-w-[150px] sm:max-w-[180px]">
                              {item.role} {item.company && `• ${item.company}`}
                            </p>
                            {/* Rating Stars */}
                            <div className="flex items-center gap-0.5 mt-1 text-amber-500">
                              {[...Array(item.rating || 5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className="h-3 w-3 fill-amber-400 text-amber-400"
                                />
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Quote Body */}
                        <p className="text-xs sm:text-sm text-gray-600 leading-relaxed italic mb-5 line-clamp-4">
                          &ldquo;{item.quote}&rdquo;
                        </p>
                      </div>

                      {/* Bottom Metadata: Project Scope */}
                      {item.project_type && (
                        <div className="relative z-10 pt-3.5 border-t border-gray-200/80 flex items-center justify-between text-[11px] text-gray-500 mt-auto">
                          <span className="font-medium truncate mr-2">
                            {item.focus_label || 'Focus:'} <span className="text-gray-900 font-semibold">{item.project_type}</span>
                          </span>
                          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-600 shrink-0">
                            <CheckCircle2 className="h-3 w-3 text-emerald-500" /> {item.verified_label || 'Verified'}
                          </span>
                        </div>
                      )}
                    </motion.div>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Next Arrow Button (Right of cards) */}
          {canSlide && (
            <motion.button
              whileTap={{ scale: 0.9 }}
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="absolute -right-2 sm:-right-5 lg:-right-6 top-1/2 -translate-y-1/2 z-30 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-gradient-to-r from-[#c8651b] to-[#ea580c] text-white hover:from-[#b45309] hover:to-[#c8651b] hover:scale-105 transition-all shadow-md active:scale-95"
            >
              <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
            </motion.button>
          )}
        </div>

        {/* Modern Cyber Pagination Bar */}
        {canSlide && (
          <div className="flex items-center justify-center mt-10 z-20 relative">
            <div className="inline-flex items-center gap-3 rounded-full bg-gray-50 border border-gray-200/90 px-4 py-2 shadow-sm">
              <span className="text-[11px] font-bold text-gray-400 tabular-nums select-none">
                {String(currentIndex + 1).padStart(2, '0')}
              </span>
              <div className="flex items-center gap-1.5">
                {[...Array(totalDots)].map((_, i) => {
                  const isActive = currentIndex === i;
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setCurrentIndex(i)}
                      aria-label={`Go to slide ${i + 1}`}
                      className="group p-1 focus:outline-none"
                    >
                      <span
                        className={`block h-2 rounded-full transition-all duration-300 ${
                          isActive
                            ? 'w-7 bg-gradient-to-r from-[#c8651b] via-[#ea580c] to-[#c8651b] shadow-xs shadow-[#c8651b]/50'
                            : 'w-2 bg-gray-300 group-hover:bg-gray-400 group-hover:w-3.5'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
              <span className="text-[11px] font-bold text-gray-400 tabular-nums select-none">
                {String(totalDots).padStart(2, '0')}
              </span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
