"use client";

import Link from 'next/link';
import { ArrowRight, DollarSign, Award, BookOpen } from 'lucide-react';

export default function PreFooterCta() {
  const planningLinks = [
    {
      title: 'University Tuition Fees',
      desc: 'Compare annual RMB tuition, hostel fees & living estimates.',
      href: '/universities#tuition',
      icon: DollarSign,
    },
    {
      title: 'China Scholarships Guide',
      desc: 'CSC, provincial & university merit waiver coverage rules.',
      href: '/scholarships',
      icon: Award,
    },
    {
      title: 'Read Student Guides',
      desc: 'CSCA exam timelines, MBBS options & visa checklists.',
      href: '/blogs',
      icon: BookOpen,
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-white border-t border-bera-sand">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Compact 3-Column Planning Resources Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {planningLinks.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                href={item.href}
                className="p-5 sm:p-6 rounded-2xl bg-bera-cream border border-bera-sand hover:border-bera-pine hover:bg-white hover:shadow-card transition-all flex items-start gap-4 group"
              >
                <div className="w-10 h-10 rounded-xl bg-white border border-bera-sand text-bera-pine group-hover:bg-bera-pine group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                  <Icon size={18} />
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold text-base text-bera-pineDark group-hover:text-bera-pine transition-colors tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-bera-sage mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Warm Terracotta Pre-Footer Banner */}
        <div className="rounded-3xl bg-gradient-to-r from-[#A63D1D] via-bera-terracotta to-[#D96543] p-6 sm:p-10 lg:p-12 text-white shadow-card relative overflow-hidden">
          <div aria-hidden="true" className="absolute inset-0 bg-pattern-banner-contour pointer-events-none opacity-85" />
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight">
                Ready to take the first step?
              </h2>
              <p className="text-white/90 text-sm sm:text-base mt-2 leading-relaxed">
                Speak with our Nigeria admissions team or message our China WhatsApp desk (+86 130 6085 0167) to compare university matches, CSCA dates, and scholarship tiers.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0 w-full sm:w-auto">
              <Link
                href="/contact"
                className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-white hover:bg-slate-100 text-bera-terracottaDark font-bold text-sm transition-colors inline-flex items-center justify-center gap-2 shadow-sm"
              >
                <span>Book Free Consultation</span>
                <ArrowRight size={15} />
              </Link>
              <a
                href="https://wa.me/8613060850167?text=Hello%20Weltudy%2C%20I%20would%20like%20to%20plan%20my%20China%20university%20admission."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/30 transition-colors text-center"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
