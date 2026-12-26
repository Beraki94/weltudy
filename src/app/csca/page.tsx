import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import {
  AlertCircle,
  Laptop,
  Building2,
  FileText,
  ArrowRight,
  Calendar,
  Clock,
  Calculator,
  Atom,
  FlaskConical
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'CSCA Exam Dates in Nigeria (WAT), Syllabus & Prep 2026–2027 | Weltudy',
  description:
    'CSCA (China Scholastic Competency Assessment) reference hub for Nigerian students first — and welcoming West African & international candidates: upcoming exam schedules in WAT (UTC+1), STEM formats, and study steps.',
  keywords: [
    'CSCA exam Nigeria',
    'CSCA exam dates 2026 WAT',
    'CSCA syllabus and format',
    'China Scholastic Competency Assessment Africa',
    'CSCA online proctoring Nigeria',
    'CSCA mathematics physics chemistry',
  ],
  alternates: {
    canonical: '/csca',
  },
  openGraph: {
    title: 'CSCA Exam Dates, Syllabus & Format for Nigeria & Africa | Weltudy',
    description:
      'Upcoming CSCA test sessions in West Africa Time (WAT), subject durations, and preparation checklist for undergraduate admission in China.',
    url: 'https://weltudy.com/csca',
    siteName: 'Weltudy',
    images: [
      {
        url: '/blogImage/15-csca-for-nigerian-and-african-students.jpg',
        width: 1200,
        height: 630,
        alt: 'CSCA Exam Guide for Nigerian & African Students',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CSCA Exam Guide & Dates | weltudy.com',
    description:
      'Navigate the CSCA test schedule, scoring rules, and STEM subject requirements for Chinese universities.',
    images: ['/blogImage/15-csca-for-nigerian-and-african-students.jpg'],
  },
};

export default function CSCAPage() {
  const examSessions = [
    {
      session: "Nov 2026",
      mathematics: "14 Nov, 10–11 AM WAT",
      physics: "15 Nov, 7–8 AM WAT",
      chemistry: "15 Nov, 9:30–10:30 AM WAT",
    },
    {
      session: "Dec 2026",
      mathematics: "19 Dec, 4–5 AM WAT",
      physics: "20 Dec, 1–2 AM WAT",
      chemistry: "20 Dec, 3:30–4:30 AM WAT",
    },
    {
      session: "Jan 2027",
      mathematics: "23 Jan, 10–11 AM WAT",
      physics: "24 Jan, 7–8 AM WAT",
      chemistry: "24 Jan, 9:30–10:30 AM WAT",
    },
    {
      session: "Mar 2027",
      mathematics: "13 Mar, 10–11 AM WAT",
      physics: "14 Mar, 7–8 AM WAT",
      chemistry: "14 Mar, 9:30–10:30 AM WAT",
    },
    {
      session: "Apr 2027",
      mathematics: "24 Apr, 10–11 AM WAT",
      physics: "25 Apr, 7–8 AM WAT",
      chemistry: "25 Apr, 9:30–10:30 AM WAT",
    },
    {
      session: "Jun 2027",
      mathematics: "26 Jun, 4–5 AM WAT",
      physics: "27 Jun, 1–2 AM WAT",
      chemistry: "27 Jun, 3:30–4:30 AM WAT",
    },
  ];

  const subjectColumns = [
    {
      key: 'mathematics' as const,
      label: 'Mathematics',
      icon: Calculator,
      dotColor: 'bg-[#CA522F]',
      headerIconWrap: 'bg-[#CA522F]/25 text-amber-200',
      mobileIconWrap: 'bg-[#FDF1ED] text-[#CA522F]',
      timeBadge: 'bg-[#FDF1ED] text-[#CA522F] border-[#CA522F]/30',
    },
    {
      key: 'physics' as const,
      label: 'Physics',
      icon: Atom,
      dotColor: 'bg-[#102A5C]',
      headerIconWrap: 'bg-emerald-400/20 text-emerald-200',
      mobileIconWrap: 'bg-[#EBF1FA] text-[#102A5C]',
      timeBadge: 'bg-[#EBF1FA] text-[#102A5C] border-[#102A5C]/25',
    },
    {
      key: 'chemistry' as const,
      label: 'Chemistry',
      icon: FlaskConical,
      dotColor: 'bg-slate-600',
      headerIconWrap: 'bg-white/15 text-slate-100',
      mobileIconWrap: 'bg-slate-100 text-[#091836]',
      timeBadge: 'bg-slate-100 text-[#091836] border-slate-300',
    },
  ];

  const subjects = [
    {
      name: "Professional Chinese · Humanities or STEM",
      duration: "90 minutes",
      questions: "80 multiple choice",
      lang: "Chinese",
      langBadge: "Chinese Only",
      color: "border-l-4 border-l-[#CA522F]"
    },
    {
      name: "Mathematics",
      duration: "60 minutes",
      questions: "48 multiple choice",
      lang: "Chinese or English",
      langBadge: "Bilingual (EN / CN)",
      color: "border-l-4 border-l-[#102A5C]"
    },
    {
      name: "Physics",
      duration: "60 minutes",
      questions: "48 multiple choice",
      lang: "Chinese or English",
      langBadge: "Bilingual (EN / CN)",
      color: "border-l-4 border-l-amber-500"
    },
    {
      name: "Chemistry",
      duration: "60 minutes",
      questions: "48 multiple choice",
      lang: "Chinese or English",
      langBadge: "Bilingual (EN / CN)",
      color: "border-l-4 border-l-[#091836]"
    },
  ];

  const testMethods = [
    {
      title: "Home-based online examination",
      desc: "Taken remotely with live online supervision. Check the official equipment, dual-camera environment, room setup, and identity requirements.",
      icon: Laptop,
      color: "bg-[#CA522F]"
    },
    {
      title: "Computer-based test centre",
      desc: "Taken on computer terminals at an authorised examination centre, where this option is scheduled and available.",
      icon: Building2,
      color: "bg-[#102A5C]"
    },
    {
      title: "Paper-based test centre",
      desc: "Taken with standard physical question papers and OMR sheets at a designated authorised examination centre.",
      icon: FileText,
      color: "bg-[#475569]"
    },
  ];

  const prepSteps = [
    {
      num: "01",
      title: "Confirm your subjects",
      desc: "Check your intended degree programme’s admissions notice and the current official CSCA syllabus (e.g., STEM applicants usually need Mathematics + Physics or Chemistry)."
    },
    {
      num: "02",
      title: "Organise your study",
      desc: "Identify topics you need to review against the syllabus benchmarks and establish a realistic study routine. Solve past multiple-choice question models."
    },
    {
      num: "03",
      title: "Prepare for the arrangements",
      desc: "Read current official instructions for online registration, ID verification (passport), test-day timing, and technical equipment compliance."
    },
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white sm:bg-bera-cream">
        <PageHeader
          variant="hero"
          eyebrow="Undergraduate Assessment"
          title="What is CSCA?"
          description="Understand the China Scholastic Competency Assessment (CSCA), upcoming published exam dates, subject durations, and delivery formats."
          breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'CSCA Exam' }]}
        />

        {/* Section 1: Undergraduate Admissions Context */}
        <section className="pt-0 sm:pt-8 pb-0 sm:pb-4 max-w-7xl mx-auto px-0 sm:px-6 lg:px-8">
          <div className="bg-white rounded-none sm:rounded-3xl px-4 py-8 sm:p-10 border-b sm:border border-slate-200 sm:shadow-soft space-y-4">
            <span className="text-[11px] font-bold uppercase tracking-widest text-bera-terracotta block">
              Undergraduate Admissions
            </span>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-bera-pineDark tracking-tight">
              China Scholastic Competency Assessment
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-4xl">
              <strong>CSCA</strong> stands for <strong>China Scholastic Competency Assessment</strong>. It is an assessment for international students planning undergraduate study in China, organised by the China Scholarship Council. Universities use its results as part of admissions and scholarship review.
            </p>
            <p className="text-sm text-bera-sage">
              Check your intended programme’s current requirements to confirm whether a score report is needed and which subjects and test languages apply.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row flex-wrap gap-3">
              <a
                href="#dates"
                className="px-6 py-3 rounded-full bg-bera-terracotta hover:bg-bera-terracottaDark text-white text-xs sm:text-sm font-bold transition-colors text-center"
              >
                See exam dates
              </a>
              <a
                href="#format"
                className="px-6 py-3 rounded-full bg-slate-50 hover:bg-slate-100 text-bera-pineDark border border-slate-200 text-xs sm:text-sm font-bold transition-colors text-center"
              >
                Understand the exam format
              </a>
              <Link
                href="/blogs/csca-for-nigerian-and-african-students"
                className="px-6 py-3 rounded-full bg-white text-bera-pineDark text-xs sm:text-sm font-bold border border-slate-200 hover:border-bera-pine transition-colors text-center"
              >
                Read In-Depth CSCA Guide
              </Link>
            </div>
          </div>
        </section>

        {/* Section 2: Published Upcoming Sessions */}
        <section id="dates" className="py-0 sm:py-6 max-w-7xl mx-auto px-0 sm:px-6 lg:px-8 scroll-mt-28">
          <div className="bg-white rounded-none sm:rounded-3xl px-4 py-8 sm:p-10 border-b sm:border border-slate-200 sm:shadow-soft space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-bera-pine mb-1.5">
                  <Calendar size={13} />
                  <span>Published Upcoming Sessions</span>
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-bera-pineDark tracking-tight">
                  CSCA Exam Dates
                </h3>
                <p className="text-xs sm:text-sm text-bera-sage font-medium mt-1">
                  Published STEM subject schedule across all six upcoming test windows (2026–2027).
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {subjectColumns.map((col) => (
                  <span
                    key={col.key}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200 text-xs font-bold text-bera-pineDark"
                  >
                    <span className={`w-2 h-2 rounded-full ${col.dotColor}`} />
                    <span>{col.label}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Desktop Schedule Table */}
            <div className="hidden md:block overflow-hidden rounded-2xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-bera-pineDark text-white font-bold uppercase tracking-wider text-[11px]">
                  <tr>
                    <th className="py-4 px-6 whitespace-nowrap">
                      <span className="inline-flex items-center gap-2">
                        <Calendar size={14} className="text-amber-200" />
                        <span>Session</span>
                      </span>
                    </th>
                    {subjectColumns.map((col) => {
                      const SubjectIcon = col.icon;
                      return (
                        <th key={col.key} className="py-4 px-6 whitespace-nowrap">
                          <span className="inline-flex items-center gap-2">
                            <span className={`w-6 h-6 rounded-lg flex items-center justify-center ${col.headerIconWrap}`}>
                              <SubjectIcon size={13} />
                            </span>
                            <span>{col.label}</span>
                          </span>
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {examSessions.map((s, idx) => {
                    const isNext = idx === 0;
                    return (
                      <tr
                        key={s.session}
                        className={`transition-colors hover:bg-slate-50 ${isNext ? 'bg-[#FDF1ED]' : ''}`}
                      >
                        <td className="py-4 px-6 whitespace-nowrap">
                          <div className="flex items-center gap-2.5">
                            <span
                              className={`px-3.5 py-1.5 rounded-xl font-mono font-bold text-xs tracking-wide ${
                                isNext ? 'bg-bera-pine text-white' : 'bg-slate-50 text-bera-pineDark border border-slate-200'
                              }`}
                            >
                              {s.session}
                            </span>
                            {isNext && (
                              <span className="px-2 py-0.5 rounded-md bg-white text-[#CA522F] border border-[#CA522F]/30 text-[10px] font-bold uppercase tracking-wider">
                                Next
                              </span>
                            )}
                          </div>
                        </td>
                        {subjectColumns.map((col) => {
                          const [date, time] = s[col.key].split(', ');
                          return (
                            <td key={col.key} className="py-4 px-6 whitespace-nowrap">
                              <div className="flex flex-col items-start gap-1">
                                <span className="font-bold text-bera-pineDark text-sm">{date}</span>
                                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border font-mono text-[11px] font-semibold ${col.timeBadge}`}>
                                  <Clock size={11} />
                                  <span>{time}</span>
                                </span>
                              </div>
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile Card Schedule View */}
            <div className="md:hidden space-y-3.5">
              {examSessions.map((s, idx) => {
                const isNext = idx === 0;
                return (
                  <div key={s.session} className="rounded-2xl border border-slate-200 bg-slate-50 overflow-hidden">
                    <div className="bg-bera-pineDark text-white px-4 py-2.5 flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 font-mono font-bold text-sm">
                        <Calendar size={14} className="text-amber-200" />
                        <span>{s.session}</span>
                      </span>
                      <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase ${isNext ? 'bg-bera-terracotta text-white' : 'bg-white/10 text-white/80'}`}>
                        {isNext ? 'Upcoming' : 'Scheduled'}
                      </span>
                    </div>
                    <div className="divide-y divide-slate-200 px-4 bg-white">
                      {subjectColumns.map((col) => {
                        const SubjectIcon = col.icon;
                        const [date, time] = s[col.key].split(', ');
                        return (
                          <div key={col.key} className="py-3 flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-2 text-xs font-bold text-bera-pineDark">
                              <span className={`w-6 h-6 rounded-lg flex items-center justify-center ${col.mobileIconWrap}`}>
                                <SubjectIcon size={13} />
                              </span>
                              <span>{col.label}</span>
                            </span>
                            <div className="flex items-center gap-2 shrink-0">
                              <span className="text-xs font-bold text-bera-pineDark">{date}</span>
                              <span className={`px-2 py-0.5 rounded-md border font-mono text-[10px] font-semibold ${col.timeBadge}`}>
                                {time}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-700 flex items-start gap-2.5">
              <AlertCircle size={16} className="text-bera-terracotta shrink-0 mt-0.5" />
              <span>
                Visit the official CSCA website independently to confirm registration windows, any schedule updates, and exact examination times. <strong>Nigeria time (WAT, UTC+1) is seven hours behind Beijing time (UTC+8); other African time zones (GMT, CAT, EAT) should convert from UTC+8 accordingly.</strong>
              </span>
            </div>
          </div>
        </section>

        {/* Section 3: Published Subject Format */}
        <section id="format" className="py-0 sm:py-6 max-w-7xl mx-auto px-0 sm:px-6 lg:px-8 scroll-mt-24">
          <div className="bg-white rounded-none sm:rounded-3xl px-4 py-8 sm:p-10 border-b sm:border border-slate-200 sm:shadow-soft space-y-6">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-bera-terracotta block mb-1">
                Published Subject Format
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-bera-pineDark">
                How the Examination is Structured
              </h3>
              <p className="text-sm text-bera-sage mt-1">
                The published subject format uses a <strong>100-point score scale</strong>.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {subjects.map((sub, idx) => (
                <div key={idx} className={`p-5 rounded-2xl bg-slate-50 border border-slate-200 ${sub.color} space-y-2.5`}>
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-md bg-white border border-slate-200 text-bera-pineDark inline-block">
                    {sub.langBadge}
                  </span>
                  <h4 className="font-bold text-base text-bera-pineDark leading-tight">{sub.name}</h4>
                  <div className="text-xs text-slate-600 space-y-1.5 pt-2 border-t border-slate-200">
                    <p className="flex justify-between">
                      <span className="text-bera-sage">Duration:</span>
                      <strong className="font-mono text-bera-pineDark">{sub.duration}</strong>
                    </p>
                    <p className="flex justify-between">
                      <span className="text-bera-sage">Questions:</span>
                      <strong className="font-mono text-bera-pineDark">{sub.questions}</strong>
                    </p>
                    <p className="flex justify-between">
                      <span className="text-bera-sage">Language:</span>
                      <strong className="text-bera-pineDark">{sub.lang}</strong>
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-2xl bg-[#FDF1ED] border border-[#CA522F]/25 text-xs text-bera-pineDark">
              Your university sets its admission requirements; a score alone does not guarantee admission or a scholarship. Confirm the current session instructions and your university’s required subject combination before registering.
            </div>
          </div>
        </section>

        {/* Section 4 & 5: Test Methods + Preparation Steps Side-by-Side on Desktop */}
        <section className="py-0 sm:py-6 max-w-7xl mx-auto px-0 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-0 sm:gap-6 items-start">
            <div className="lg:col-span-6 bg-white rounded-none sm:rounded-3xl px-4 py-8 sm:p-8 border-b sm:border border-slate-200 sm:shadow-soft space-y-5">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-bera-pine block mb-1">
                  Test Methods
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-bera-pineDark">
                  How Students Take CSCA
                </h3>
              </div>
              <div className="space-y-4">
                {testMethods.map((m, idx) => {
                  const Icon = m.icon;
                  return (
                    <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3.5">
                      <div className={`w-10 h-10 rounded-xl ${m.color} text-white flex items-center justify-center shrink-0`}>
                        <Icon size={18} />
                      </div>
                      <div>
                        <h4 className="font-bold text-base text-bera-pineDark">{m.title}</h4>
                        <p className="text-xs text-slate-600 leading-relaxed mt-1">{m.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-6 bg-white rounded-none sm:rounded-3xl px-4 py-8 sm:p-8 border-b sm:border border-slate-200 sm:shadow-soft space-y-5">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-bera-terracotta block mb-1">
                  Plan Your Preparation
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-bera-pineDark">
                  CSCA Preparation Checklist
                </h3>
              </div>
              <div className="space-y-4">
                {prepSteps.map((st) => (
                  <div key={st.num} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3.5">
                    <span className="text-xl sm:text-2xl font-extrabold text-bera-terracotta leading-none pt-0.5 shrink-0">{st.num}</span>
                    <div>
                      <h4 className="font-bold text-base text-bera-pineDark">{st.title}</h4>
                      <p className="text-xs text-slate-600 leading-relaxed mt-1">{st.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: Keep Official Registration Separate */}
        <section className="py-8 sm:py-10 sm:pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden bg-bera-pine text-white rounded-3xl p-7 sm:p-12 text-center shadow-card-dark">
            <div aria-hidden="true" className="absolute inset-0 bg-pattern-banner-contour pointer-events-none opacity-75" />
            <div className="relative z-10 max-w-2xl mx-auto space-y-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                Keep Official Registration Separate
              </h3>
              <p className="text-white/80 text-sm sm:text-base leading-relaxed">
                Visit the official CSCA website independently to check dates, registration windows, syllabuses and test-day instructions. A Weltudy consultation provides strategic guidance; it does not register you for the official exam.
              </p>
              <div className="pt-3 flex flex-col sm:flex-row justify-center gap-3">
                <Link
                  href="/contact"
                  className="px-8 py-3.5 rounded-full bg-bera-terracotta hover:bg-bera-terracottaDark text-white font-bold text-xs sm:text-sm transition-colors inline-flex items-center justify-center gap-2 shadow-glow-pink"
                >
                  <span>Discuss Your Study Plan</span>
                  <ArrowRight size={16} />
                </Link>
                <Link
                  href="/checklist"
                  className="px-8 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm transition-colors inline-flex items-center justify-center gap-2 border border-white/15"
                >
                  <span>Read Document Checklist</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
