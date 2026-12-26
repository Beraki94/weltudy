"use client";

import React from 'react';
import Link from 'next/link';
import { Phone, MessageSquare, MapPin } from 'lucide-react';

interface TickerItem {
  label: string;
  detail: string;
  href: string;
}

const TICKER_ITEMS: TickerItem[] = [
  {
    label: '2026–2027 Admissions',
    detail: 'March & September Intakes Open',
    href: '/study-program#pathways',
  },
  {
    label: 'Scholarships',
    detail: 'CSC Type A/B & University Merit Guidance',
    href: '/scholarships',
  },
  {
    label: '130+ Universities',
    detail: 'English & Chinese-Taught Degree Routes',
    href: '/universities',
  },
  {
    label: 'CSCA Exam Hub',
    detail: 'Published Dates, Syllabus & Study Plan',
    href: '/csca',
  },
  {
    label: 'RMB Cost Planner',
    detail: 'Transparent Tuition & Living Estimates',
    href: '/budget',
  },
  {
    label: 'Nigeria & Africa Desk',
    detail: 'Verified Document & X-Visa Screening',
    href: '/contact',
  },
];

function TickerTrack({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <div
      className="flex items-center shrink-0 gap-6 sm:gap-8 pr-6 sm:pr-8"
      aria-hidden={ariaHidden}
    >
      {TICKER_ITEMS.map((item, idx) => (
        <Link
          key={`${item.label}-${idx}`}
          href={item.href}
          tabIndex={ariaHidden ? -1 : undefined}
          className="inline-flex items-center gap-2 whitespace-nowrap group transition-colors"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-bera-terracotta shrink-0" />
          <span className="font-semibold text-white group-hover:text-amber-200 transition-colors">
            {item.label}
          </span>
          <span className="text-white/35">&middot;</span>
          <span className="text-white/75 group-hover:text-white transition-colors">
            {item.detail}
          </span>
        </Link>
      ))}
    </div>
  );
}

export default function TopAnnouncementBar() {
  return (
    <div
      className="relative w-full bg-bera-pineDark text-white/85 z-50 h-8 sm:h-9 flex items-center text-[11px] sm:text-xs font-medium border-b border-white/10 overflow-hidden"
      role="region"
      aria-label="Admissions Highlights Ticker"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex items-center justify-between gap-4 min-w-0">
        {/* Full-Width Left-Aligned Infinite Marquee Track */}
        <div className="flex-1 min-w-0 overflow-hidden [mask-image:linear-gradient(to_right,transparent_0%,black_24px,black_calc(100%-24px),transparent_100%)]">
          <div className="animate-ticker">
            <TickerTrack />
            <TickerTrack ariaHidden={true} />
          </div>
        </div>

        {/* Pinned Nigeria & China Contact Desk (Desktop & Tablet) */}
        <div className="hidden md:flex items-center gap-4 shrink-0 pl-4 border-l border-white/15">
          <span className="hidden lg:inline-flex items-center gap-1.5 text-white/70">
            <MapPin size={11} className="text-white/60 shrink-0" />
            <span>Nigeria &amp; Africa</span>
          </span>
          <a
            href="tel:+2348164922655"
            className="inline-flex items-center gap-1.5 text-white/85 hover:text-white transition-colors"
          >
            <Phone size={11} />
            <span>+234 0816 492 2655</span>
          </a>
          <a
            href="https://wa.me/8613060850167"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-amber-200 font-semibold hover:text-white transition-colors"
          >
            <MessageSquare size={11} className="text-white/85" />
            <span>China WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
