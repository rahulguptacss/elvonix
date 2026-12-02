'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, type PanInfo } from 'framer-motion';
import { Menu, X, PhoneCall, ArrowRight, ShieldCheck } from 'lucide-react';
import type { HeaderData } from '../../types';
import { gsapScrollTo } from '../../ui/SmoothScroll';

export default function Header({ data }: { data: HeaderData }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(data.links[0]?.href ?? '#home');
  const [scrolled, setScrolled] = useState(false);
  const isClickScrolling = useRef(false);

  const scrollTo = (href: string) => {
    setActive(href);
    isClickScrolling.current = true;
    setOpen(false);

    gsapScrollTo(href, 88, 1.3);

    window.setTimeout(() => {
      isClickScrolling.current = false;
    }, 1350);
  };

  useEffect(() => {
    let rafId: number | null = null;

    const onScroll = () => {
      if (rafId !== null) return;

      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        const scrollY = window.scrollY;
        setScrolled(scrollY > 25);

        if (isClickScrolling.current) return;

        const windowHeight = window.innerHeight;
        const docHeight = document.documentElement.scrollHeight;

        if (scrollY + windowHeight >= docHeight - 80) {
          const lastLink = data.links[data.links.length - 1];
          if (lastLink) {
            setActive(lastLink.href);
            return;
          }
        }

        const headerOffset = 110;
        let current = data.links[0]?.href ?? '#home';
        for (const link of data.links) {
          const section = document.getElementById(link.href.replace('#', ''));
          if (section) {
            const rect = section.getBoundingClientRect();
            if (rect.top <= headerOffset) {
              current = link.href;
            }
          }
        }
        setActive(current);
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [data.links]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.y > 80 || info.velocity.y > 400) {
      setOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none py-2 sm:py-3.5 px-2.5 sm:px-6 lg:px-8 transition-all duration-300">
      {/* Floating Cyber Glass Capsule Navbar */}
      <div
        className={`mx-auto max-w-7xl pointer-events-auto relative rounded-2xl sm:rounded-full px-3 sm:px-5 py-2 sm:py-2.5 transition-all duration-300 flex items-center justify-between gap-2 xl:gap-4 border ${
          scrolled
            ? 'bg-[#0a0e16]/95 backdrop-blur-2xl border-[#c8651b]/30 shadow-[0_12px_36px_rgba(0,0,0,0.55),0_0_20px_rgba(200,101,27,0.12)] ring-1 ring-white/10'
            : 'bg-[#0a0e16]/85 backdrop-blur-xl border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.4)]'
        }`}
      >
        {/* Subtle Top Gradient Accent Line */}
        <div className="absolute top-0 inset-x-8 sm:inset-x-20 h-[1.5px] bg-gradient-to-r from-transparent via-[#c8651b]/70 to-transparent pointer-events-none rounded-t-full" />

        {/* Left: Brand Logo & Status Indicator */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('#home');
            }}
            className="flex items-center gap-2 select-none shrink-0"
            aria-label={data.logo_text}
          >
            {/* Logo has NO hover scale/transform effect */}
            <div className="relative h-8 w-28 sm:h-9 sm:w-32 xl:w-36 shrink-0">
              <Image
                src="/logo/logo-w.png"
                alt={data.logo_text}
                fill
                priority
                className="object-contain object-left pointer-events-none"
              />
            </div>
          </a>

          {/* Dynamic 24/7 Live Status Indicator Badge */}
          {data.status_badge && (
            <div className="hidden 2xl:flex items-center gap-2 pl-3 border-l border-white/15 whitespace-nowrap shrink-0">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-[11px] font-semibold tracking-wide text-gray-300">
                {data.status_badge}
              </span>
            </div>
          )}
        </div>

        {/* Center: Frosted Capsule Pill Navigation Dock (Single-Line Nav Items) */}
        {data.links && data.links.length > 0 && (
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 rounded-full bg-white/[0.04] p-1 border border-white/10 shadow-inner shrink-0">
            {data.links.map((link) => {
              const isActive = active === link.href;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.href);
                  }}
                  className={`relative px-2.5 xl:px-3 py-1.5 text-xs xl:text-[13px] font-medium transition-all duration-200 rounded-full select-none whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-white font-semibold'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="header-active-pill"
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#c8651b] to-[#ea580c] shadow-[0_2px_12px_rgba(200,101,27,0.4)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                    />
                  )}
                  <span className="relative z-10 whitespace-nowrap">{link.name}</span>
                </a>
              );
            })}
          </nav>
        )}

        {/* Right: Phone Hotline & Premium CTA Button */}
        <div className="flex items-center gap-2 xl:gap-2.5 shrink-0">
          {/* Quick Phone Hotline Pill */}
          {data.phone && (
            <a
              href={data.phone_href}
              className="hidden xl:flex items-center gap-2 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 px-3 py-1.5 text-xs font-semibold text-gray-300 hover:text-white transition group shadow-sm whitespace-nowrap shrink-0"
            >
              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#c8651b]/20 text-[#c8651b] group-hover:bg-[#c8651b] group-hover:text-white transition-colors shrink-0">
                <PhoneCall className="h-3 w-3" />
              </div>
              <span className="tracking-wide">{data.phone}</span>
            </a>
          )}

          {/* Primary CTA Button */}
          <a
            href={data.button_href}
            onClick={(e) => {
              e.preventDefault();
              scrollTo(data.button_href);
            }}
            className="group relative inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-gradient-to-r from-[#c8651b] via-[#ea580c] to-[#c8651b] bg-[length:200%_auto] px-3 py-1.5 sm:px-4 sm:py-2 text-[11px] sm:text-xs xl:text-sm font-bold text-white shadow-md shadow-[#c8651b]/30 hover:shadow-lg hover:shadow-[#c8651b]/50 hover:bg-[right_center] transition-all duration-300 active:scale-95 whitespace-nowrap shrink-0"
          >
            <span>{data.button_text}</span>
            <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5 transition-transform duration-200 group-hover:translate-x-1 shrink-0" />
          </a>

          {/* Mobile Menu Trigger Button */}
          {data.links && data.links.length > 0 && (
            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-label="Toggle navigation menu"
              className={`flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full border transition lg:hidden active:scale-95 shrink-0 ${
                open
                  ? 'border-[#c8651b] bg-[#c8651b] text-white'
                  : 'border-white/15 bg-white/5 text-white hover:bg-white/10 hover:border-white/25'
              }`}
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          )}
        </div>
      </div>

      {/* Unique Mobile Drawer with Interactive Drag-to-Dismiss */}
      {data.links && data.links.length > 0 && (
        <AnimatePresence>
          {open && (
            <>
              {/* Backdrop with Blur */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setOpen(false)}
                className="pointer-events-auto fixed inset-0 z-50 bg-black/75 backdrop-blur-md lg:hidden"
              />

              {/* Draggable Glass Card Sheet */}
              <motion.div
                initial={{ y: '-100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: '-100%', opacity: 0 }}
                transition={{ type: 'spring', damping: 26, stiffness: 260 }}
                drag="y"
                dragConstraints={{ top: 0, bottom: 350 }}
                dragElastic={{ top: 0, bottom: 0.4 }}
                onDragEnd={handleDragEnd}
                className="pointer-events-auto fixed top-2 inset-x-3 sm:inset-x-6 z-50 max-h-[92vh] overflow-y-auto rounded-3xl bg-[#0a0e16]/98 border border-[#c8651b]/30 shadow-2xl p-5 sm:p-6 lg:hidden flex flex-col text-white"
              >
                {/* Drag Handle Bar & Header */}
                <div className="flex flex-col items-center justify-center pb-2 cursor-grab active:cursor-grabbing select-none">
                  <div className="h-1.5 w-14 rounded-full bg-white/25 mb-3" />
                  <div className="flex w-full items-center justify-between">
                    <div className="relative h-8 w-32">
                      <Image
                        src="/logo/logo-w.png"
                        alt={data.logo_text}
                        fill
                        className="object-contain object-left pointer-events-none"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-gray-300 hover:text-white"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Status Badge in Mobile */}
                {data.status_badge && (
                  <div className="flex items-center gap-2 py-2 px-3 my-2 rounded-lg bg-white/5 border border-white/10 text-xs text-gray-300">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                    </span>
                    <span>{data.status_badge}</span>
                  </div>
                )}

                {/* Navigation Links */}
                <div className="flex flex-col gap-1.5 py-3">
                  {data.links.map((link) => {
                    const isActive = active === link.href;
                    return (
                      <a
                        key={link.name}
                        href={link.href}
                        onClick={(e) => {
                          e.preventDefault();
                          scrollTo(link.href);
                        }}
                        className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition ${
                          isActive
                            ? 'bg-gradient-to-r from-[#c8651b] to-[#ea580c] text-white shadow-md shadow-[#c8651b]/25'
                            : 'text-gray-200 hover:bg-white/5'
                        }`}
                      >
                        <span>{link.name}</span>
                        <ArrowRight className={`h-4 w-4 transition-transform ${isActive ? 'translate-x-0.5' : 'text-gray-400'}`} />
                      </a>
                    );
                  })}
                </div>

                {/* Mobile Drawer Bottom Actions */}
                <div className="mt-2 pt-4 border-t border-white/10 flex flex-col gap-3">
                  <a
                    href={data.button_href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(data.button_href);
                    }}
                    className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#c8651b] to-[#ea580c] py-3 text-center text-sm font-bold text-white shadow-lg shadow-[#c8651b]/30"
                  >
                    <span>{data.button_text}</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>

                  {data.phone && (
                    <a
                      href={data.phone_href}
                      className="flex items-center justify-center gap-2 rounded-xl bg-white/5 border border-white/10 py-2.5 text-xs font-semibold text-gray-300 hover:text-white"
                    >
                      <PhoneCall className="h-3.5 w-3.5 text-[#c8651b]" />
                      <span>{data.phone}</span>
                    </a>
                  )}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      )}
    </header>
  );
}
