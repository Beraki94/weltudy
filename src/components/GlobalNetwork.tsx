"use client";

import { Building2, ShieldCheck, FileCheck2, Compass, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import PhotoSpace from '@/components/PhotoSpace';

export default function GlobalNetwork() {
  const credentials = [
    {
      num: "01",
      title: "Nigeria Primary Desk",
      desc: "Dedicated admissions guidance anchored in Nigeria (Lagos, Abuja & nationwide), while welcoming West African and international candidates.",
      icon: Building2,
    },
    {
      num: "02",
      title: "Official University Submissions",
      desc: "Applications are filed directly into official Chinese university international admissions portals.",
      icon: ShieldCheck,
    },
    {
      num: "03",
      title: "Transparent Fee Policies",
      desc: "Clear upfront breakdowns of official RMB tuition, dorm rooms, and medical insurance with zero hidden fees.",
      icon: FileCheck2,
    },
    {
      num: "04",
      title: "Visa & Pre-Departure Briefing",
      desc: "Step-by-step guidance on JW202 clearance, Embassy X-visa appointments, and campus arrival.",
      icon: Compass,
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Photo with single Terracotta Trust Callout */}
          <div className="lg:col-span-5 relative pb-6 sm:pb-0">
            <PhotoSpace
              title="Weltudy Student Admissions Counseling Lounge"
              aspectRatio="aspect-[4/3] lg:aspect-[4/4]"
              fallbackSrc="/homeImage/weltudy-office-room.jpg"
              sizes="(max-width: 1024px) 100vw, 480px"
            />
            <div className="sm:absolute sm:-bottom-5 sm:right-4 mt-4 sm:mt-0 bg-bera-terracotta text-white rounded-2xl px-6 py-4 shadow-card max-w-xs">
              <div className="text-2xl font-extrabold tracking-tight">Direct Portal Filing</div>
              <div className="text-xs text-white/90 mt-0.5 leading-snug">
                Official university submissions with transparent RMB &amp; NGN fee breakdowns.
              </div>
            </div>
          </div>

          {/* Right: Editorial Copy + 4 Complete Titled Pillars */}
          <div className="lg:col-span-7">
            <span className="text-[11px] font-bold uppercase tracking-widest text-bera-terracotta block mb-2">
              Transparent Admissions Standard
            </span>

            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-bera-pineDark tracking-tight mb-4 leading-[1.15]">
              A Grounded Gateway to Chinese Universities
            </h2>

            <p className="text-sm sm:text-base text-bera-sage leading-relaxed mb-7 max-w-2xl">
              Focused primarily on serving Nigerian students first — while welcoming qualified applicants across West Africa and wider Africa — our team guides Bachelor’s, Master’s, PhD, MBBS, and Mandarin applications with realistic grade, Naira budget, and intake checks.
            </p>

            <div className="grid sm:grid-cols-2 gap-x-7 gap-y-6 py-6 border-y border-bera-sand mb-7">
              {credentials.map((cred) => {
                const Icon = cred.icon;
                return (
                  <div key={cred.num} className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-xl bg-bera-sageSoft text-bera-pine flex items-center justify-center shrink-0 mt-0.5">
                      <Icon size={17} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-mono text-[10px] font-bold text-bera-terracotta">
                          {cred.num}
                        </span>
                        <h3 className="font-bold text-sm sm:text-base text-bera-pineDark tracking-tight">
                          {cred.title}
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-bera-sage leading-relaxed">
                        {cred.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <Link
              href="/how-we-check"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-bera-pine hover:bg-bera-pineDark text-white font-bold text-sm transition-colors shadow-soft"
            >
              <span>How We Verify Admissions Info</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
