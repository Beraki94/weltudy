"use client";

import { Building2, FileCheck2, Calendar, Calculator, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function Features() {
  const pillars = [
    {
      title: '130+ Chinese Universities',
      desc: 'Filter verified institutions across Beijing, Shanghai, Nanjing, Harbin, and Guangzhou by grades, language, and tuition.',
      href: '/universities',
      cta: 'Browse Directory',
      icon: Building2,
      iconClass: 'bg-bera-pine text-white',
    },
    {
      title: 'Application & Visa Filing',
      desc: 'End-to-end guidance on notarized transcripts, physical forms, police clearance, JW202, and X-visa filing.',
      href: '/checklist',
      cta: 'Document Checklist',
      icon: FileCheck2,
      iconClass: 'bg-bera-terracotta text-white',
    },
    {
      title: 'CSCA Exam & Syllabus Hub',
      desc: 'Track upcoming entrance test windows, subject weightings, exam rules, and a structured 4-week study guide.',
      href: '/csca',
      cta: 'View Exam Dates',
      icon: Calendar,
      iconClass: 'bg-bera-pineDark text-white',
    },
    {
      title: 'RMB & NGN Cost Planner',
      desc: 'Estimate Chinese university tuition, dorm accommodation, and monthly living allowances in RMB and Nigerian Naira.',
      href: '/budget',
      cta: 'Open Calculator',
      icon: Calculator,
      iconClass: 'bg-amber-500 text-white',
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-white" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-xl">
            <span className="text-[11px] font-bold uppercase tracking-widest text-bera-terracotta block mb-2">
              What We Offer
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-bera-pineDark tracking-tight leading-[1.15]">
              Everything you need to apply, under one roof.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-bera-sage max-w-md leading-relaxed">
            Honest university shortlisting, fee planning in RMB &amp; Naira, and admission readiness from Nigeria and West Africa to China.
          </p>
        </div>

        {/* 4 Clean Ice-Slate Feature Tiles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                href={item.href}
                className="bg-bera-cream rounded-2xl p-6 sm:p-7 border border-bera-sand/80 hover:border-bera-pine hover:bg-white hover:shadow-card transition-all duration-200 flex flex-col justify-between group"
              >
                <div>
                  <div className={`w-10 h-10 rounded-xl ${item.iconClass} flex items-center justify-center mb-5 shadow-xs`}>
                    <Icon size={19} />
                  </div>
                  <h3 className="font-bold text-lg text-bera-pineDark mb-2 tracking-tight group-hover:text-bera-pine transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-bera-sage leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <span className="mt-5 pt-4 border-t border-bera-sand/70 inline-flex items-center gap-1.5 text-[13px] font-bold text-bera-pine group-hover:text-bera-terracotta transition-colors">
                  <span>{item.cta}</span>
                  <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
