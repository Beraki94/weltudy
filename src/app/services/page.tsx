"use client";

import { useState } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import PhotoSpace from '@/components/PhotoSpace';
import {
  GraduationCap,
  Building2,
  FileCheck,
  ShieldCheck,
  Send,
  UserCheck,
  FileText,
  BadgeDollarSign,
  ArrowRight,
  ChevronDown,
  CheckCircle2,
  Plane,
} from 'lucide-react';

export default function ServicesPage() {
  const [activeAccordion, setActiveAccordion] = useState<number>(0);

  const workflowStages = [
    {
      step: "01",
      title: "Screening & Eligibility Assessment",
      desc: "We assess academic records, financial capacity, and language level before recommending any university. Students who cannot meet entry requirements are filtered out at this stage rather than becoming a rejected application.",
      details: ["WAEC/NECO/A-Level & Bachelor transcript checks", "Sponsor bank solvency review in NGN/USD", "Language capability verification (MOI Letter, IELTS, or HSK)"],
      icon: <UserCheck size={28} className="text-white" />,
      color: "bg-brand-pink",
    },
    {
      step: "02",
      title: "University & Programme Matching",
      desc: "Students are matched to programmes they realistically qualify for, with scholarship eligibility (CSC, Provincial, Presidential awards) taken into account and fees explained in full before they commit.",
      details: ["Institutional matching against admission criteria", "Full fee and living expenditure breakdown", "Comprehensive scholarship evaluation"],
      icon: <GraduationCap size={28} className="text-white" />,
      color: "bg-brand-purple",
    },
    {
      step: "03",
      title: "Document Preparation & Authentication",
      desc: "Transcripts, certificates, passport, medical report (Foreigner Physical Examination Form), and police clearance are collected, verified, and notarised or authenticated according to institutional requirements.",
      details: ["Notarization & Abuja Ministry of Foreign Affairs checks", "Foreigner Physical Examination Form guidance", "Police Character Certificate verification"],
      icon: <FileText size={28} className="text-white" />,
      color: "bg-brand-green",
    },
    {
      step: "04",
      title: "Direct Application Submission",
      desc: "Our counsellors submit through university portals and track each file until a decision is issued, responding to requests for additional documents directly without intermediate sub-agencies.",
      details: ["100% direct university portal submissions", "Application status tracking & real-time updates", "Prompt response to admissions department queries"],
      icon: <Send size={28} className="text-white" />,
      color: "bg-brand-dark",
    },
    {
      step: "05",
      title: "Admission & JW202 Issuance",
      desc: "We manage acceptance confirmation, tuition deposit, and JW202 issuance with university international offices, and keep the student informed at each step.",
      details: ["Offer letter acceptance confirmation", "Deposit payment facilitation", "JW202 / DQ Form procurement & dispatch tracking"],
      icon: <FileCheck size={28} className="text-white" />,
      color: "bg-brand-pink",
    },
    {
      step: "06",
      title: "Visa, Travel & Campus Arrival",
      desc: "Students are prepared for the visa application (X1/X2 visa), briefed on arrival procedures, flight itineraries, dorm accommodation, and supported through campus registration.",
      details: ["Chinese Embassy visa document checklist & mock interview", "Pre-departure luggage & cultural orientation", "Airport reception coordination & on-campus registration"],
      icon: <ShieldCheck size={28} className="text-white" />,
      color: "bg-brand-green",
    },
  ];

  const studentServices = [
    {
      icon: <UserCheck size={32} className="text-white" />,
      title: "Academic & Profile Screening",
      desc: "Rigorous assessment of academic transcripts, certificates, and language levels to recommend suitable degree tracks.",
      color: "bg-brand-pink",
    },
    {
      icon: <Building2 size={32} className="text-white" />,
      title: "University & Degree Selection",
      desc: "Precise matching to top Chinese universities based on your career ambitions, academic history, and budget.",
      color: "bg-brand-green",
    },
    {
      icon: <BadgeDollarSign size={32} className="text-white" />,
      title: "Scholarship Applications",
      desc: "Guidance on Chinese Government Scholarship (CSC), Provincial Scholarships, and university tuition waivers.",
      color: "bg-brand-purple",
    },
    {
      icon: <Plane size={32} className="text-white" />,
      title: "JW202 & Visa Processing",
      desc: "Complete facilitation of JW202/DQ forms, student visa applications (X1/X2), and pre-departure briefings.",
      color: "bg-brand-dark",
    },
  ];

  const accordions = [
    {
      title: "JW202 & Visa Application Assistance",
      content: (
        <p className="text-slate-600 font-medium leading-relaxed">
          For students heading to China, the JW202 (or new DQ form) is the mandatory government authorization required to apply for the X1/X2 student visa. Our team directly coordinates with university international offices to track JW202 generation, verifies details against your passport, prepares your visa dossier, and guides you step-by-step through embassy submission.
        </p>
      )
    },
    {
      title: "Scholarship Opportunities (CSC & Provincial)",
      content: (
        <p className="text-slate-600 font-medium leading-relaxed">
          We counsel eligible undergraduate and postgraduate applicants on the Chinese Government Scholarship (Type A and Type B), local municipal scholarships, and university presidential grants. We help you prepare compelling study plans, recommendation letters, and portfolio submissions.
        </p>
      )
    },
    {
      title: "Document Notarization & Source Authentication",
      content: (
        <p className="text-slate-600 font-medium leading-relaxed">
          Incomplete or unverified documents cause the vast majority of university rejections. Weltudy oversees the verification, official translation, notary attestation, and Ministry of Foreign Affairs authentication of your transcripts and certificates before submitting to portals.
        </p>
      )
    },
    {
      title: "Pre-Departure Briefing & Campus Arrival",
      content: (
        <p className="text-slate-600 font-medium leading-relaxed">
          Stepping onto a foreign campus should be thrilling, not stressful. We brief you on currency exchange, Chinese banking, campus SIM cards, WeChat Pay/Alipay setup, dormitory check-in, residence permit registration with local authorities, and physical campus orientation.
        </p>
      )
    }
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white sm:bg-bera-cream">
        <PageHeader
          variant="hero"
          eyebrow="6-Stage Admissions Process"
          title="Our Services & Admissions System"
          description="From academic screening and document authentication to direct university portal submission, JW202 issuance, and on-campus registration — we guide students through a structured journey."
          breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Services' }]}
        />

        {/* OVERVIEW FEATURE BLOCK (Full-Width Mobile, Rounded Showcase Card Desktop) */}
        <section className="py-0 sm:py-16 sm:pt-10 max-w-7xl mx-auto px-0 sm:px-6 lg:px-8">
          <div className="bg-white rounded-none sm:rounded-3xl px-4 py-8 sm:p-12 lg:p-14 relative overflow-hidden sm:shadow-soft text-bera-pineDark border-b sm:border border-slate-200">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
              <div className="lg:col-span-6">
                <span className="text-[11px] font-bold uppercase tracking-widest text-bera-terracotta block mb-2.5">
                  Comprehensive Student &amp; Institutional Support
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-bera-pineDark mb-4 leading-tight tracking-tight">
                  Structured Guidance for Higher Education Abroad
                </h2>
                <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed mb-6 sm:mb-8">
                  With dedicated student placements in top Chinese universities, our team manages every phase of the international application process with rigorous quality checks and direct university communication.
                </p>
                <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                  <Link
                    href="/contact"
                    className="px-7 py-3.5 rounded-full bg-bera-terracotta hover:bg-bera-terracottaDark text-white font-bold text-sm transition-colors inline-flex items-center justify-center gap-2 shadow-glow-pink"
                  >
                    Book A Free Consultation <ArrowRight size={17} />
                  </Link>
                  <Link
                    href="/partnerships"
                    className="px-7 py-3.5 rounded-full bg-slate-50 hover:bg-slate-100 text-bera-pineDark font-bold text-sm transition-colors border border-slate-200 text-center"
                  >
                    University Partnerships
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <PhotoSpace
                  title="One-on-One Student Counseling & Profile Review"
                  aspectRatio="aspect-[4/3]"
                  fallbackSrc="/aboutImage/weltudy-office-room.jpg"
                  sizes="(max-width: 1024px) 100vw, 600px"
                  priority={true}
                />
              </div>
            </div>
          </div>
        </section>

        {/* 4 CORE SERVICE PILLARS */}
        <section className="py-12 sm:py-16 bg-white border-b sm:border-y border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div className="max-w-2xl">
                <span className="text-[11px] font-bold uppercase tracking-widest text-bera-terracotta block mb-2">
                  What We Offer
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-bera-pineDark tracking-tight">
                  Full-Lifecycle Admissions Support
                </h2>
              </div>
              <p className="text-slate-600 text-sm sm:text-base max-w-md">
                We verify credentials upfront and ensure every application file meets institutional standards.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
              {studentServices.map((service, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:border-bera-pine transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-5 ${service.color}`}>
                      {service.icon}
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-bera-pineDark mb-2">
                      {service.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {service.desc}
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-slate-200 flex items-center gap-1.5 text-xs font-bold text-bera-pine">
                    <CheckCircle2 size={14} /> Verified Service
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* THE 6-STAGE WORKFLOW (Sticky Left Guide + Vertical Stage List) */}
        <section className="py-14 sm:py-20 bg-white sm:bg-transparent max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b sm:border-b-0 border-slate-200">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
              <div className="inline-flex items-center gap-2 text-bera-terracotta text-[11px] font-bold uppercase tracking-widest">
                <ShieldCheck size={14} />
                <span>Standard Operating Procedure</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-bera-pineDark tracking-tight leading-[1.15]">
                How We Work: The 6 Stages
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Every student file goes through the same six verification stages so university admissions offices receive complete, authenticated applications.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-bera-pine hover:bg-bera-pineDark text-white text-xs font-bold transition-colors"
              >
                <span>Start Stage 01 Screening</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            <div className="lg:col-span-8 space-y-4">
              {workflowStages.map((stage, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50 sm:bg-white rounded-2xl p-6 border border-slate-200 hover:border-bera-pine transition-colors flex flex-col sm:flex-row gap-5 items-start"
                >
                  <div className="flex items-center gap-3 shrink-0">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${stage.color}`}>
                      {stage.icon}
                    </div>
                    <span className="font-mono text-sm font-bold text-bera-terracotta sm:hidden">
                      Stage {stage.step}
                    </span>
                  </div>

                  <div className="flex-1 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-lg sm:text-xl font-bold text-bera-pineDark">
                        {stage.title}
                      </h3>
                      <span className="hidden sm:inline font-mono text-xs font-bold text-bera-sage bg-slate-50 px-2.5 py-1 rounded-md border border-slate-200">
                        Stage {stage.step} / 06
                      </span>
                    </div>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {stage.desc}
                    </p>

                    <ul className="grid sm:grid-cols-3 gap-2 pt-2 border-t border-slate-200 text-xs font-medium text-slate-700">
                      {stage.details.map((detail, di) => (
                        <li key={di} className="flex items-start gap-1.5">
                          <CheckCircle2 size={13} className="text-bera-pine mt-0.5 shrink-0" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-14">
            <PhotoSpace
              title="Student Pre-Departure Briefing & Campus Arrival in China"
              aspectRatio="aspect-[16/10] sm:aspect-[21/9]"
              fallbackSrc="/partnershipImage/weltudy-partnership-4.jpg"
              sizes="(max-width: 768px) 100vw, 1280px"
            />
          </div>
        </section>

        {/* ACCORDION FAQ SECTION */}
        <section className="py-14 sm:py-20 bg-white sm:border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <span className="text-[11px] font-bold uppercase tracking-widest text-bera-terracotta block mb-2">
                  Key Inquiries
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-bera-pineDark tracking-tight mb-4">
                  Clear Answers to Critical Admissions Questions
                </h2>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                  Whether understanding JW202 processing, embassy visa requirements, or scholarship criteria, our counselors give direct answers before you commit.
                </p>
                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
                  <h4 className="font-bold text-bera-pineDark text-base mb-1">Need One-on-One Counsel?</h4>
                  <p className="text-xs text-bera-sage mb-4">Connect with our Nigeria &amp; Africa desk or reach us on WhatsApp &amp; WeChat.</p>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 text-sm font-bold text-bera-terracotta hover:text-bera-pineDark transition-colors"
                  >
                    Contact Advisors Now <ArrowRight size={15} />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-3">
                {accordions.map((acc, idx) => (
                  <div
                    key={idx}
                    className={`border rounded-2xl overflow-hidden transition-colors bg-slate-50 ${
                      activeAccordion === idx ? 'border-bera-pine shadow-soft' : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <button
                      onClick={() => setActiveAccordion(activeAccordion === idx ? -1 : idx)}
                      className="w-full px-5 py-4 flex items-center justify-between text-left gap-3 cursor-pointer"
                    >
                      <span className={`text-sm sm:text-base font-bold ${activeAccordion === idx ? 'text-bera-pine' : 'text-bera-pineDark'}`}>
                        {acc.title}
                      </span>
                      <ChevronDown
                        size={18}
                        className={`shrink-0 transition-transform duration-200 ${activeAccordion === idx ? 'text-bera-terracotta rotate-180' : 'text-bera-sage'}`}
                      />
                    </button>
                    {activeAccordion === idx && (
                      <div className="px-5 pb-5 pt-2 border-t border-slate-200 text-sm">
                        {acc.content}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
