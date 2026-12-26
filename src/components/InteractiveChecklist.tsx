"use client";

import React, { useState } from 'react';
import {
  CheckSquare,
  Square,
  Printer,
  RotateCcw,
  AlertCircle,
  ChevronDown
} from 'lucide-react';
import Link from 'next/link';

interface ChecklistSection {
  title: string;
  badge: string;
  items: {
    id: string;
    title: string;
    desc: string;
  }[];
}

const CHECKLIST_SECTIONS: ChecklistSection[] = [
  {
    title: "Core Application Documents",
    badge: "Required for All Applicants",
    items: [
      {
        id: "core-passport",
        title: "Valid passport",
        desc: "Prepare a clear colour scan of the information page. Check the university’s passport-validity requirement. Include visa or residence pages if requested."
      },
      {
        id: "core-photo",
        title: "Recent photograph",
        desc: "Prepare a recent passport-style colour photo. Follow the university’s background colour, dimensions, file size and format instructions."
      },
      {
        id: "core-certificates",
        title: "Education certificates",
        desc: "Prepare all completed qualifications relevant to your application: WAEC/NECO SSCE, NABTEB, IJMB/A-Levels, Baccalauréat, OND/HND, or Bachelor’s and Master’s certificates as requested by your target faculty."
      },
      {
        id: "core-transcripts",
        title: "Academic transcripts",
        desc: "Prepare complete official transcripts or mark sheets for the relevant qualifications, including all semesters or years and the grading scale where requested."
      },
      {
        id: "core-medical",
        title: "Medical examination form",
        desc: "If required, use the university’s specified Foreigner Physical Examination Form or accepted template. Complete every required section and attach the requested reports, photograph, doctor’s signature and hospital stamp. Check its validity period."
      },
      {
        id: "core-police",
        title: "Police clearance or non-criminal record certificate",
        desc: "If required, obtain the certificate from the competent authority. Check the issue date, validity, translation and any authentication requirements."
      },
      {
        id: "core-bank",
        title: "Bank solvency certificate and bank statement",
        desc: "Prepare bank-issued financial evidence in the sponsor’s or student’s name (in NGN or USD equivalent) showing sufficient first-year cover. Confirm the required balance, statement window, and relationship letter — there is no single universal fixed amount across all Chinese universities."
      },
      {
        id: "core-language",
        title: "Language proficiency evidence",
        desc: "Submit IELTS, PTE Academic, Duolingo, TOEFL or an English-medium education certificate only where accepted. For Chinese-taught study, prepare the required HSK evidence. Check score, validity and verification rules."
      },
      {
        id: "core-cv",
        title: "Curriculum vitae",
        desc: "Prepare an accurate CV with your education, employment, projects, achievements and contact details. Keep dates consistent with your certificates. Submit where requested."
      },
      {
        id: "core-statement",
        title: "Personal statement or study plan",
        desc: "Explain your academic background, chosen subject, reasons for applying and future goals. Follow the university’s template, language and word limit."
      },
      {
        id: "core-video",
        title: "Introduction video",
        desc: "If requested, prepare a clear self-introduction. A 1–2 minute draft can be useful, but follow the university’s exact duration, language, topics, file format and size limit."
      },
    ]
  },
  {
    title: "Additional Documents for Postgraduate Applicants",
    badge: "Master’s & PhD Applicants",
    items: [
      {
        id: "pg-proposal",
        title: "Research proposal",
        desc: "For research-focused master’s and PhD applications, prepare the proposal or study plan requested by the programme. Include the research topic, objectives, approach and relevance. Follow its format and word limit."
      },
      {
        id: "pg-recs",
        title: "Academic recommendation letters",
        desc: "Provide the number and type of recommendations specified by the university. Confirm referee eligibility, signatures, contact details and whether direct submission is required."
      },
      {
        id: "pg-pubs",
        title: "Research publications and achievements",
        desc: "Prepare genuine publications, thesis abstracts, project summaries, patents or awards where relevant or required. Publications are not a universal requirement for every master’s or PhD programme."
      },
      {
        id: "pg-supervisor",
        title: "Supervisor or pre-admission letter",
        desc: "Submit only if the programme or scholarship route requires it. Use the specified process; an informal reply is not automatically an admission offer."
      },
    ]
  },
  {
    title: "Other Documents Where Applicable",
    badge: "Specialized Pathways",
    items: [
      {
        id: "other-csca",
        title: "CSCA score report",
        desc: "For undergraduate applications that require CSCA, submit the relevant subject reports in the accepted format and by the specified deadline."
      },
      {
        id: "other-pregrad",
        title: "Pre-graduation or enrolment certificate",
        desc: "If final qualifications are pending, check whether an official expected-graduation or enrolment certificate is accepted and when final documents must follow."
      },
      {
        id: "other-specific",
        title: "Other programme-specific documents",
        desc: "Check for portfolios, work-experience evidence, scholarship forms, guardian or parental consent documents for minors, and any additional university forms."
      },
    ]
  },
  {
    title: "Check Before Submitting — Final Review",
    badge: "Final Quality Check",
    items: [
      {
        id: "final-consistent",
        title: "Consistency across documents",
        desc: "Names, passport number, dates and grades are consistent across all documents."
      },
      {
        id: "final-scans",
        title: "High quality scans",
        desc: "Scans are complete, upright, readable and within the portal’s file limits."
      },
      {
        id: "final-notary",
        title: "Translations & Notarization",
        desc: "Required Chinese or English translations and notarisation or authentication are arranged."
      },
      {
        id: "final-validity",
        title: "Validity periods",
        desc: "Medical, police and language documents remain valid at the required stage."
      },
      {
        id: "final-channel",
        title: "Deadline & submission channel",
        desc: "The latest university checklist, deadline and submission channel have been checked."
      },
      {
        id: "final-backups",
        title: "Backups saved",
        desc: "Original documents and a copy of the final application pack are saved."
      },
    ]
  }
];

export default function InteractiveChecklist() {
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});
  const [openSections, setOpenSections] = useState<Record<number, boolean>>({
    0: true,
    1: true,
    2: true,
    3: true,
  });

  const totalItems = CHECKLIST_SECTIONS.reduce((acc, sec) => acc + sec.items.length, 0);
  const checkedCount = Object.values(checkedIds).filter(Boolean).length;
  const progressPercent = Math.round((checkedCount / totalItems) * 100);

  const toggleCheck = (id: string) => {
    setCheckedIds(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleSection = (idx: number) => {
    setOpenSections(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  const resetAll = () => {
    setCheckedIds({});
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-0 sm:space-y-6">
      {/* Sticky Readiness Toolbar */}
      <div className="sticky top-[68px] sm:top-24 z-30 bg-white/95 backdrop-blur-md rounded-none sm:rounded-2xl px-4 py-4 sm:p-6 border-b sm:border border-slate-200 shadow-soft sm:shadow-card flex flex-col md:flex-row items-start md:items-center justify-between gap-4 print:hidden">
        <div className="space-y-2 w-full md:w-auto">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-[11px] font-bold uppercase tracking-widest text-bera-terracotta">
              Document Readiness
            </span>
            <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-md bg-bera-sageSoft text-bera-pine">
              {checkedCount} / {totalItems} Ready ({progressPercent}%)
            </span>
          </div>

          <div className="w-full md:w-80 h-2.5 rounded-full bg-slate-100 border border-slate-200 overflow-hidden">
            <div
              className="h-full bg-gradient-brand transition-all duration-300 rounded-full"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto justify-end">
          <button
            type="button"
            onClick={resetAll}
            className="px-4 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 hover:text-bera-terracotta text-xs font-bold transition-colors inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw size={14} />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="flex-1 sm:flex-initial px-5 py-2 rounded-xl bg-bera-pine hover:bg-bera-pineDark text-white text-xs font-bold transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Printer size={14} />
            <span>Print / Save PDF</span>
          </button>
        </div>
      </div>

      {/* Collapsible Checklist Groups */}
      <div className="space-y-0 sm:space-y-5">
        {CHECKLIST_SECTIONS.map((section, sIdx) => {
          const sectionDone = section.items.filter((i) => checkedIds[i.id]).length;
          const isOpen = !!openSections[sIdx];

          return (
            <div
              key={sIdx}
              className="bg-white rounded-none sm:rounded-3xl border-b sm:border border-slate-200 sm:shadow-soft overflow-hidden"
            >
              <button
                type="button"
                onClick={() => toggleSection(sIdx)}
                className="w-full px-4 sm:px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-slate-50 transition-colors cursor-pointer"
                aria-expanded={isOpen}
              >
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-bera-pine block">
                    {section.badge}
                  </span>
                  <h3 className="text-lg sm:text-xl font-extrabold text-bera-pineDark mt-0.5">
                    {section.title}
                  </h3>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200 text-bera-pineDark">
                    {sectionDone}/{section.items.length}
                  </span>
                  <ChevronDown
                    size={18}
                    className={`text-bera-sage transition-transform duration-200 ${isOpen ? 'rotate-180 text-bera-terracotta' : ''}`}
                  />
                </div>
              </button>

              {isOpen && (
                <div className="px-4 sm:px-6 pb-6 pt-2 space-y-2.5 border-t border-slate-200">
                  {section.items.map((item) => {
                    const isChecked = !!checkedIds[item.id];
                    return (
                      <div
                        key={item.id}
                        onClick={() => toggleCheck(item.id)}
                        className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-3.5 ${
                          isChecked
                            ? 'bg-[#EBF1FA] border-[#102A5C]/40'
                            : 'bg-slate-50 border-slate-200 hover:bg-white hover:border-bera-pine'
                        }`}
                      >
                        <button
                          type="button"
                          aria-label={isChecked ? `Uncheck ${item.title}` : `Check ${item.title}`}
                          className="mt-0.5 text-bera-pineDark hover:text-bera-terracotta transition-colors shrink-0"
                        >
                          {isChecked ? (
                            <CheckSquare size={20} className="text-bera-pine" />
                          ) : (
                            <Square size={20} className="text-bera-sage" />
                          )}
                        </button>

                        <div className="space-y-1">
                          <strong
                            className={`text-sm sm:text-base block font-bold transition-colors ${
                              isChecked ? 'text-bera-pine line-through opacity-75' : 'text-bera-pineDark'
                            }`}
                          >
                            {item.title}
                          </strong>
                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Safety Notice (Inset Rounded Callout Card on Mobile & Desktop) */}
      <div className="px-4 py-6 sm:p-0 bg-white sm:bg-transparent">
        <div className="p-6 sm:p-8 rounded-3xl bg-[#FDF1ED] border border-[#CA522F]/30 text-bera-pineDark space-y-3">
          <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-widest text-bera-terracotta">
            <AlertCircle size={17} />
            <span>Important Document Safety Notice</span>
          </div>
          <p className="text-sm leading-relaxed text-slate-700">
            Share documents through an agreed official channel only after confirming your application scope. <strong>Do not upload passport, medical or bank records through the general consultation form.</strong> This checklist is for university application preparation; visa and arrival documents require a separate review.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row flex-wrap gap-3 print:hidden">
            <Link
              href="/contact"
              className="w-full sm:w-auto px-6 py-3 sm:py-2.5 rounded-full bg-bera-pine text-white text-xs font-bold hover:bg-bera-pineDark transition-colors text-center"
            >
              Discuss Application with Counselors
            </Link>
            <a
              href="https://wa.me/8613060850167"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-6 py-3 sm:py-2.5 rounded-full bg-bera-terracotta text-white text-xs font-bold hover:bg-bera-terracottaDark transition-colors text-center"
            >
              WhatsApp China Desk (+86 130 6085 0167)
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
