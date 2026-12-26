'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Maximize2, GraduationCap, ArrowUpRight } from 'lucide-react';

/* =========================================================================
   CONFIGURABLE EVENT PARAMETERS (Weltudy China Admission Campaign)
   ========================================================================= */
const EVENT_CONFIG = {
  // Title displayed in the floating teaser badge
  title: 'HARBIN PATHWAY 2026-27',
  badgeSubtitle: 'Up to 100% Scholarship',
  // Campaign end date: Component turns off automatically after this time (UTC)
  expiryTimestamp: new Date('2027-10-31T23:59:59Z').getTime(),
  // Static image path in public folder
  imageSrc: '/images/advert-image/weltudy-2026-2027-admission.jpg',
  imageAlt: 'Harbin Pathway Program — Study in China Up to 100% Scholarship — Weltudy',
  // Action URL when clicking the banner (Prefilled WhatsApp inquiry for advisors)
  ctaUrl: `https://wa.me/8613060850167?text=${encodeURIComponent(
    "Hello Weltudy! I saw the Harbin Pathway Program banner on weltudy.com (March Language Program & September Degree Scholarship). I would like to check my eligibility from Nigeria."
  )}`,
  // Delay before showing the full modal on page load (in milliseconds)
  initialDelayMs: 1500,
};

export default function EventPromotionModal() {
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [showBadge, setShowBadge] = useState(false);

  // 1. Mount teaser badge immediately & open flyer modal shortly after page load
  useEffect(() => {
    if (Date.now() > EVENT_CONFIG.expiryTimestamp) {
      return;
    }

    setMounted(true);
    setShowBadge(true);

    const timer = setTimeout(() => {
      setIsOpen(true);
    }, EVENT_CONFIG.initialDelayMs);

    return () => clearTimeout(timer);
  }, []);

  // 2. Lock background page scroll when modal is open
  useEffect(() => {
    if (!isOpen) return;

    // Record original overflow styles
    const originalBodyOverflow = document.body.style.overflow;
    const originalHtmlOverflow = document.documentElement.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;

    // Calculate scrollbar width to prevent horizontal page jitter
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    // Completely lock background scrolling
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      // Restore previous styles when modal closes
      document.body.style.overflow = originalBodyOverflow;
      document.documentElement.style.overflow = originalHtmlOverflow;
      document.body.style.paddingRight = originalPaddingRight;
    };
  }, [isOpen]);

  const closeModal = useCallback(() => {
    setIsOpen(false);
    // Ensure the floating badge remains visible so users can re-open it anytime
    setShowBadge(true);
  }, []);

  const dismissBadge = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setShowBadge(false);
  }, []);

  // Keyboard shortcut: Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeModal]);

  if (!mounted) {
    return null;
  }

  return (
    <>
      {/* ===================================================================
          1. FULL POP-UP MODAL (First-visit pop-up, pure flyer with WhatsApp CTA)
          =================================================================== */}
      <AnimatePresence>
        {isOpen && (
          <div
            className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-5"
            aria-modal="true"
            role="dialog"
            aria-label={`${EVENT_CONFIG.title} Invitation`}
            onClick={closeModal}
          >
            {/* Dark blurred backdrop - Clicking outside closes modal */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={closeModal}
              className="fixed inset-0 bg-[#091836]/80 backdrop-blur-md cursor-pointer"
            />

            {/* Flyer Container - Responsively constrained to fit fully inside screen */}
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 16 }}
              transition={{ type: 'spring', damping: 26, stiffness: 320 }}
              className="relative z-10 w-auto max-w-[92vw] sm:max-w-[390px] md:max-w-[420px] select-none my-auto flex flex-col items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Clickable Pure Flyer Card with Solid Visible Close Button */}
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_25px_60px_-15px_rgba(0,0,0,0.85)] border border-white/25 group max-h-[82vh] flex items-center justify-center">
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    closeModal();
                  }}
                  className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 z-30 w-9 h-9 rounded-full bg-[#091836] hover:bg-[#CA522F] active:bg-[#CA522F] text-white flex items-center justify-center shadow-xl transition-colors duration-200 border-2 border-white focus:outline-none focus:ring-2 focus:ring-[#CA522F] cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2.5} />
                </button>

                <a
                  href={EVENT_CONFIG.ctaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block relative transition-transform active:scale-[0.99] cursor-pointer"
                  title="Click to check your eligibility on WhatsApp"
                >
                  <Image
                    src={EVENT_CONFIG.imageSrc}
                    alt={EVENT_CONFIG.imageAlt}
                    width={1000}
                    height={1000}
                    priority
                    sizes="(max-width: 640px) 92vw, 420px"
                    className="w-full max-h-[82vh] h-auto object-contain block select-none transition-transform duration-300 group-hover:scale-[1.01]"
                  />
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ===================================================================
          2. FLOATING TEASER BADGE (Bottom-left reminder with top-crop preview)
          =================================================================== */}
      <AnimatePresence>
        {showBadge && !isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="hidden sm:block fixed bottom-5 left-5 z-30 w-[260px] select-none"
          >
            <div className="relative bg-bera-pineDark rounded-2xl border border-white/20 shadow-card-dark overflow-hidden group transition-all duration-300 hover:border-bera-terracotta">
              
              {/* Header Bar with Live Pulsing Dot */}
              <div className="flex items-center justify-between px-3 py-2 bg-bera-pineDark border-b border-white/15 text-[11px]">
                <div className="flex items-center gap-2 font-bold text-white truncate">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-300 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-300"></span>
                  </span>
                  <span className="tracking-wide text-[11px] font-bold text-amber-300 truncate">
                    {EVENT_CONFIG.title}
                  </span>
                </div>
                <div className="flex items-center gap-0.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setIsOpen(true)}
                    className="p-1 rounded text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                    aria-label={`Expand ${EVENT_CONFIG.title} promotion`}
                    title="View details"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={dismissBadge}
                    className="p-1 rounded text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                    aria-label={`Dismiss ${EVENT_CONFIG.title} reminder`}
                    title="Dismiss"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Brand-Aligned Compact Teaser Body */}
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="relative block w-full text-left cursor-pointer px-3 py-2.5 bg-gradient-to-br from-bera-pineDark to-bera-pine hover:from-bera-pine hover:to-bera-pineDark transition-colors focus:outline-none"
                title="Click to view full intake notice"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-bera-terracotta text-white flex items-center justify-center shrink-0 shadow-xs">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-white leading-snug truncate">
                      {EVENT_CONFIG.badgeSubtitle}
                    </p>
                    <p className="text-[11px] text-slate-300 flex items-center gap-1 mt-0.5">
                      <span>View 2026–27 Intake Flyer</span>
                      <ArrowUpRight className="w-3 h-3 text-amber-300 shrink-0" />
                    </p>
                  </div>
                </div>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
