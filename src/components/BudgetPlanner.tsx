"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, RotateCcw } from 'lucide-react';

const PLAN_ITEMS = [
  {
    category: 'Tuition and accommodation',
    detail: 'Fee period, payment schedule, room type (single, double, quad) and required room deposits.',
  },
  {
    category: 'Daily life',
    detail: 'Food, on-campus halal dining, local transport, mobile data (5G SIM), and personal toiletries.',
  },
  {
    category: 'Health and insurance',
    detail: 'Required comprehensive medical insurance (RMB 800/yr) and any post-arrival medical check verification fee.',
  },
  {
    category: 'Before departure',
    detail: 'International passport, Chinese visa fee in Abuja or Lagos, document authentication, and flights to China.',
  },
  {
    category: 'Emergency buffer',
    detail: 'Maintain an accessible Naira or USD reserve with family support for unexpected travel or early settling-in costs.',
  },
  {
    category: 'Scholarship support',
    detail: 'Subtract only the coverage confirmed in a formal written admission notice and award certificate.',
  },
];

export default function BudgetPlanner() {
  const [tuition, setTuition] = useState<number>(20000);
  const [accommodation, setAccommodation] = useState<number>(4000);
  const [oneTimeCosts, setOneTimeCosts] = useState<number>(3500);

  const totalEstimate = (tuition || 0) + (accommodation || 0) + (oneTimeCosts || 0);
  const ngnEstimate = Math.round(totalEstimate * 215);

  const handleReset = () => {
    setTuition(20000);
    setAccommodation(4000);
    setOneTimeCosts(3500);
  };

  return (
    <div className="space-y-0 sm:space-y-8">
      {/* Card 1: Full-Width on Mobile, Rounded Card on Desktop */}
      <div className="bg-white rounded-none sm:rounded-3xl px-4 py-8 sm:p-10 border-b sm:border border-slate-200 sm:shadow-soft">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-7">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-bera-terracotta block mb-1">
              The Complete Picture
            </span>
            <h2 className="text-2xl sm:text-[28px] font-extrabold text-bera-pineDark tracking-tight leading-tight">
              Plan Beyond Tuition Fees
            </h2>
            <p className="text-sm text-bera-sage mt-1.5 max-w-2xl leading-relaxed">
              Build your budget using current university quotes and your own spending expectations. Enter costs in RMB; this tool works locally in your browser.
            </p>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-bold text-slate-500 hover:text-bera-terracotta inline-flex items-center gap-1.5 self-start transition-colors shrink-0 pt-1 cursor-pointer"
          >
            <RotateCcw size={13} />
            <span>Reset Defaults</span>
          </button>
        </div>

        {/* Two-Column Body: Light 3-Input Calculator Left + Royal Navy Summary Card Right */}
        <div className="grid lg:grid-cols-12 gap-7 lg:gap-9 items-center">
          {/* Left: 3 Clean RMB Input Fields */}
          <div className="lg:col-span-7 space-y-5">
            {/* 1. Tuition */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label
                  htmlFor="tuitionInput"
                  className="text-[11px] font-bold uppercase tracking-wider text-bera-pineDark"
                >
                  Annual Tuition (RMB)
                </label>
                <span className="font-mono text-xs font-bold text-bera-terracotta">
                  RMB {tuition.toLocaleString()}
                </span>
              </div>
              <input
                id="tuitionInput"
                type="number"
                min={0}
                step={500}
                value={tuition}
                onChange={(e) => setTuition(Math.max(0, parseInt(e.target.value, 10) || 0))}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-mono font-bold text-bera-pineDark focus:outline-none focus:ring-2 focus:ring-bera-pine/30 focus:bg-white transition-colors"
              />
              <span className="text-[11px] text-slate-500 mt-1.5 block">
                Typical range: RMB 16,000–34,000 / year for Bachelor&apos;s; RMB 30,000–52,000 for MBBS.
              </span>
            </div>

            {/* 2. Accommodation */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label
                  htmlFor="dormInput"
                  className="text-[11px] font-bold uppercase tracking-wider text-bera-pineDark"
                >
                  Annual Accommodation (RMB)
                </label>
                <span className="font-mono text-xs font-bold text-emerald-600">
                  RMB {accommodation.toLocaleString()}
                </span>
              </div>
              <input
                id="dormInput"
                type="number"
                min={0}
                step={200}
                value={accommodation}
                onChange={(e) => setAccommodation(Math.max(0, parseInt(e.target.value, 10) || 0))}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-mono font-bold text-bera-pineDark focus:outline-none focus:ring-2 focus:ring-bera-pine/30 focus:bg-white transition-colors"
              />
              <span className="text-[11px] text-slate-500 mt-1.5 block">
                Typical range: RMB 3,000–8,000 / year for university international student dormitory.
              </span>
            </div>

            {/* 3. One-Time & Other Costs */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label
                  htmlFor="otherInput"
                  className="text-[11px] font-bold uppercase tracking-wider text-bera-pineDark"
                >
                  One-Time and Other Costs (RMB)
                </label>
                <span className="font-mono text-xs font-bold text-bera-pineDark">
                  RMB {oneTimeCosts.toLocaleString()}
                </span>
              </div>
              <input
                id="otherInput"
                type="number"
                min={0}
                step={200}
                value={oneTimeCosts}
                onChange={(e) => setOneTimeCosts(Math.max(0, parseInt(e.target.value, 10) || 0))}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-mono font-bold text-bera-pineDark focus:outline-none focus:ring-2 focus:ring-bera-pine/30 focus:bg-white transition-colors"
              />
              <span className="text-[11px] text-slate-500 mt-1.5 block">
                Medical examination in China, residence permit (RMB 400–800), insurance (RMB 800), dorm deposit.
              </span>
            </div>
          </div>

          {/* Right: Royal Navy + Diamond-Lattice + Frosted Glass Summary Card */}
          <div className="lg:col-span-5 rounded-2xl sm:rounded-3xl bg-bera-pine text-white p-6 sm:p-7 shadow-card-dark relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-pattern-banner-contour pointer-events-none opacity-75"
            />
            <div className="relative z-10">
              {/* Frosted Estimate Hero Box */}
              <div className="p-4 sm:p-5 rounded-2xl bg-white/10 border border-white/15 mb-5">
                <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-200 block mb-1">
                  Your First-Year Estimate
                </span>
                <div className="text-3xl sm:text-4xl font-extrabold text-amber-200 tracking-tight">
                  RMB {totalEstimate.toLocaleString()}
                </div>
                <p className="text-[11px] text-white/80 mt-1.5 leading-relaxed">
                  ≈ ₦{ngnEstimate.toLocaleString()} NGN (indicative estimate at 1 RMB ≈ ₦215)
                </p>
              </div>

              {/* Itemized Rows */}
              <div className="space-y-2.5 mb-5 px-1 text-xs text-white/85">
                <div className="flex justify-between">
                  <span>Tuition:</span>
                  <strong className="font-mono text-white">RMB {tuition.toLocaleString()}</strong>
                </div>
                <div className="flex justify-between">
                  <span>Accommodation:</span>
                  <strong className="font-mono text-white">RMB {accommodation.toLocaleString()}</strong>
                </div>
                <div className="flex justify-between">
                  <span>One-Time &amp; Registration:</span>
                  <strong className="font-mono text-white">RMB {oneTimeCosts.toLocaleString()}</strong>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5">
                <Link
                  href="/contact"
                  className="w-full py-3 rounded-full bg-bera-terracotta hover:bg-bera-terracottaDark text-white font-bold text-xs text-center shadow-glow-pink transition-all flex items-center justify-center gap-2"
                >
                  <span>Discuss Budget with Counselors</span>
                  <ArrowRight size={14} />
                </Link>
                <Link
                  href="/universities#tuition"
                  className="w-full py-2.5 rounded-full bg-white/10 hover:bg-white/15 text-white font-semibold text-xs text-center transition-all block border border-white/15"
                >
                  Compare Official University Tuition
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Card 2: Full-Width on Mobile, Rounded Card on Desktop */}
      <div className="bg-white rounded-none sm:rounded-3xl px-4 py-8 sm:p-10 sm:border border-slate-200 sm:shadow-soft">
        <div className="mb-6">
          <span className="text-[11px] font-bold uppercase tracking-widest text-bera-terracotta block mb-1">
            Avoid Surprises
          </span>
          <h3 className="text-xl sm:text-2xl font-extrabold text-bera-pineDark tracking-tight">
            Include These in Your Plan
          </h3>
          <p className="text-sm text-bera-sage mt-1">
            Carefully verify each cost category with the university notice before finalizing family funding.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {PLAN_ITEMS.map((item, idx) => (
            <div
              key={item.category}
              className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-bera-pine transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="font-mono text-[11px] font-extrabold text-bera-pine bg-white px-2.5 py-0.5 rounded-md border border-slate-200">
                    0{idx + 1}
                  </span>
                  <span className="h-0.5 w-8 rounded-full bg-bera-terracotta" />
                </div>
                <h4 className="text-sm font-extrabold text-bera-pineDark mb-1.5">
                  {item.category}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-500">
          Fees and living costs vary by university, city, room type and lifestyle. Confirm current amounts with Weltudy before finalising your budget.
        </p>
      </div>
    </div>
  );
}
