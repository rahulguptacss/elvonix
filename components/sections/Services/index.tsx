'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { ServicesSectionData } from '../../types';

export default function Services({ data }: { data: ServicesSectionData }) {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      const offset = el.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    }
  };

  return (
    <section
      id={data.id}
      className="relative bg-[#f4f6f9] py-10 sm:py-12 lg:py-14 border-b border-gray-200/70 overflow-hidden"
    >
      {/* Background Subtle Ambient Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 h-96 w-96 rounded-full bg-[#c8651b]/5 blur-3xl pointer-events-none" />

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

        {/* 8-Card Grid (4 columns on lg, 2 on sm) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.items.map((service, index) => {
            const isFirst = index === 0;
            const isLast = index === data.items.length - 1;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                onClick={scrollToContact}
                className="relative group flex flex-col rounded-2xl bg-white border border-gray-200/90 p-4 sm:p-5 shadow-sm hover:shadow-xl hover:border-[#c8651b]/45 hover:-translate-y-1.5 transition-all duration-300 cursor-pointer"
              >
                {/* Signature Amber L-bracket on Card 1 (top-left) */}
                {isFirst && (
                  <div className="absolute -top-3 -left-3 h-12 w-12 border-t-[3.5px] border-l-[3.5px] border-[#c8651b] rounded-tl-xl pointer-events-none z-20 shadow-[-2px_-2px_10px_rgba(200,101,27,0.3)]" />
                )}

                {/* Signature Amber L-bracket on Card 8 (bottom-right) */}
                {isLast && (
                  <div className="absolute -bottom-3 -right-3 h-12 w-12 border-b-[3.5px] border-r-[3.5px] border-[#c8651b] rounded-br-xl pointer-events-none z-20 shadow-[2px_2px_10px_rgba(200,101,27,0.3)]" />
                )}

                {/* Card Thumbnail Image Container with Badges */}
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-gray-950 mb-4 shadow-sm">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-108"
                  />

                  {/* Soft Vignette Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

                  {/* Top-Left: Number Badge */}
                  {service.number && (
                    <div className="absolute top-2.5 left-2.5 z-10 rounded-full bg-[#0c1017]/85 backdrop-blur-md px-2.5 py-0.5 border border-white/10 text-[10px] font-bold text-[#f59e0b] shadow-sm">
                      {service.number}
                    </div>
                  )}

                  {/* Top-Right: Category Tag */}
                  {service.tag && (
                    <div className="absolute top-2.5 right-2.5 z-10 rounded-full bg-[#c8651b]/90 backdrop-blur-md px-2.5 py-0.5 text-[10px] font-bold text-white shadow-sm">
                      {service.tag}
                    </div>
                  )}
                </div>

                {/* Title */}
                <h3 className="text-base font-bold text-gray-900 group-hover:text-[#c8651b] transition-colors mb-2 leading-snug line-clamp-1">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4 line-clamp-2">
                  {service.description}
                </p>

                {/* Interactive Action Link */}
                <div className="mt-auto pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-[#c8651b] group-hover:text-[#ea580c] transition-colors">
                  <span>{service.link_text || 'Explore Solution'}</span>
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#c8651b]/10 text-[#c8651b] group-hover:bg-[#c8651b] group-hover:text-white transition-all duration-200">
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
