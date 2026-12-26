"use client";

import { useState } from 'react';
import {
  Code,
  Cpu,
  Stethoscope,
  Briefcase,
  GraduationCap,
  Languages,
  Atom,
  Building,
  ArrowRight
} from 'lucide-react';
import Link from 'next/link';

type FieldFilter = 'all' | 'stem' | 'medical-biz' | 'pathway';

export default function Fields() {
  const [filter, setFilter] = useState<FieldFilter>('all');

  const fields = [
    {
      name: 'Computing & IT',
      category: 'stem' as const,
      icon: Code,
      badge: 'Bachelor’s, Master’s & PhD',
      subjects: 'Computer Science, Software Engineering, AI, Data Science, Cybersecurity',
      link: '/study-program#bachelor',
    },
    {
      name: 'Engineering & Robotics',
      category: 'stem' as const,
      icon: Cpu,
      badge: 'Bachelor’s & Master’s',
      subjects: 'Mechanical, Electrical, Civil, Automation, Robotics, Aeronautical & Petroleum',
      link: '/study-program#bachelor',
    },
    {
      name: 'Medicine & Health (MBBS)',
      category: 'medical-biz' as const,
      icon: Stethoscope,
      badge: 'English Medium MBBS',
      subjects: 'Clinical Medicine (MBBS), Pharmacy, Nursing, Public Health & Dentistry',
      link: '/study-program#bachelor',
    },
    {
      name: 'Business & Global Trade',
      category: 'medical-biz' as const,
      icon: Briefcase,
      badge: 'Bachelor’s, MBA & Master’s',
      subjects: 'International Business, BBA, Finance, Accounting, Supply Chain & E-Commerce',
      link: '/study-program#bachelor',
    },
    {
      name: 'Foundation / Pre-University',
      category: 'pathway' as const,
      icon: GraduationCap,
      badge: 'WAEC / O-Level / Bac',
      subjects: 'Science & Engineering, CS, Pre-Medical, Business & Academic Chinese',
      link: '/study-program#foundation',
    },
    {
      name: 'Chinese Language & HSK',
      category: 'pathway' as const,
      icon: Languages,
      badge: '1-Sem / 1-Year / HSK',
      subjects: 'Short-term Mandarin, Intensive 1-Year immersion & Academic HSK preparation',
      link: '/study-program#language',
    },
    {
      name: 'Postgraduate & PhD Research',
      category: 'pathway' as const,
      icon: Atom,
      badge: 'Full CSC Scholarship Routes',
      subjects: 'Intelligent Systems, Materials Science, Biotechnology, Economics & Energy',
      link: '/study-program#phd',
    },
    {
      name: 'Architecture & Applied Science',
      category: 'stem' as const,
      icon: Building,
      badge: 'Bachelor’s & Master’s',
      subjects: 'Architecture, Civil Aviation, Renewable Energy, Food Science & Agriculture',
      link: '/study-program#bachelor',
    },
  ];

  const filtered = filter === 'all' ? fields : fields.filter((f) => f.category === filter);

  const tabs: { id: FieldFilter; label: string }[] = [
    { id: 'all', label: 'All (8)' },
    { id: 'stem', label: 'Engineering & Tech' },
    { id: 'medical-biz', label: 'Medicine & Business' },
    { id: 'pathway', label: 'Foundation & PhD' },
  ];

  return (
    <section className="py-16 sm:py-24 bg-bera-cream bg-pattern-section-dots border-y border-bera-sand" id="programmes-preview">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="text-[11px] font-bold uppercase tracking-widest text-bera-terracotta block mb-2">
              Academic Curriculum
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-bera-pineDark tracking-tight leading-[1.15]">
              Study Programmes &amp; Disciplines
            </h2>
            <p className="text-sm sm:text-base text-bera-sage mt-2.5 leading-relaxed">
              Choose a study route tailored to your qualifications across English-taught and Chinese-taught faculties.
            </p>
          </div>

          <div className="inline-flex flex-wrap gap-1 p-1.5 rounded-2xl bg-white border border-bera-sand self-start lg:self-end shadow-2xs">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  filter === tab.id
                    ? 'bg-bera-pineDark text-white shadow-xs'
                    : 'text-bera-sage hover:text-bera-pineDark'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {filtered.map((field) => {
            const Icon = field.icon;
            return (
              <div
                key={field.name}
                className="bg-white rounded-2xl p-6 border border-bera-pine/25 hover:border-bera-pine shadow-soft hover:shadow-card transition-all duration-200 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-bera-pine text-white group-hover:bg-bera-pineDark flex items-center justify-center transition-colors shrink-0 shadow-2xs">
                      <Icon size={20} />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-bera-sage bg-bera-cream px-2.5 py-1 rounded-md border border-bera-sand truncate">
                      {field.badge}
                    </span>
                  </div>

                  <h3 className="font-bold text-bera-pineDark text-base sm:text-lg mb-2 tracking-tight">
                    {field.name}
                  </h3>

                  <p className="text-[13px] sm:text-sm text-bera-sage leading-relaxed mb-5">
                    {field.subjects}
                  </p>
                </div>

                <div className="pt-3.5 border-t border-bera-sand/80 flex items-center justify-between text-xs">
                  <Link
                    href={field.link}
                    className="font-bold text-bera-terracotta hover:text-bera-terracottaDark transition-colors inline-flex items-center gap-1"
                  >
                    <span>Explore Route</span>
                    <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                  <Link href="/contact" className="font-semibold text-bera-pineDark hover:text-bera-pine transition-colors">
                    Eligibility
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/study-program"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-bera-pineDark hover:bg-bera-pine text-white font-bold text-sm transition-colors"
          >
            <span>Compare All 5 Study Routes</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
