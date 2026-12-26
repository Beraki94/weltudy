"use client";

import React from 'react';

const WHATSAPP_URL =
  'https://wa.me/8613060850167?text=Hello%20Weltudy!%20I%20would%20like%20guidance%20on%20studying%20in%20China%20from%20Nigeria.';

/**
 * Persistent bottom-right floating WhatsApp CTA that animates slowly while scrolling
 * cleanly opposite the bottom-left campaign card.
 */
export default function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Weltudy on WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 group inline-flex items-center gap-2.5 animate-float-slow focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded-full"
    >
      {/* Desktop compact white pill label (left of badge so badge hugs right corner) */}
      <span className="hidden sm:inline-flex items-center px-3.5 py-2 rounded-full bg-white text-bera-pineDark text-xs font-bold shadow-[0_8px_20px_-4px_rgba(9,24,54,0.22)] border border-bera-sand group-hover:border-emerald-600/40 group-hover:text-emerald-700 transition-colors">
        WhatsApp Us
      </span>

      {/* Gentle outer halo pulse + WhatsApp badge */}
      <span className="relative flex items-center justify-center w-12 h-12 rounded-full bg-[#16A34A] group-hover:bg-[#15803D] text-white shadow-[0_10px_24px_-4px_rgba(22,163,74,0.5)] border-2 border-white/90 transition-all duration-200 group-hover:scale-105">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366]/45 animate-ping motion-reduce:animate-none"
          style={{ animationDuration: '3.2s' }}
        />
        <svg
          viewBox="0 0 24 24"
          className="w-6 h-6 relative z-10 fill-current"
          aria-hidden="true"
        >
          <path d="M12.03 2C6.5 2 2 6.48 2 12c0 1.98.58 3.9 1.68 5.55L2.5 21.8l4.38-1.15A9.97 9.97 0 0 0 12.03 22C17.55 22 22 17.52 22 12S17.55 2 12.03 2zm5.82 14.12c-.25.7-1.44 1.33-2 1.41-.51.08-1.16.11-1.87-.12-.44-.14-1-.33-1.71-.64-3-1.3-4.96-4.32-5.11-4.52-.15-.2-1.22-1.62-1.22-3.09 0-1.47.77-2.2 1.05-2.5.27-.3.6-.37.8-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.85 2.08.92 2.23.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.53-.15.15-.31.32-.13.62.18.3.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.43 1.5.3.15.48.13.65-.08.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.28.1 1.75.82 2.05.97.3.15.5.22.58.35.08.13.08.73-.17 1.43z" />
        </svg>
      </span>
    </a>
  );
}
