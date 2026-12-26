"use client";

import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function AdmissionWorkflow() {
  const steps = [
    {
      num: "01",
      title: "Share Your Profile",
      desc: "Discuss your WAEC/NECO or degree grades, career goals, and family Naira budget with a Nigeria-focused advisor.",
    },
    {
      num: "02",
      title: "Compare Options",
      desc: "Review matched universities, English or Chinese tracks, and scholarship eligibility rules.",
    },
    {
      num: "03",
      title: "Prepare Documents",
      desc: "Compile authenticated transcripts, physical form, and police clearance for portal filing.",
    },
    {
      num: "04",
      title: "Admission & Visa",
      desc: "Receive your Admission Letter & JW202 form, complete Abuja/Lagos X-visa stamping, and depart.",
    },
  ];

  return (
    <section className="pb-16 sm:pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Signature Royal Navy Inset Process Block */}
        <div className="rounded-3xl bg-bera-pine text-white p-8 sm:p-12 lg:p-14 shadow-card-dark relative overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-pattern-banner-contour pointer-events-none opacity-75"
          />
          <div className="relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
              <div className="max-w-xl">
                <span className="text-[11px] font-bold uppercase tracking-widest text-amber-200 block mb-2">
                  Simple Process
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-white tracking-tight leading-[1.15]">
                  Four steps from Nigeria to your Chinese campus.
                </h2>
              </div>

              <Link
                href="/checklist"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-amber-200 hover:text-white transition-colors shrink-0"
              >
                <span>Open Full Document Checklist</span>
                <ArrowRight size={15} />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {steps.map((st, idx) => (
                <div
                  key={st.num}
                  className="p-6 rounded-2xl bg-white/10 border border-white/15 flex flex-col justify-start hover:bg-white/15 transition-colors"
                >
                  <div className="flex items-center justify-between gap-3 mb-3.5">
                    <span
                      className={`font-mono text-xs font-extrabold tracking-widest px-2.5 py-1 rounded-md bg-white/10 ${
                        idx === 3 ? 'text-emerald-200' : 'text-amber-200'
                      }`}
                    >
                      {st.num}
                    </span>
                    <div className="h-0.5 flex-1 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full w-8 bg-bera-terracotta rounded-full" />
                    </div>
                  </div>
                  <h3 className="text-lg font-extrabold text-white mb-2 tracking-tight">
                    {st.title}
                  </h3>
                  <p className="text-sm text-white/80 leading-relaxed">
                    {st.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
