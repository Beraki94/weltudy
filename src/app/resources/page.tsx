import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import {
  FileCheck2,
  Calendar,
  BookOpen,
  DollarSign,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'China Study Guides, Calculators & Application Tools | Weltudy',
  description:
    'Free China admissions tools for Nigerian and African students: interactive RMB-to-NGN budget calculator, document checklist, CSCA syllabus guide, and application stage playbooks.',
  keywords: [
    'study in China student resources Nigeria',
    'China admission tools Africa',
    'Chinese university application checklist',
    'RMB to Naira tuition calculator',
  ],
  alternates: {
    canonical: '/resources',
  },
  openGraph: {
    title: 'China Study Resources & Application Tools | weltudy.com',
    description:
      'Use our calculators, document checklists, CSCA dates, and step-by-step admissions playbooks for Nigeria and Africa.',
    url: 'https://weltudy.com/resources',
    siteName: 'Weltudy',
    images: [
      {
        url: '/homeImage/weltudy-home-banner.jpg',
        width: 1200,
        height: 630,
        alt: 'Weltudy Student Resources and Toolkits',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Study in China Resources | weltudy.com',
    description:
      'Access calculators, document checklists, and visa guidelines for Nigerian and African students heading to China.',
    images: ['/homeImage/weltudy-home-banner.jpg'],
  },
};

export default function ResourcesPage() {
  const quickLinks = [
    {
      title: "Document Checklist & Downloads",
      desc: "Interactive application document checklist for passport, transcripts, and medical examination.",
      icon: FileCheck2,
      path: "/checklist",
      badge: "Application Tool",
      color: "text-brand-pink",
      bgColor: "bg-brand-pink/10"
    },
    {
      title: "CSCA Dates & Exam Information",
      desc: "Upcoming published examination dates, subject durations, multiple-choice format and preparation.",
      icon: Calendar,
      path: "/csca",
      badge: "Exam Notice",
      color: "text-brand-green",
      bgColor: "bg-brand-green/10"
    },
    {
      title: "RMB Student Budget Planner",
      desc: "Calculate your first-year estimate across tuition, accommodation, living, and registration expenses.",
      icon: DollarSign,
      path: "/budget",
      badge: "Interactive Calculator",
      color: "text-brand-purple",
      bgColor: "bg-brand-purple/10"
    },
    {
      title: "Blog & Student Guidance",
      desc: "Articles and roadmaps covering CSCA syllabus, MBBS requirements, scholarship criteria, and intake timelines.",
      icon: BookOpen,
      path: "/blogs",
      badge: "Blog & Guides",
      color: "text-brand-dark",
      bgColor: "bg-brand-dark/10"
    },
  ];

  const planCategories = [
    {
      category: "ADMISSIONS",
      title: "Application Steps",
      desc: "Understand the main steps before you apply. Match programmes, check prerequisites, and follow university instructions.",
      actionText: "Explore admissions",
      link: "/study-program",
      color: "bg-brand-pink"
    },
    {
      category: "FUNDING",
      title: "Scholarships & Waivers",
      desc: "Review funding types, CSC Type A/B awards, provincial grants, and the exact continuation conditions to check.",
      actionText: "Explore scholarships",
      link: "/scholarships",
      color: "bg-brand-green"
    },
    {
      category: "BUDGET",
      title: "Study Costs & Fees",
      desc: "Plan tuition, accommodation, and monthly living expenses across cities with indicative RMB estimates.",
      actionText: "Explore costs",
      link: "/budget",
      color: "bg-brand-purple"
    },
    {
      category: "ARRIVAL",
      title: "Visa and Arrival",
      desc: "Prepare your documents, understand X1 vs X2 visa categories, and resolve essential travel questions.",
      actionText: "Explore visa guidance",
      link: "/visa",
      color: "bg-brand-dark"
    },
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-bera-cream">
        <PageHeader
          variant="workspace"
          eyebrow="Student Resource Hub"
          title="Study in China Student Resources"
          description="Access application checklists, tuition planning tables, CSCA exam schedules, scholarship tiers, and budget calculators in one place."
          breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Resources' }]}
        />

        {/* Split Resource Library: Left = Interactive Tools Stack, Right = Stage Directory */}
        <section className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Essential Tools (Compact Action Rows) */}
            <div className="lg:col-span-5 space-y-5">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-bera-terracotta block mb-1">
                  Interactive Tools
                </span>
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-bera-pineDark">
                  Essential Student Workbenches
                </h2>
              </div>

              <div className="space-y-3">
                {quickLinks.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={idx}
                      href={item.path}
                      className="p-4 sm:p-5 rounded-2xl bg-bera-ivory border border-bera-sand hover:border-bera-pine transition-colors flex items-start gap-4 group"
                    >
                      <div className="w-11 h-11 rounded-xl bg-bera-sageSoft text-bera-pine group-hover:bg-bera-pine group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                        <Icon size={20} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <h3 className="font-bold text-base text-bera-pineDark group-hover:text-bera-terracotta transition-colors">
                            {item.title}
                          </h3>
                          <ArrowRight size={14} className="text-bera-sage group-hover:translate-x-1 transition-transform shrink-0" />
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Application Stage Index + Verification Policy */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-bera-pine block mb-1">
                  Plan Your Application
                </span>
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-bera-pineDark">
                  Browse Guides by Application Stage
                </h2>
              </div>

              <div className="bg-white rounded-3xl border border-slate-200 divide-y divide-slate-200 overflow-hidden shadow-soft">
                {planCategories.map((cat, idx) => (
                  <div
                    key={idx}
                    className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                  >
                    <div className="space-y-1 max-w-lg">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-bera-terracotta block">
                        0{idx + 1} &middot; {cat.category}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-bera-pineDark">
                        {cat.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {cat.desc}
                      </p>
                    </div>
                    <Link
                      href={cat.link}
                      className="px-4 py-2 rounded-full bg-slate-50 hover:bg-bera-pine hover:text-white text-bera-pineDark border border-slate-200 text-xs font-bold transition-colors inline-flex items-center gap-1.5 shrink-0 self-start sm:self-center"
                    >
                      <span>{cat.actionText}</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                ))}
              </div>

              {/* Verification Box */}
              <div className="p-6 rounded-2xl bg-[#EBF1FA] border border-[#102A5C]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-bera-pine text-white flex items-center justify-center shrink-0 mt-0.5">
                    <ShieldCheck size={19} />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-bera-pine block">
                      Editorial &amp; Data Policy
                    </span>
                    <h4 className="font-bold text-base text-bera-pineDark">
                      How We Check University Information
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed mt-0.5">
                      Our approach to university sources, intake dates, and indicative tuition ranges. Reviewed 12 October 2026.
                    </p>
                  </div>
                </div>
                <Link
                  href="/how-we-check"
                  className="px-5 py-2.5 rounded-full bg-bera-pine hover:bg-bera-pineDark text-white text-xs font-bold transition-colors shrink-0 text-center"
                >
                  Read Policy &rarr;
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Free Consultation Callout (Royal Navy + Diamond-Lattice Theme) */}
        <section className="pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden bg-bera-pine text-white rounded-3xl p-7 sm:p-12 text-center shadow-card-dark border border-[#102A5C]">
            <div aria-hidden="true" className="absolute inset-0 bg-pattern-banner-contour pointer-events-none opacity-75" />
            <div className="relative z-10 max-w-2xl mx-auto space-y-4">
              <span className="text-[11px] font-bold uppercase tracking-widest text-amber-200 block">
                Personalized Admission Review
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                Ready to Review Your Study Plans?
              </h3>
              <p className="text-white/80 text-sm sm:text-base leading-relaxed">
                Connect with our Nigeria admissions desk or China WhatsApp helpline (+86 130 6085 0167) for university shortlisting and document checks.
              </p>
              <div className="pt-3 flex flex-col sm:flex-row justify-center gap-3">
                <Link
                  href="/contact"
                  className="px-8 py-3.5 rounded-full bg-bera-terracotta hover:bg-bera-terracottaDark text-white font-bold text-sm transition-colors inline-flex items-center justify-center gap-2 shadow-glow-pink"
                >
                  <span>Book Free Consultation</span>
                  <ArrowRight size={16} />
                </Link>
                <Link
                  href="/blogs"
                  className="px-8 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-sm transition-colors inline-flex items-center justify-center gap-2 border border-white/15"
                >
                  <span>Explore Blog &amp; Guides</span>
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
