import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import ProgramNavPills from '@/components/ProgramNavPills';
import {
  Cpu,
  Code,
  Briefcase,
  Stethoscope,
  Plane,
  BookOpen,
  ArrowRight,
  AlertCircle
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Degree & Study Programmes in China from Nigeria (2026–2027) | Weltudy',
  description:
    'Compare English-taught Bachelor’s, Master’s, PhD, MBBS, Pre-University Foundation, and Mandarin (HSK) programmes in China from Nigeria — open to West African and international students.',
  keywords: [
    'study programs in China for Nigerian students',
    'bachelor degree in China English taught Africa',
    'masters in China scholarship Nigeria',
    'MBBS in China English medium Nigeria',
    'Chinese language course HSK Nigeria',
    'Harbin pathway language program Africa',
    'computer science engineering in China',
    'study in China after WAEC NECO',
  ],
  alternates: {
    canonical: '/study-program',
  },
  openGraph: {
    title: 'Degree & Study Programmes in China for Nigeria & Africa | Weltudy',
    description:
      'Compare English-taught Bachelor’s, Master’s, PhD, MBBS, Foundation, and Mandarin routes across Chinese institutions.',
    url: 'https://weltudy.com/study-program',
    siteName: 'Weltudy',
    images: [
      {
        url: '/homeImage/weltudy-home-banner.jpg',
        width: 1200,
        height: 630,
        alt: 'Study Programmes in China for Nigerian & African Students',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Study Programmes in China | weltudy.com',
    description:
      'Explore Bachelor’s, Master’s, MBBS, Foundation, and Language routes in China for Nigerian and African students.',
    images: ['/homeImage/weltudy-home-banner.jpg'],
  },
};

export default function StudyProgramPage() {
  const bachelorAreas = [
    {
      title: 'Computing & IT',
      subjects: 'Computer Science, Software Engineering, Artificial Intelligence, Data Science, Cybersecurity.',
      icon: Code,
    },
    {
      title: 'Engineering Disciplines',
      subjects: 'Mechanical, Automation, Electrical, Civil, Electronic, Automotive, Mechatronics, Robotics, Petroleum, Aeronautical Engineering.',
      icon: Cpu,
    },
    {
      title: 'Business & Management',
      subjects: 'International Business, Business Administration (BBA), Finance, Accounting, Marketing, E-commerce.',
      icon: Briefcase,
    },
    {
      title: 'Medicine & Health Sciences',
      subjects: 'Clinical Medicine (MBBS — 5+1 Years), Pharmacy, Clinical Pharmacy, Nursing, Public Health, Dentistry.',
      icon: Stethoscope,
    },
    {
      title: 'Logistics & International Trade',
      subjects: 'Logistics Management, Supply Chain Management, International Economics and Trade.',
      icon: Plane,
    },
    {
      title: 'Other Study Areas',
      subjects: 'Architecture, Civil Aviation, Renewable Energy, Agriculture, Food Science, Chinese Language and Literature.',
      icon: BookOpen,
    },
  ];

  const masterAreas = [
    { title: 'Computing & Technology', desc: 'Artificial Intelligence, Computer Science, Data Science, Software Engineering.' },
    { title: 'Engineering', desc: 'Mechanical, Civil, Chemical, Petroleum, Mining, Materials Science, Renewable Energy, Telecommunications.' },
    { title: 'Business & MBA', desc: 'MBA, International Business, Finance, Management, Accounting.' },
    { title: 'Economics & Trade', desc: 'International Trade, Applied Economics, Development Economics.' },
    { title: 'Medicine & Health', desc: 'Public Health, Pharmacy, Biomedical Engineering, Clinical Medicine (subject to eligibility).' },
    { title: 'Education', desc: 'Education, Teaching Chinese to Speakers of Other Languages (MTCSOL), Educational Management.' },
    { title: 'Logistics & Transport', desc: 'Supply Chain Management, Logistics Engineering, Transportation Engineering.' },
    { title: 'Agriculture & Environment', desc: 'Agricultural Science, Environmental Engineering, Food Science.' },
    { title: 'International Relations', desc: 'International Relations, Political Science, Chinese Studies.' },
  ];

  const phdAreas = [
    { title: 'Computing & Intelligent Systems', desc: 'Artificial Intelligence, Machine Learning, Robotics, Computer Science, Data Science.' },
    { title: 'Engineering & New Energy', desc: 'Mechanical, Electrical and Civil Engineering, Materials Science, Nanotechnology, New Energy.' },
    { title: 'Life Sciences & Health', desc: 'Biotechnology, Biomedical Science, Pharmaceutical Science, Public Health, Medical Research.' },
    { title: 'Agriculture & Environment', desc: 'Agricultural Science, Food Technology, Environmental Science, Climate Change.' },
    { title: 'Economics & Business', desc: 'Economics, Finance, International Trade, Business Administration, Management.' },
    { title: 'Education & Society', desc: 'Education, Linguistics, Chinese Studies, International Relations.' },
  ];

  const foundationAreas = [
    { title: 'Science & Engineering Preparation', desc: 'Mathematics, Physics, Chemistry, introductory computing and academic Chinese or English.' },
    { title: 'Computer Science Preparation', desc: 'Mathematics, basic programming, computer fundamentals and academic preparation.' },
    { title: 'Medicine / Pre-Medical Preparation', desc: 'Biology, Chemistry, Physics and language preparation, where offered as a formal pathway.' },
    { title: 'Business & Economics Preparation', desc: 'Mathematics, Economics, Business Studies, English or Chinese and academic skills.' },
    { title: 'Chinese Language Preparation', desc: 'Listening, speaking, reading and writing in preparation for further university study.' },
  ];

  const languageTracks = [
    { title: 'Short-Term Chinese', desc: 'Explore beginner Mandarin, cultural activities and summer or winter course options.' },
    { title: 'One-Semester Chinese', desc: 'Develop Mandarin listening, speaking, reading and writing over an intensive semester.' },
    { title: 'One-Year Chinese', desc: 'Explore intensive language learning, cultural immersion and preparation for further degree study.' },
    { title: 'Academic Chinese / HSK', desc: 'Build Chinese proficiency for study goals, HSK 4/5 certification, and Chinese-taught degree entry.' },
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white sm:bg-bera-cream">
        <PageHeader
          variant="workspace"
          eyebrow="Academic Catalogue"
          title="Study Programmes in China"
          description="Compare bachelor’s, master’s, PhD, foundation and Mandarin study routes from Nigeria — also open to West African and international candidates."
          breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Study Programmes' }]}
        >
          <ProgramNavPills />
        </PageHeader>

        {/* Degree Level At-a-Glance Comparison Matrix */}
        <section className="pt-0 sm:pt-8 pb-0 sm:pb-6 max-w-7xl mx-auto px-0 sm:px-6 lg:px-8">
          <div className="bg-white rounded-none sm:rounded-2xl px-4 py-8 sm:p-8 border-b sm:border border-slate-200 sm:shadow-soft">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-bera-terracotta block">
                  Route Matrix
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-bera-pineDark">
                  Compare Study Levels at a Glance
                </h2>
              </div>
              <Link href="/contact" className="text-xs font-bold text-bera-pine hover:text-bera-terracotta underline underline-offset-4">
                Not sure which level fits? Ask an advisor &rarr;
              </Link>
            </div>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold uppercase tracking-wider text-bera-sage">
                  <tr>
                    <th className="py-3 px-4">Study Level</th>
                    <th className="py-3 px-4">Duration</th>
                    <th className="py-3 px-4">Typical Entry</th>
                    <th className="py-3 px-4">Medium</th>
                    <th className="py-3 px-4">Scholarship Fit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  <tr>
                    <td className="py-3 px-4 font-bold text-bera-pineDark">Bachelor’s / MBBS</td>
                    <td className="py-3 px-4 font-mono text-xs">4–6 yrs</td>
                    <td className="py-3 px-4 text-slate-600">WAEC / NECO / A-Levels</td>
                    <td className="py-3 px-4 text-slate-600">English or Chinese</td>
                    <td className="py-3 px-4 text-bera-pine font-semibold">Tuition / Partial / Provincial</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-bold text-bera-pineDark">Master’s</td>
                    <td className="py-3 px-4 font-mono text-xs">2–3 yrs</td>
                    <td className="py-3 px-4 text-slate-600">Bachelor’s / HND+PGD</td>
                    <td className="py-3 px-4 text-slate-600">English or Chinese</td>
                    <td className="py-3 px-4 text-bera-pine font-semibold">CSC Type A/B &amp; Merit</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-bold text-bera-pineDark">PhD Research</td>
                    <td className="py-3 px-4 font-mono text-xs">3–4 yrs</td>
                    <td className="py-3 px-4 text-slate-600">Master’s + Proposal</td>
                    <td className="py-3 px-4 text-slate-600">English or Chinese</td>
                    <td className="py-3 px-4 text-bera-pine font-semibold">Full CSC &amp; Stipend Routes</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-bold text-bera-pineDark">Foundation / Language</td>
                    <td className="py-3 px-4 font-mono text-xs">0.5–1 yr</td>
                    <td className="py-3 px-4 text-slate-600">SSCE / O-Levels / Bac</td>
                    <td className="py-3 px-4 text-slate-600">Chinese / Bilingual</td>
                    <td className="py-3 px-4 text-bera-terracotta font-semibold">Pathway Progression</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Two-Column Curriculum Directory on Desktop, Full-Width Bands on Mobile */}
        <section className="py-0 sm:py-10 max-w-7xl mx-auto px-0 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Sticky Left Index Rail (Desktop) */}
            <aside className="hidden lg:block lg:col-span-3 lg:sticky lg:top-28 space-y-4">
              <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-soft space-y-3">
                <span className="text-[11px] font-bold uppercase tracking-widest text-bera-pine block">
                  Curriculum Index
                </span>
                <nav className="space-y-1.5 text-xs font-semibold">
                  <a href="#bachelor" className="block py-1.5 px-2.5 rounded-lg hover:bg-bera-cream text-bera-pineDark transition-colors">
                    01 &middot; Bachelor’s &amp; MBBS (4–6 yrs)
                  </a>
                  <a href="#master" className="block py-1.5 px-2.5 rounded-lg hover:bg-bera-cream text-bera-pineDark transition-colors">
                    02 &middot; Master’s Degree (2–3 yrs)
                  </a>
                  <a href="#phd" className="block py-1.5 px-2.5 rounded-lg hover:bg-bera-cream text-bera-pineDark transition-colors">
                    03 &middot; PhD Research (3–4 yrs)
                  </a>
                  <a href="#foundation" className="block py-1.5 px-2.5 rounded-lg hover:bg-bera-cream text-bera-pineDark transition-colors">
                    04 &middot; Foundation / Pre-Uni (1 yr)
                  </a>
                  <a href="#language" className="block py-1.5 px-2.5 rounded-lg hover:bg-bera-cream text-bera-pineDark transition-colors">
                    05 &middot; Chinese Language &amp; HSK
                  </a>
                  <a href="#pathways" className="block py-1.5 px-2.5 rounded-lg hover:bg-bera-cream text-bera-pineDark transition-colors">
                    06 &middot; March &rarr; September Route
                  </a>
                </nav>
              </div>

              <div className="bg-bera-pine text-white rounded-2xl p-5 space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-widest text-amber-200 block">
                  Need Shortlisting?
                </span>
                <p className="text-xs text-white/85 leading-relaxed">
                  Share your WAEC/NECO, A-Levels, Baccalauréat, or Degree grades for realistic major and scholarship matching.
                </p>
                <Link
                  href="/contact"
                  className="block w-full py-2.5 rounded-full bg-bera-terracotta hover:bg-bera-terracottaDark text-white text-xs font-bold text-center transition-colors"
                >
                  Request Shortlist
                </Link>
              </div>
            </aside>

            {/* Right Main Curriculum Dossiers */}
            <div className="lg:col-span-9 space-y-0 sm:space-y-10">
              {/* 1. BACHELOR'S */}
              <div id="bachelor" className="scroll-mt-28 bg-white rounded-none sm:rounded-3xl px-4 py-8 sm:p-9 border-b sm:border border-slate-200 sm:shadow-soft space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-widest text-bera-terracotta block">
                      01 &middot; Undergraduate Degree (4–6 Years)
                    </span>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-bera-pineDark mt-0.5">
                      Bachelor’s Degree in China
                    </h3>
                  </div>
                  <Link
                    href="/contact"
                    className="px-5 py-2.5 rounded-full bg-bera-terracotta hover:bg-bera-terracottaDark text-white text-xs font-bold transition-colors inline-flex items-center gap-1.5 self-start sm:self-auto"
                  >
                    <span>Ask about Bachelor’s</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>

                <div className="grid sm:grid-cols-2 gap-x-8 gap-y-5">
                  {bachelorAreas.map((area) => {
                    const Icon = area.icon;
                    return (
                      <div key={area.title} className="pb-4 border-b border-slate-200 flex items-start gap-3.5">
                        <div className="w-9 h-9 rounded-lg bg-bera-sageSoft text-bera-pine flex items-center justify-center shrink-0 mt-0.5">
                          <Icon size={17} />
                        </div>
                        <div>
                          <h4 className="font-bold text-base text-bera-pineDark">{area.title}</h4>
                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-1">{area.subjects}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="p-4 rounded-xl bg-[#FDF1ED] border border-[#CA522F]/25 text-xs text-bera-pineDark flex items-start gap-2.5">
                  <AlertCircle size={16} className="text-bera-terracotta shrink-0 mt-0.5" />
                  <span>
                    Use these fields as a starting point for your shortlist. Teaching language, entry requirements and availability must be checked for the specific programme and intake.
                  </span>
                </div>
              </div>

              {/* 2. MASTER'S */}
              <div id="master" className="scroll-mt-28 bg-white rounded-none sm:rounded-3xl px-4 py-8 sm:p-9 border-b sm:border border-slate-200 sm:shadow-soft space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-widest text-bera-pine block">
                      02 &middot; Postgraduate Degree (2–3 Years)
                    </span>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-bera-pineDark mt-0.5">
                      Master’s Degree in China
                    </h3>
                  </div>
                  <Link
                    href="/contact"
                    className="px-5 py-2.5 rounded-full bg-bera-pine hover:bg-bera-pineDark text-white text-xs font-bold transition-colors inline-flex items-center gap-1.5 self-start sm:self-auto"
                  >
                    <span>Ask about Master’s</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4">
                  {masterAreas.map((area) => (
                    <div key={area.title} className="pb-3.5 border-b border-slate-200">
                      <strong className="font-bold text-sm text-bera-pineDark block">{area.title}</strong>
                      <p className="text-xs text-slate-600 leading-relaxed mt-1">{area.desc}</p>
                    </div>
                  ))}
                </div>

                <p className="text-xs text-bera-sage font-medium">
                  Build your shortlist around your previous degree, academic results, career plans and programme prerequisites.
                </p>
              </div>

              {/* 3. PHD */}
              <div id="phd" className="scroll-mt-28 bg-white rounded-none sm:rounded-3xl px-4 py-8 sm:p-9 border-b sm:border border-slate-200 sm:shadow-soft space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-widest text-bera-sage block">
                      03 &middot; Doctoral Research (3–4 Years)
                    </span>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-bera-pineDark mt-0.5">
                      PhD Research Areas
                    </h3>
                  </div>
                  <Link
                    href="/contact"
                    className="px-5 py-2.5 rounded-full bg-bera-pineDark hover:bg-bera-pine text-white text-xs font-bold transition-colors inline-flex items-center gap-1.5 self-start sm:self-auto"
                  >
                    <span>Ask about PhD</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>

                <div className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
                  {phdAreas.map((area) => (
                    <div key={area.title} className="pb-3.5 border-b border-slate-200">
                      <strong className="font-bold text-sm text-bera-pineDark block">{area.title}</strong>
                      <p className="text-xs text-slate-600 leading-relaxed mt-1">{area.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
                  A research route should fit your previous degree, proposal and prospective supervisor. Funding depends on the institution, department, supervisor and admission year; a research area does not guarantee a scholarship.
                </div>
              </div>

              {/* 4. FOUNDATION */}
              <div id="foundation" className="scroll-mt-28 bg-white rounded-none sm:rounded-3xl px-4 py-8 sm:p-9 border-b sm:border border-slate-200 sm:shadow-soft space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-widest text-bera-terracotta block">
                      04 &middot; Bridge Pathway (1 Year)
                    </span>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-bera-pineDark mt-0.5">
                      Foundation / Pre-University
                    </h3>
                  </div>
                  <Link
                    href="/contact"
                    className="px-5 py-2.5 rounded-full bg-bera-terracotta hover:bg-bera-terracottaDark text-white text-xs font-bold transition-colors inline-flex items-center gap-1.5 self-start sm:self-auto"
                  >
                    <span>Ask about Foundation</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>

                <div className="divide-y divide-slate-200">
                  {foundationAreas.map((area) => (
                    <div key={area.title} className="py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                      <strong className="font-bold text-sm text-bera-pineDark sm:w-1/3 shrink-0">{area.title}</strong>
                      <p className="text-xs sm:text-sm text-slate-600 sm:w-2/3">{area.desc}</p>
                    </div>
                  ))}
                </div>

                <p className="text-xs text-bera-sage">
                  Foundation curricula vary by institution. Confirm qualification recognition and degree progression requirements before choosing a course.
                </p>
              </div>

              {/* 5. CHINESE LANGUAGE */}
              <div id="language" className="scroll-mt-28 bg-white rounded-none sm:rounded-3xl px-4 py-8 sm:p-9 border-b sm:border border-slate-200 sm:shadow-soft space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-widest text-bera-pine block">
                      05 &middot; Mandarin Language Pathways
                    </span>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-bera-pineDark mt-0.5">
                      Chinese Language Programmes
                    </h3>
                  </div>
                  <Link
                    href="/contact"
                    className="px-5 py-2.5 rounded-full bg-bera-pine hover:bg-bera-pineDark text-white text-xs font-bold transition-colors inline-flex items-center gap-1.5 self-start sm:self-auto"
                  >
                    <span>Ask about Mandarin</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  {languageTracks.map((track) => (
                    <div key={track.title} className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                      <strong className="font-bold text-sm text-bera-pineDark block">{track.title}</strong>
                      <p className="text-xs text-slate-600 leading-relaxed mt-1">{track.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 6. MARCH -> SEPTEMBER PATHWAYS */}
              <div id="pathways" className="scroll-mt-28 relative overflow-hidden bg-bera-pine text-white rounded-none sm:rounded-3xl px-4 py-8 sm:p-9 sm:shadow-card space-y-6">
                <div aria-hidden="true" className="absolute inset-0 bg-pattern-banner-contour pointer-events-none opacity-75" />
                <div className="relative z-10 space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/15 pb-5">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-widest text-amber-200 block">
                        06 &middot; March Preparation &rarr; September Enrolment
                      </span>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-white mt-0.5">
                        March Language &amp; Foundation to September Degree
                      </h3>
                    </div>
                    <Link
                      href="/contact"
                      className="px-5 py-2.5 rounded-full bg-bera-terracotta hover:bg-bera-terracottaDark text-white text-xs font-bold transition-colors inline-flex items-center gap-1.5 self-start sm:self-auto shrink-0"
                    >
                      <span>Plan Preparation Route</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="p-5 rounded-2xl bg-white/10 border border-white/15 space-y-1.5">
                      <span className="text-[11px] font-mono uppercase text-amber-200">Step 1 &middot; March Intake</span>
                      <h4 className="font-bold text-base text-white">Language or Foundation</h4>
                      <p className="text-xs text-white/80 leading-relaxed">
                        Start intensive Mandarin or pre-university preparation in the spring intake.
                      </p>
                    </div>
                    <div className="p-5 rounded-2xl bg-white/10 border border-white/15 space-y-1.5">
                      <span className="text-[11px] font-mono uppercase text-amber-200">Step 2 &middot; Spring–Summer</span>
                      <h4 className="font-bold text-base text-white">HSK &amp; Degree Filing</h4>
                      <p className="text-xs text-white/80 leading-relaxed">
                        Submit separate degree &amp; scholarship applications meeting institutional progression rules.
                      </p>
                    </div>
                    <div className="p-5 rounded-2xl bg-white/10 border border-white/15 space-y-1.5">
                      <span className="text-[11px] font-mono uppercase text-emerald-200">Step 3 &middot; September Intake</span>
                      <h4 className="font-bold text-base text-white">Degree Enrolment</h4>
                      <p className="text-xs text-white/80 leading-relaxed">
                        Transition into your Bachelor’s or Master’s degree upon formal offer acceptance.
                      </p>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-white/10 border border-white/15 text-xs text-white/90">
                    <strong className="text-amber-200">BUILD YOUR PLAN:</strong> Share your completed qualification, preferred degree and target teaching language. For post-SSCE, O-Level, or technical diploma applicants, confirm whether the foundation qualification qualifies for your intended degree before enrolling.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Tuition CTA Badge Card (Inset Rounded Card on Mobile & Desktop) */}
        <section className="py-8 sm:py-16 sm:pt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden bg-bera-pineDark text-white rounded-3xl p-7 sm:p-12 text-center shadow-card-dark border border-[#102A5C]">
            <div aria-hidden="true" className="absolute inset-0 bg-pattern-banner-contour pointer-events-none opacity-80" />
            <div className="relative z-10 max-w-2xl mx-auto space-y-4">
              <span className="text-[11px] font-bold uppercase tracking-widest text-amber-200 block">
                Tuition Planning
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Explore Tuition Fees in China
              </h3>
              <p className="text-white/80 text-sm sm:text-base leading-relaxed">
                Teaching language, availability and entry requirements vary by university and intake. Compare approximate tuition rates in RMB across Bachelor’s, Master’s and MBBS routes.
              </p>
              <div className="pt-3 flex flex-col sm:flex-row justify-center gap-3">
                <Link
                  href="/universities#tuition"
                  className="px-8 py-3.5 rounded-full bg-bera-terracotta hover:bg-bera-terracottaDark text-white font-bold text-xs sm:text-sm transition-colors inline-flex items-center justify-center gap-2 shadow-glow-pink"
                >
                  <span>View Approximate Tuition</span>
                  <ArrowRight size={15} />
                </Link>
                <Link
                  href="/contact"
                  className="px-8 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm transition-colors inline-flex items-center justify-center gap-2 border border-white/15"
                >
                  <span>Book Consultation</span>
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
