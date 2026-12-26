"use client";

import { useState, useRef, useEffect } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Compass,
  GraduationCap,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import Link from 'next/link';
import PhotoSpace from '@/components/PhotoSpace';

const PATHWAY_OPTIONS = [
  {
    id: 'bachelor',
    label: 'Bachelor’s Degree (WAEC / NECO / A‑Levels)',
    tag: '4 Yrs · English / Chinese',
    href: '/study-program#bachelor',
  },
  {
    id: 'mbbs',
    label: 'Clinical Medicine / MBBS (English Medium)',
    tag: '5+1 Yrs · Clinical',
    href: '/study-program#bachelor',
  },
  {
    id: 'master',
    label: 'Master’s & PhD Research',
    tag: '2–4 Yrs · Research',
    href: '/study-program#master',
  },
  {
    id: 'foundation',
    label: 'Foundation / Pre-University (Post-SSCE / O‑Level)',
    tag: '1 Yr · Bridge Track',
    href: '/study-program#foundation',
  },
  {
    id: 'language',
    label: 'Chinese Language & HSK Pathway',
    tag: '1 Sem / 1 Yr · HSK',
    href: '/study-program#language',
  },
  {
    id: 'scholarship',
    label: 'CSC & Merit Scholarships',
    tag: 'Type A & Type B',
    href: '/scholarships',
  },
];

export default function Hero() {
  const [selectedGoal, setSelectedGoal] = useState<string>('bachelor');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const detailsRef = useRef<HTMLDetailsElement>(null);

  const activeOption =
    PATHWAY_OPTIONS.find((opt) => opt.id === selectedGoal) || PATHWAY_OPTIONS[0];

  useEffect(() => {
    if (!dropdownOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (detailsRef.current && !detailsRef.current.contains(e.target as Node)) {
        detailsRef.current.open = false;
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && detailsRef.current) {
        detailsRef.current.open = false;
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [dropdownOpen]);

  const handleSelectOption = (optionId: string) => {
    setSelectedGoal(optionId);
    if (detailsRef.current) {
      detailsRef.current.open = false;
    }
    setDropdownOpen(false);
  };

  return (
    <section className="relative pt-32 sm:pt-40 lg:pt-44 pb-16 sm:pb-24 bg-gradient-to-br from-bera-pineDark via-[#0D2148] to-bera-pine text-white overflow-x-clip">
      {/* Hero-only Desktop Sweeping Geometric Rings (16:9 landscape) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 860"
        preserveAspectRatio="xMidYMid slice"
        className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none select-none"
        fill="none"
      >
        <defs>
          <linearGradient id="hero-arc-warm" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#CA522F" stopOpacity="0.16" />
            <stop offset="55%" stopColor="#FCD34D" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.04" />
          </linearGradient>
          <linearGradient id="hero-arc-cool" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.03" />
          </linearGradient>
        </defs>

        {/* Primary sweeping giant ribbon arc across center-left */}
        <circle cx="820" cy="480" r="460" stroke="url(#hero-arc-cool)" strokeWidth="56" />
        {/* Delicate echo hairline framing the primary arc */}
        <circle cx="820" cy="480" r="502" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />

        {/* Counter-sweeping terracotta/gold geometric ring */}
        <circle cx="1160" cy="140" r="340" stroke="url(#hero-arc-warm)" strokeWidth="42" />
        <circle cx="1160" cy="140" r="275" stroke="rgba(252,211,77,0.12)" strokeWidth="1.2" strokeDasharray="6 10" />

        {/* Lower-left anchor arc */}
        <circle cx="110" cy="760" r="270" stroke="rgba(255,255,255,0.04)" strokeWidth="36" />
        <circle cx="110" cy="760" r="306" stroke="rgba(202,82,47,0.14)" strokeWidth="1" />

        {/* Crisp orbital node accents at arc intersections */}
        <circle cx="820" cy="20" r="5" fill="rgba(252,211,77,0.45)" />
        <circle cx="496" cy="154" r="4" fill="rgba(202,82,47,0.5)" />
      </svg>

      {/* Hero-only Mobile/Tablet Portrait Geometric Rings */}
      <svg
        aria-hidden="true"
        viewBox="0 0 430 820"
        preserveAspectRatio="xMidYMid slice"
        className="lg:hidden absolute inset-0 w-full h-full pointer-events-none select-none"
        fill="none"
      >
        <defs>
          <linearGradient id="hero-mob-warm" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#CA522F" stopOpacity="0.18" />
            <stop offset="60%" stopColor="#FCD34D" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.03" />
          </linearGradient>
          <linearGradient id="hero-mob-cool" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.03" />
          </linearGradient>
        </defs>

        {/* Top-right sweeping terracotta/gold arc framing headline */}
        <circle cx="385" cy="145" r="215" stroke="url(#hero-mob-warm)" strokeWidth="32" />
        <circle cx="385" cy="145" r="172" stroke="rgba(252,211,77,0.14)" strokeWidth="1" strokeDasharray="5 8" />

        {/* Mid-left sweeping cool architectural ring */}
        <circle cx="45" cy="520" r="250" stroke="url(#hero-mob-cool)" strokeWidth="36" />
        <circle cx="45" cy="520" r="286" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />

        {/* Accent node at intersection */}
        <circle cx="204" cy="264" r="3.5" fill="rgba(252,211,77,0.5)" />
      </svg>
      {/* Subtle ambient glow top-right */}
      <div
        className="absolute -top-40 right-0 w-[640px] h-[640px] rounded-full pointer-events-none opacity-25 blur-3xl"
        style={{ background: 'radial-gradient(circle, #3B82F6 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center">
          {/* Left Column: Split Editorial Headline + Custom Pathway Dropdown */}
          <div className="lg:col-span-6 min-w-0 relative z-30 flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white/95 text-xs font-semibold max-w-full">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-300 shrink-0" />
              <span className="truncate">Weltudy &middot; Nigeria First · Open Across Africa</span>
            </div>

            <h1 className="text-[35px] sm:text-5xl lg:text-[60px] font-extrabold text-white leading-[1.06] tracking-tight mb-5">
              Study in{' '}
              <span className="font-editorial italic font-semibold text-amber-300">
                China
              </span>{' '}
              from Nigeria &amp; Africa.
            </h1>

            <p className="text-[15px] sm:text-base lg:text-[18px] text-slate-200/90 leading-relaxed max-w-xl mb-7">
              Built for Nigerian students first — and welcoming applicants across West and Continental Africa — compare bachelor’s, master’s, PhD, MBBS, and Mandarin pathways matched to your grades and budget.
            </p>

            {/* Custom Styled Interactive Quick Pathway Selector */}
            <div className="relative z-50 w-full max-w-xl bg-white border border-white/20 rounded-2xl p-2 sm:p-2.5 mb-6 shadow-card-dark">
              <div className="relative flex flex-col sm:flex-row sm:items-center gap-2 min-w-0">
                <details
                  ref={detailsRef}
                  onToggle={(e) => setDropdownOpen((e.currentTarget as HTMLDetailsElement).open)}
                  className="group flex-1 min-w-0 w-full"
                >
                  <summary
                    aria-label="Target Study Pathway"
                    aria-expanded={dropdownOpen}
                    className="list-none [&::-webkit-details-marker]:hidden w-full min-w-0 flex items-center justify-between gap-2.5 px-3 py-2 rounded-xl hover:bg-bera-cream/70 text-left transition-colors cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-bera-pine/25"
                  >
                    <span className="min-w-0 flex-1 block">
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-bera-sage mb-0.5">
                        Target Study Pathway
                      </span>
                      <span className="block text-sm font-bold text-bera-pineDark leading-snug sm:truncate">
                        {activeOption.label}
                      </span>
                    </span>
                    <span className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors bg-bera-cream text-bera-pine group-open:bg-bera-terracotta group-open:text-white">
                      <ChevronDown
                        size={16}
                        className="transition-transform duration-200 group-open:rotate-180"
                      />
                    </span>
                  </summary>

                  {/* Styled Dropdown Menu */}
                  <div
                    role="listbox"
                    aria-label="Study pathway options"
                    className="absolute left-0 right-0 top-full mt-3 z-50 rounded-2xl bg-white border border-bera-sand shadow-2xl p-2 space-y-1"
                  >
                    {PATHWAY_OPTIONS.map((option) => {
                      const isSelected = option.id === selectedGoal;
                      return (
                        <a
                          key={option.id}
                          href={option.href}
                          role="option"
                          aria-selected={isSelected}
                          onClick={(e) => {
                            e.preventDefault();
                            handleSelectOption(option.id);
                          }}
                          className={`w-full px-3.5 py-2.5 rounded-xl text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-bera-pineDark text-white'
                              : 'text-bera-pineDark hover:bg-bera-cream'
                          }`}
                        >
                          <span className="flex items-center gap-2.5 min-w-0">
                            <span
                              className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 ${
                                isSelected
                                  ? 'bg-bera-terracotta text-white'
                                  : 'bg-bera-sageSoft text-bera-pine'
                              }`}
                            >
                              {isSelected ? (
                                <Check size={12} strokeWidth={3} />
                              ) : (
                                <GraduationCap size={12} />
                              )}
                            </span>
                            <span className="text-xs sm:text-sm font-bold truncate">
                              {option.label}
                            </span>
                          </span>
                          <span
                            className={`text-[10px] font-semibold px-2 py-0.5 rounded-md shrink-0 hidden sm:inline-block ${
                              isSelected
                                ? 'bg-white/15 text-amber-200'
                                : 'bg-bera-cream text-bera-sage border border-bera-sand'
                            }`}
                          >
                            {option.tag}
                          </span>
                        </a>
                      );
                    })}
                  </div>
                </details>

                <Link
                  href={activeOption.href}
                  className="px-5 py-3 rounded-xl bg-bera-pine hover:bg-bera-pineDark text-white font-bold text-xs sm:text-sm transition-colors inline-flex items-center justify-center gap-1.5 shrink-0"
                >
                  <span>View Pathway</span>
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-col sm:flex-row gap-3.5 w-full sm:w-auto mb-10">
              <Link
                href="/contact"
                className="px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-bera-terracotta hover:bg-bera-terracottaDark text-white font-bold text-sm sm:text-[15px] shadow-glow-pink transition-all inline-flex items-center justify-center gap-2 group"
              >
                <span>Book Free Consultation</span>
                <ArrowUpRight size={17} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
              <Link
                href="/universities"
                className="px-7 sm:px-8 py-3.5 sm:py-4 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-sm sm:text-[15px] border border-white/25 transition-all inline-flex items-center justify-center gap-2"
              >
                <GraduationCap size={17} className="text-amber-300" />
                <span>Explore Universities</span>
              </Link>
            </div>

            {/* Clean Editorial Proof Strip */}
            <div className="grid grid-cols-3 gap-3 sm:gap-10 w-full max-w-lg pt-5 border-t border-white/15">
              <div>
                <div className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white tracking-tight">130+</div>
                <div className="text-xs sm:text-[13px] font-medium text-slate-300 mt-1 leading-snug">Universities</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-amber-300 tracking-tight">CSC &amp; Merit</div>
                <div className="text-xs sm:text-[13px] font-medium text-slate-300 mt-1 leading-snug">Scholarships</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white tracking-tight">&lt; 24h</div>
                <div className="text-xs sm:text-[13px] font-medium text-slate-300 mt-1 leading-snug">Profile Review</div>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Framed Campus Photo with Integrated RMB Budget Footer Strip */}
          <div className="lg:col-span-6 min-w-0 relative">
            <div className="rounded-3xl overflow-hidden border border-white/20 shadow-card-dark bg-white">
              <PhotoSpace
                title="Nigerian and African Students on Campus in China"
                aspectRatio="aspect-[5/4] lg:aspect-[10/8]"
                fallbackSrc="/homeImage/weltudy-hero-image.jpg"
                sizes="(max-width: 1024px) 100vw, 580px"
                priority={true}
                className="!rounded-none !border-0 !shadow-none"
              />

              {/* Crisp White Footer Strip inside card framing the RMB Budget link */}
              <div className="bg-white text-bera-pineDark p-4 sm:p-5 flex items-center justify-between gap-4 border-t border-bera-sand">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-bera-pine text-white flex items-center justify-center shrink-0">
                    <Compass size={19} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-bera-sage">
                      2026–2027 Intakes Open
                    </p>
                    <p className="text-[13px] sm:text-sm font-bold text-bera-pineDark truncate">
                      Bachelor, Master, MBBS &amp; Language Routes
                    </p>
                  </div>
                </div>
                <Link
                  href="/budget"
                  className="px-4 py-2.5 rounded-xl bg-bera-cream hover:bg-bera-pine text-bera-pineDark hover:text-white border border-bera-sand text-xs font-bold shrink-0 transition-colors"
                >
                  RMB Budget
                </Link>
              </div>
            </div>

            <div className="hidden sm:flex items-center justify-between px-2 mt-3.5 text-xs font-medium text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-amber-300" />
                Verified RMB tuition planning ranges
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={14} className="text-bera-terracotta" />
                Nigeria Primary Desk &middot; West Africa
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Trim Separating Hero from Pure White Features */}
      <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-bera-terracotta via-amber-400 to-bera-pine" />
    </section>
  );
}
