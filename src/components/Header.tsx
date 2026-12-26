"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  ArrowUpRight,
  ChevronDown,
  GraduationCap,
  Building2,
  Award,
  FileCheck2,
  Phone,
  Mail,
  Calendar,
  Calculator,
  Compass,
  BookOpen
} from 'lucide-react';
import { FacebookIcon, InstagramIcon } from './SocialLinks';
import TopAnnouncementBar from './TopAnnouncementBar';
import BrandLogo from './BrandLogo';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  const exploreSublinks = [
    {
      name: "Study Programmes",
      path: "/study-program",
      desc: "Bachelor’s, Master’s, PhD, MBBS & Foundation",
      icon: GraduationCap,
    },
    {
      name: "130+ Universities Directory",
      path: "/universities",
      desc: "Filter by province, city & RMB tuition ranges",
      icon: Building2,
    },
    {
      name: "Scholarships Guide",
      path: "/scholarships",
      desc: "CSC, provincial & university merit funding",
      icon: Award,
    },
  ];

  const toolsSublinks = [
    {
      name: "RMB Budget Planner",
      path: "/budget",
      desc: "Live first-year cost calculator in RMB & NGN",
      icon: Calculator,
    },
    {
      name: "Document Checklist",
      path: "/checklist",
      desc: "Interactive tracker for transcripts & forms",
      icon: FileCheck2,
    },
    {
      name: "CSCA Exam Hub",
      path: "/csca",
      desc: "Exam dates, syllabus breakdown & study plan",
      icon: Calendar,
    },
  ];

  const allChinaSublinks = [...exploreSublinks, ...toolsSublinks];

  const mainNavItems = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Visa Guide', path: '/visa' },
    { name: 'Student Life', path: '/student-life' },
    { name: 'Blog', path: '/blogs' },
    { name: 'About', path: '/about' },
  ];

  const isChinaActive =
    pathname.startsWith('/study-program') ||
    pathname.startsWith('/programmes') ||
    pathname.startsWith('/universities') ||
    pathname.startsWith('/scholarships') ||
    pathname.startsWith('/checklist') ||
    pathname.startsWith('/csca') ||
    pathname.startsWith('/budget') ||
    pathname.startsWith('/pathways') ||
    pathname.startsWith('/tuition');

  return (
    <header className={`fixed top-0 left-0 w-full transition-all duration-200 ${mobileMenuOpen ? 'z-[100]' : 'z-[80]'}`}>
      <div
        className={`transition-all duration-200 overflow-hidden ${
          scrolled && !mobileMenuOpen ? 'max-h-0 opacity-0' : 'max-h-10 opacity-100'
        }`}
      >
        <TopAnnouncementBar />
      </div>

      {/* Editorial Masthead Navigation Bar */}
      <div
        className={`w-full transition-all duration-200 bg-white ${
          mobileMenuOpen
            ? 'border-b border-bera-sand'
            : scrolled
            ? 'border-b-2 border-bera-pine/20 shadow-[0_12px_32px_-8px_rgba(9,24,54,0.22)]'
            : 'border-b border-slate-200 shadow-[0_4px_16px_-4px_rgba(9,24,54,0.1)]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-[76px] gap-3">
            {/* Brand Logo */}
            <Link href="/" className="flex items-center group relative z-50 shrink-0 transition-transform hover:scale-[1.02]" aria-label="Weltudy Home">
              <BrandLogo />
            </Link>

            {/* Unified Centered Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-5 xl:gap-7 h-full">
              <Link
                href="/"
                className={`h-full inline-flex items-center whitespace-nowrap text-[14px] xl:text-[15px] transition-colors border-b-2 ${
                  pathname === '/'
                    ? 'border-bera-terracotta text-bera-terracotta font-bold'
                    : 'border-transparent text-bera-pineDark hover:text-bera-terracotta font-semibold'
                }`}
              >
                Home
              </Link>

              {/* Study in China Mega-Menu */}
              <div
                className="relative h-full flex items-center"
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setDropdownOpen((prev) => !prev)}
                  aria-expanded={dropdownOpen}
                  className={`h-full inline-flex items-center gap-1.5 whitespace-nowrap text-[14px] xl:text-[15px] transition-colors border-b-2 cursor-pointer ${
                    isChinaActive
                      ? 'border-bera-terracotta text-bera-terracotta font-bold'
                      : 'border-transparent text-bera-pineDark hover:text-bera-terracotta font-semibold'
                  }`}
                >
                  <span>Study in China</span>
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${dropdownOpen ? 'rotate-180 text-bera-terracotta' : 'text-bera-pine/60'}`}
                  />
                </button>

                {dropdownOpen && (
                  <div className="absolute top-full -left-24 pt-2 w-[620px] z-50">
                    <div className="bg-bera-ivory rounded-2xl p-5 shadow-card-hover border border-bera-sand">
                      <div className="flex items-center justify-between pb-3 mb-4 border-b border-bera-sand/80">
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-widest text-bera-terracotta block">
                            China Study Hub
                          </span>
                          <p className="text-sm font-bold text-bera-pineDark">
                            Explore Programmes, Universities &amp; Planning Tools
                          </p>
                        </div>
                          <Link
                            href="/resources"
                            className="text-xs font-bold text-bera-pine hover:text-bera-terracotta transition-colors inline-flex items-center gap-1"
                          >
                            All Resources &rarr;
                          </Link>
                        </div>

                        <div className="grid grid-cols-2 gap-5">
                          <div>
                            <span className="text-[10px] font-bold uppercase tracking-wider text-bera-sage px-2 mb-2 block">
                              Academic Exploration
                            </span>
                            <div className="space-y-1">
                              {exploreSublinks.map((sub) => {
                                const Icon = sub.icon;
                                const active = pathname === sub.path;
                                return (
                                  <Link
                                    key={sub.name}
                                    href={sub.path}
                                    className={`p-2.5 rounded-xl flex items-start gap-3 transition-colors group ${
                                      active ? 'bg-bera-sageSoft/70' : 'hover:bg-bera-cream/70'
                                    }`}
                                  >
                                    <div className="w-8 h-8 rounded-lg bg-bera-sageSoft text-bera-pine flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-bera-pine group-hover:text-white transition-colors">
                                      <Icon size={16} />
                                    </div>
                                    <div>
                                      <strong className="text-[13px] font-bold text-bera-pineDark group-hover:text-bera-terracotta transition-colors block">
                                        {sub.name}
                                      </strong>
                                      <span className="text-xs text-bera-sage leading-snug block">
                                        {sub.desc}
                                      </span>
                                    </div>
                                  </Link>
                                );
                              })}
                            </div>
                          </div>

                          <div>
                            <span className="text-[10px] font-bold uppercase tracking-wider text-bera-sage px-2 mb-2 block">
                              Planning Workbenches
                            </span>
                            <div className="space-y-1">
                              {toolsSublinks.map((sub) => {
                                const Icon = sub.icon;
                                const active = pathname === sub.path;
                                return (
                                  <Link
                                    key={sub.name}
                                    href={sub.path}
                                    className={`p-2.5 rounded-xl flex items-start gap-3 transition-colors group ${
                                      active ? 'bg-bera-claySoft/70' : 'hover:bg-bera-cream/70'
                                    }`}
                                  >
                                    <div className="w-8 h-8 rounded-lg bg-bera-claySoft text-bera-terracotta flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-bera-terracotta group-hover:text-white transition-colors">
                                      <Icon size={16} />
                                    </div>
                                    <div>
                                      <strong className="text-[13px] font-bold text-bera-pineDark group-hover:text-bera-terracotta transition-colors block">
                                        {sub.name}
                                      </strong>
                                      <span className="text-xs text-bera-sage leading-snug block">
                                        {sub.desc}
                                      </span>
                                    </div>
                                  </Link>
                                );
                              })}
                            </div>
                          </div>
                        </div>

                        <div className="mt-4 pt-3 border-t border-bera-sand/80 flex items-center justify-between text-xs px-1">
                          <Link href="/how-we-check" className="text-bera-sage hover:text-bera-pine font-medium inline-flex items-center gap-1.5">
                            <Compass size={13} />
                            <span>How we verify info</span>
                          </Link>
                          <Link href="/partnerships" className="text-bera-pine font-bold hover:text-bera-terracotta inline-flex items-center gap-1">
                            <BookOpen size={13} />
                            <span>Institutional Partnerships &rarr;</span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
              </div>

              {mainNavItems.slice(1).map((item) => {
                const isActive = pathname === item.path || (item.path === '/blogs' && pathname.startsWith('/blogs/'));
                return (
                  <Link
                    key={item.name}
                    href={item.path}
                    className={`h-full inline-flex items-center whitespace-nowrap text-[14px] xl:text-[15px] transition-colors border-b-2 ${
                      isActive
                        ? 'border-bera-terracotta text-bera-terracotta font-bold'
                        : 'border-transparent text-bera-pineDark hover:text-bera-terracotta font-semibold'
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </nav>

            {/* Single Focused Desktop CTA */}
            <div className="hidden lg:flex items-center shrink-0">
              <Link
                href="/contact"
                className="px-6 xl:px-7 py-3 xl:py-3.5 rounded-full bg-bera-terracotta hover:bg-bera-terracottaDark text-white font-bold text-sm xl:text-[15px] transition-all inline-flex items-center gap-2 group shadow-glow-pink whitespace-nowrap"
              >
                <span>Book Consultation</span>
                <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-10 h-10 rounded-lg bg-bera-cream border border-bera-sand text-bera-pineDark hover:text-bera-terracotta transition-colors flex items-center justify-center relative z-50"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
            className="lg:hidden bg-bera-ivory border-b border-bera-sand overflow-hidden shadow-2xl"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 space-y-5 max-h-[calc(100dvh-96px)] overflow-y-auto overscroll-contain">
              <nav className="flex flex-col space-y-1.5">
                <Link
                  href="/"
                  className={`px-4 py-2.5 rounded-xl text-base font-bold transition-all flex items-center justify-between ${
                    pathname === '/' ? 'bg-bera-sageSoft text-bera-pine' : 'text-bera-pineDark hover:bg-bera-cream/70'
                  }`}
                >
                  <span>Home</span>
                </Link>

                <div className="rounded-2xl bg-bera-cream/80 p-3.5 border border-bera-sand">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-bera-terracotta block px-2 mb-2">
                    Study in China Hub
                  </span>
                  <div className="grid grid-cols-1 gap-1">
                    {allChinaSublinks.map((sub) => {
                      const Icon = sub.icon;
                      const isSubActive = pathname === sub.path;
                      return (
                        <Link
                          key={sub.name}
                          href={sub.path}
                          className={`px-3 py-2.5 rounded-xl text-sm font-bold flex items-center gap-3 transition-all ${
                            isSubActive ? 'bg-bera-ivory text-bera-terracotta shadow-xs' : 'text-bera-pineDark hover:bg-bera-ivory/70'
                          }`}
                        >
                          <Icon size={17} className="text-bera-pine shrink-0" />
                          <div className="flex flex-col">
                            <span>{sub.name}</span>
                            <span className="text-xs font-normal text-bera-sage line-clamp-1">{sub.desc}</span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>

                {mainNavItems.slice(1).map((item) => {
                  const isActive = pathname === item.path;
                  return (
                    <Link
                      key={item.name}
                      href={item.path}
                      className={`px-4 py-2.5 rounded-xl text-base font-bold transition-all flex items-center justify-between ${
                        isActive
                          ? 'bg-bera-sageSoft text-bera-pine'
                          : 'text-bera-pineDark hover:bg-bera-cream/70'
                      }`}
                    >
                      <span>{item.name}</span>
                      {isActive && <span className="w-2 h-2 rounded-full bg-bera-terracotta" />}
                    </Link>
                  );
                })}

                <div className="flex gap-2 pt-1">
                  <Link
                    href="/partnerships"
                    className="flex-1 px-3 py-2 rounded-xl bg-bera-cream/70 border border-bera-sand text-xs font-bold text-bera-pine text-center"
                  >
                    Partnerships
                  </Link>
                  <Link
                    href="/how-we-check"
                    className="flex-1 px-3 py-2 rounded-xl bg-bera-cream/70 border border-bera-sand text-xs font-bold text-bera-pine text-center"
                  >
                    How We Verify
                  </Link>
                </div>
              </nav>

              <div className="pt-4 border-t border-bera-sand flex flex-col gap-3">
                <Link
                  href="/contact"
                  className="w-full py-3.5 rounded-xl bg-bera-terracotta hover:bg-bera-terracottaDark text-white font-bold text-center transition-colors flex items-center justify-center gap-2 text-base"
                >
                  Book Free Consultation <ArrowUpRight size={18} />
                </Link>

                <div className="flex flex-col gap-2 text-xs font-semibold text-bera-pineDark/80 pt-1 px-1">
                  <a href="tel:+2348164922655" className="flex items-center gap-2.5 hover:text-bera-pine">
                    <Phone size={15} className="text-bera-pine shrink-0" />
                    <span>Hotline: +234 0816 492 2655</span>
                  </a>
                  <a href="mailto:info@weltudy.com" className="flex items-center gap-2.5 hover:text-bera-terracotta">
                    <Mail size={15} className="text-bera-terracotta shrink-0" />
                    <span>Email: info@weltudy.com</span>
                  </a>
                </div>

                <div className="pt-2 border-t border-bera-sand/70 flex items-center justify-between px-1">
                  <span className="text-[11px] font-bold text-bera-sage uppercase tracking-wider">Follow Us:</span>
                  <div className="flex items-center gap-2">
                    <a
                      href="https://www.facebook.com/weltudy/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Facebook"
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-bera-cream text-bera-pineDark hover:bg-bera-pine hover:text-white transition-colors text-xs font-bold"
                    >
                      <FacebookIcon className="w-3.5 h-3.5" />
                      <span>Facebook</span>
                    </a>
                    <a
                      href="https://www.instagram.com/weltudy/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-bera-cream text-bera-pineDark hover:bg-bera-terracotta hover:text-white transition-colors text-xs font-bold"
                    >
                      <InstagramIcon className="w-3.5 h-3.5" />
                      <span>Instagram</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
