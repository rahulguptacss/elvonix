'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, MessageSquare, ArrowRight } from 'lucide-react';
import type { FaqSectionData } from '../../types';
import { gsapScrollTo } from '../../ui/SmoothScroll';

export default function Faq({ data }: { data: FaqSectionData }) {
  const [openId, setOpenId] = useState<string>(data.items[0]?.id || 'faq-1');

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  const scrollToContact = () => {
    gsapScrollTo('#contact', 88, 1.3);
  };

  return (
    <section
      id={data.id}
      className="relative bg-[#f4f6f9] py-10 sm:py-12 lg:py-14 border-b border-gray-200/70 overflow-hidden"
    >
      {/* Background Subtle Accent */}
      <div className="absolute top-1/4 right-1/4 h-96 w-96 rounded-full bg-[#c8651b]/5 blur-3xl pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="h-1.5 w-1.5 rounded-full bg-[#c8651b]" />
            <span className="text-xs sm:text-sm font-bold tracking-wider text-[#c8651b] uppercase">
              {data.eyebrow}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#c8651b]" />
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#111827] leading-[1.15] mb-4 tracking-tight">
            {data.title}{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#c8651b] via-[#ea580c] to-[#d97706]">
              {data.title_highlight}
            </span>
          </h2>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-2xl mx-auto">
            {data.subtitle}
          </p>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Ultra-HD Image with Amber L-Bracket & Question Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-[460px] p-3 sm:p-4">
              {/* Clean Outer Corner Accents (outside image, zero shadow overlap) */}
              <div className="pointer-events-none absolute top-0 left-0 h-14 w-14 sm:h-16 sm:w-16 border-t-[3.5px] border-l-[3.5px] border-[#c8651b] rounded-tl-2xl sm:rounded-tl-3xl" />
              <div className="pointer-events-none absolute bottom-0 right-0 h-14 w-14 sm:h-16 sm:w-16 border-b-[3.5px] border-r-[3.5px] border-[#c8651b] rounded-br-2xl sm:rounded-br-3xl" />

              {/* Main HD Image Frame */}
              <div className="relative aspect-[4/5] sm:aspect-[4/4.8] w-full overflow-hidden rounded-xl sm:rounded-2xl bg-white shadow-[0_14px_34px_rgba(15,23,42,0.12)] border border-gray-200/90 group">
                <Image
                  src={data.image}
                  alt={`${data.title} ${data.title_highlight}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Subtle bottom vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Floating Question Badge - Safely inside mobile container bounds */}
              <div className="absolute bottom-0 left-0 sm:-bottom-1 sm:-left-1 z-20 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-xl sm:rounded-2xl bg-white shadow-xl border border-gray-100 ring-2 ring-[#c8651b]/20">
                <span className="text-2xl sm:text-3xl font-black text-[#c8651b]">?</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Accordion + Support Box */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="lg:col-span-7 space-y-4"
          >
            {data.items.map((item) => {
              const isOpen = openId === item.id;

              return (
                <div
                  key={item.id}
                  className={`rounded-2xl transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? 'bg-[#c8651b] text-white shadow-xl shadow-[#c8651b]/25 ring-1 ring-white/10'
                      : 'bg-white text-gray-900 border border-gray-200/90 hover:border-[#c8651b]/45 shadow-sm'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggle(item.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between px-6 py-5 text-left font-extrabold text-sm sm:text-base focus:outline-none cursor-pointer"
                  >
                    <span className="leading-snug pr-4">{item.question}</span>
                    <span
                      className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full transition-colors ${
                        isOpen
                          ? 'bg-white/20 text-white'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4 stroke-[2.5]" />
                      ) : (
                        <Plus className="h-4 w-4 stroke-[2.5]" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 text-xs sm:text-sm leading-relaxed text-white/95 border-t border-white/15 pt-3">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}

            {/* Bottom Support Callout Card */}
            {data.support_box && (
              <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl bg-white border border-gray-200/90 p-5 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#c8651b]/10 text-[#c8651b] border border-[#c8651b]/20 flex-shrink-0">
                    <MessageSquare className="h-5 w-5" />
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-gray-900 leading-tight">
                      {data.support_box.title}
                    </h5>
                    <p className="text-xs text-gray-500 leading-snug">
                      {data.support_box.subtitle}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={scrollToContact}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#c8651b] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#b45309] transition-all flex-shrink-0"
                >
                  <span>{data.support_box.button_text}</span>
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
