"use client";

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  MessageSquare,
  ChevronDown,
  ShieldCheck
} from 'lucide-react';
import { FacebookIcon, InstagramIcon } from './SocialLinks';
import BrandLogo from './BrandLogo';

export default function Footer() {
  const [openSection, setOpenSection] = useState<string | null>(null);
  const [isContactOpen, setIsContactOpen] = useState(true);

  const toggleSection = (id: string) => {
    if (id === 'contact') {
      setIsContactOpen((prev) => !prev);
    } else {
      setOpenSection((prev) => (prev === id ? null : id));
    }
  };

  const studyRoutes = [
    { name: "Bachelor's Degrees", path: '/study-program#bachelor' },
    { name: "Master's & PhD", path: '/study-program#master' },
    { name: "MBBS (Medicine)", path: '/study-program#bachelor' },
    { name: "CSC Scholarships", path: '/scholarships' },
    { name: "Foundation & Language", path: '/study-program#foundation' },
    { name: "CSCA Exam & Syllabus", path: '/csca' },
    { name: "March / Sept Intakes", path: '/study-program#pathways' },
    { name: "Tuition Fees (RMB)", path: '/universities#tuition' },
  ];

  const guideResources = [
    { name: "Blog & Guides", path: '/blogs' },
    { name: "Document Checklist", path: '/checklist' },
    { name: "RMB Budget Planner", path: '/budget' },
    { name: "Visa Guide", path: '/visa' },
    { name: "Campus Life & Housing", path: '/student-life' },
    { name: "Our Services", path: '/services' },
    { name: "About Us", path: '/about' },
    { name: "Resources", path: '/resources' },
  ];

  return (
    <footer className="bg-bera-pineDark text-white/75 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main 4-Column Architectural Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 py-12 sm:py-16">
          {/* Column 1: Clean Inverted Brand & Socials */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              href="/"
              className="inline-flex items-center transition-opacity hover:opacity-90"
              aria-label="Weltudy Home"
            >
              <BrandLogo variant="inverted" />
            </Link>

            <p className="text-white/65 text-sm leading-relaxed max-w-sm">
              Nigeria-focused China study advisory at weltudy.com — helping Nigerian, West African, and African applicants with university matching, scholarships, document verification, and student visas.
            </p>

            <div className="pt-1 flex items-center gap-2.5">
              <a
                href="https://www.facebook.com/weltudy/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow on Facebook"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.14] text-white/85 hover:text-white border border-white/10 text-xs font-semibold transition-colors"
              >
                <FacebookIcon className="w-3.5 h-3.5" />
                <span>Facebook</span>
              </a>
              <a
                href="https://www.instagram.com/weltudy/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow on Instagram"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/[0.06] hover:bg-bera-terracotta text-white/85 hover:text-white border border-white/10 text-xs font-semibold transition-colors"
              >
                <InstagramIcon className="w-3.5 h-3.5" />
                <span>Instagram</span>
              </a>
            </div>
          </div>

          {/* Column 2: Study Routes */}
          <div className="lg:col-span-2 border-b border-white/10 pb-4 lg:border-b-0 lg:pb-0">
            <h4 className="hidden lg:block text-white font-bold text-xs uppercase tracking-widest mb-5">
              Study Programmes
            </h4>

            <button
              type="button"
              onClick={() => toggleSection('study')}
              className="lg:hidden w-full py-2 flex items-center justify-between text-left text-white font-bold text-sm"
              aria-expanded={openSection === 'study'}
            >
              <span>Study Programmes</span>
              <ChevronDown
                size={17}
                className={`text-white/50 transition-transform ${openSection === 'study' ? 'rotate-180 text-bera-terracotta' : ''}`}
              />
            </button>

            <ul className="hidden lg:block space-y-2.5 text-sm">
              {studyRoutes.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.path}
                    className="text-white/65 hover:text-white transition-colors block"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>

            <AnimatePresence>
              {openSection === 'study' && (
                <motion.ul
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="lg:hidden overflow-hidden pt-2 pb-2 space-y-2 text-sm pl-3 border-l border-bera-terracotta/60"
                >
                  {studyRoutes.map((item) => (
                    <li key={item.name}>
                      <Link href={item.path} className="text-white/75 hover:text-white block py-0.5">
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>

          {/* Column 3: Guides & Tools */}
          <div className="lg:col-span-2 border-b border-white/10 pb-4 lg:border-b-0 lg:pb-0">
            <h4 className="hidden lg:block text-white font-bold text-xs uppercase tracking-widest mb-5">
              Guides &amp; Tools
            </h4>

            <button
              type="button"
              onClick={() => toggleSection('resources')}
              className="lg:hidden w-full py-2 flex items-center justify-between text-left text-white font-bold text-sm"
              aria-expanded={openSection === 'resources'}
            >
              <span>Guides &amp; Tools</span>
              <ChevronDown
                size={17}
                className={`text-white/50 transition-transform ${openSection === 'resources' ? 'rotate-180 text-bera-terracotta' : ''}`}
              />
            </button>

            <ul className="hidden lg:block space-y-2.5 text-sm">
              {guideResources.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.path}
                    className="text-white/65 hover:text-white transition-colors block"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>

            <AnimatePresence>
              {openSection === 'resources' && (
                <motion.ul
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="lg:hidden overflow-hidden pt-2 pb-2 space-y-2 text-sm pl-3 border-l border-bera-terracotta/60"
                >
                  {guideResources.map((item) => (
                    <li key={item.name}>
                      <Link href={item.path} className="text-white/75 hover:text-white block py-0.5">
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>

          {/* Column 4: Single Clean Direct Contact Panel */}
          <div className="lg:col-span-4">
            <h4 className="hidden lg:block text-white font-bold text-xs uppercase tracking-widest mb-5">
              Nigeria Desk &amp; China WhatsApp
            </h4>

            <button
              type="button"
              onClick={() => toggleSection('contact')}
              className="lg:hidden w-full py-2 flex items-center justify-between text-left text-white font-bold text-sm"
              aria-expanded={isContactOpen}
            >
              <span>Nigeria Desk &amp; China WhatsApp</span>
              <ChevronDown
                size={17}
                className={`text-white/50 transition-transform ${isContactOpen ? 'rotate-180 text-bera-terracotta' : ''}`}
              />
            </button>

            <div className="hidden lg:block rounded-2xl bg-white/[0.04] border border-white/10 p-5 space-y-3.5 text-xs">
              <div className="flex items-start gap-3">
                <MapPin size={15} className="text-bera-terracotta shrink-0 mt-0.5" />
                <div>
                  <span className="block text-white font-semibold mb-0.5">Nigeria Primary Advisory</span>
                  <span className="text-white/65 leading-relaxed block">
                    Serving Nigeria first (Lagos, Abuja &amp; nationwide), plus West Africa &amp; continental Africa.
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 grid grid-cols-2 gap-3">
                <div>
                  <span className="text-white/50 block mb-0.5">Nigeria Hotline</span>
                  <a href="tel:+2348164922655" className="text-white font-bold hover:text-bera-terracotta transition-colors inline-flex items-center gap-1.5">
                    <Phone size={12} className="text-white/60 shrink-0" />
                    <span>+234 0816 492 2655</span>
                  </a>
                </div>
                <div>
                  <span className="text-white/50 block mb-0.5">Nigeria WhatsApp</span>
                  <a
                    href="https://wa.me/2348164922655"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white font-bold hover:text-emerald-300 transition-colors inline-flex items-center gap-1.5"
                  >
                    <MessageSquare size={12} className="text-emerald-300 shrink-0" />
                    <span>+234 0816 492 2655</span>
                  </a>
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 grid grid-cols-2 gap-3">
                <div>
                  <span className="text-white/50 block mb-0.5">Email</span>
                  <a href="mailto:info@weltudy.com" className="text-white font-medium hover:text-bera-terracotta transition-colors inline-flex items-center gap-1.5 truncate">
                    <Mail size={12} className="text-white/60 shrink-0" />
                    <span className="truncate">info@weltudy.com</span>
                  </a>
                </div>
                <div>
                  <span className="text-white/50 block mb-0.5">China Desk (WA &amp; WeChat)</span>
                  <a
                    href="https://wa.me/8613060850167"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white font-bold hover:text-emerald-300 transition-colors inline-flex items-center gap-1.5"
                  >
                    <MessageSquare size={12} className="text-emerald-300 shrink-0" />
                    <span>+86 130 6085 0167</span>
                  </a>
                </div>
              </div>
            </div>

            <AnimatePresence initial={false}>
              {isContactOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="lg:hidden overflow-hidden pt-3 pb-2 space-y-2.5 text-xs pl-3 border-l border-white/20"
                >
                  <div>
                    <strong className="text-white block font-semibold mb-0.5">Admissions Scope:</strong>
                    <span className="text-white/65 leading-relaxed block">
                      Nigeria &amp; Africa Admissions Desk &bull; Direct China Liaison Support.
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <a href="tel:+2348164922655" className="flex items-center gap-2 text-white font-semibold">
                      <Phone size={13} className="text-bera-terracotta shrink-0" />
                      <span>Nigeria Hotline: +234 0816 492 2655</span>
                    </a>
                    <a href="https://wa.me/2348164922655" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white font-semibold">
                      <MessageSquare size={13} className="text-emerald-300 shrink-0" />
                      <span>Nigeria WhatsApp: +234 0816 492 2655</span>
                    </a>
                    <a href="mailto:info@weltudy.com" className="flex items-center gap-2 text-white/80 font-medium">
                      <Mail size={13} className="text-bera-terracotta shrink-0" />
                      <span>info@weltudy.com</span>
                    </a>
                    <a href="https://wa.me/8613060850167" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white font-semibold">
                      <MessageSquare size={13} className="text-emerald-300 shrink-0" />
                      <span>China WeChat / WA: +86 130 6085 0167</span>
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Crisp Bottom Legal Bar */}
        <div className="py-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/50">
          <p suppressHydrationWarning className="text-center md:text-left">
            &copy; {new Date().getFullYear()} Weltudy (weltudy.com). All rights reserved.
          </p>

          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 font-medium">
            <Link href="/how-we-check" className="hover:text-white transition-colors inline-flex items-center gap-1.5 text-white/80 font-semibold">
              <ShieldCheck size={13} className="text-emerald-300" />
              <span>How We Check Info</span>
            </Link>
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link href="/cookies" className="hover:text-white transition-colors">
              Cookie Policy
            </Link>
            <button
              type="button"
              onClick={() => {
                if (typeof window !== 'undefined') {
                  window.dispatchEvent(new CustomEvent('open_cookie_preferences'));
                }
              }}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Cookie Settings
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
