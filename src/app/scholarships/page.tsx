import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'China Scholarships for Nigerian Students 2026–2027 (CSC Type A & B) | Weltudy',
  description:
    'Scholarship guide focused on Nigerian applicants first — and open to West African & international students: CSC Type A & Type B, provincial grants, and university merit tuition waivers.',
  keywords: [
    'China scholarship for Nigerian students',
    'CSC scholarship 2026 Nigeria',
    'CSC Type A Type B China Africa',
    'full scholarship in China from Nigeria',
    'Chinese provincial government scholarship',
    'tuition fee waiver Chinese universities Nigeria',
    'study in China scholarship Africa',
  ],
  alternates: {
    canonical: '/scholarships',
  },
  openGraph: {
    title: 'China Scholarships for Nigerian & African Students 2026-2027 | Weltudy',
    description:
      'Compare CSC bilateral and university routes, provincial funding, and institutional tuition waivers for Bachelor’s, Master’s, and PhD applicants.',
    url: 'https://weltudy.com/scholarships',
    siteName: 'Weltudy',
    images: [
      {
        url: '/blogImage/13-csc-scholarship-for-nigerian-students.jpg',
        width: 1200,
        height: 630,
        alt: 'China Scholarships for Nigerian & African Students — Weltudy',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'China Scholarships for Nigeria & Africa | weltudy.com',
    description:
      'Navigate CSC Type A & B scholarships, provincial awards, and university tuition waivers for China.',
    images: ['/blogImage/13-csc-scholarship-for-nigerian-students.jpg'],
  },
};

export default function ScholarshipsPage() {
  const scholarshipTypes = [
    {
      title: "Government Scholarship Routes",
      badge: "National Level Funding",
      color: "bg-brand-pink",
      textColor: "text-brand-pink",
      desc: "Administered through bilateral channels and official university nominations. Funding coverage, degree eligibility, and quota allocations depend on academic standing and official intake guidelines.",
      link: "/contact",
      linkText: "Check Eligibility"
    },
    {
      title: "Provincial & Municipal Awards",
      badge: "Regional Opportunities",
      color: "bg-brand-green",
      textColor: "text-brand-green",
      desc: "Established by regional education authorities across major academic hubs. Awards vary by province and host institution to support qualified international scholars with tuition and living contributions.",
      link: "/contact",
      linkText: "Explore Regional Options"
    },
    {
      title: "University Merit Scholarships",
      badge: "Institutional Awards",
      color: "bg-brand-purple",
      textColor: "text-brand-purple",
      desc: "Funded directly by individual Chinese universities to attract high-achieving international scholars. Commonly structured as full or partial tuition fee waivers based on academic merit.",
      link: "/contact",
      linkText: "Explore University Options"
    },
  ];

  const steps = [
    {
      num: "1",
      title: "Check the programme",
      desc: "Review the required academic benchmark (WAEC/NECO credits, A-Levels, Baccalauréat, or Bachelor’s CGPA), language proof (MOI certificate, IELTS, or HSK), and entrance test (such as CSCA).",
    },
    {
      num: "2",
      title: "Prepare Your Documents",
      desc: "Gather all required documents according to the university’s and scholarship authority’s requirements, including academic transcripts, a Foreigner Physical Examination Form, a police clearance certificate, proof of financial support, and a study plan.",
    },
    {
      num: "3",
      title: "Submit and follow up",
      desc: "Use the official institutional portal or designated channel. Monitor portal messages and reply promptly to admission officer requests during document screening and interview rounds.",
    },
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white sm:bg-bera-cream">
        <PageHeader
          variant="hero"
          eyebrow="Funding &amp; Awards"
          title="Scholarships to Study in China"
          description="Explore funding alongside your university choice from Nigeria first — and across West Africa and Africa. Compare national, provincial, and merit awards before applying."
          breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Scholarships' }]}
        />

        {/* Scholarship Coverage Comparison Matrix (Full-Width Mobile, Rounded White Card Desktop) */}
        <section className="pt-0 sm:pt-10 pb-0 sm:pb-4 max-w-7xl mx-auto px-0 sm:px-6 lg:px-8">
          <div className="bg-bera-ivory rounded-none sm:rounded-3xl px-4 py-8 sm:p-8 border-b sm:border border-bera-sand sm:shadow-soft">
            <span className="text-[11px] font-bold uppercase tracking-widest text-bera-pine block mb-1">
              Coverage Matrix
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-bera-pineDark mb-4">
              How Scholarship Tiers Compare
            </h2>
            <div className="overflow-x-auto rounded-2xl border border-bera-sand">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-bera-cream border-b border-bera-sand text-[11px] font-bold uppercase tracking-wider text-bera-sage">
                  <tr>
                    <th className="py-3 px-4">Award Category</th>
                    <th className="py-3 px-4">Tuition Coverage</th>
                    <th className="py-3 px-4">Accommodation</th>
                    <th className="py-3 px-4">Living Stipend</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-bera-sand/70 bg-bera-ivory">
                  <tr>
                    <td className="py-3 px-4 font-bold text-bera-pineDark">Government (CSC Type A/B)</td>
                    <td className="py-3 px-4 text-bera-pine font-semibold">Full Waiver (Selected)</td>
                    <td className="py-3 px-4 text-bera-pineDark/75">Dorm / Subsidy</td>
                    <td className="py-3 px-4 text-bera-pineDark/75">Monthly Stipend (Varies by degree)</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-bold text-bera-pineDark">Provincial / Municipal</td>
                    <td className="py-3 px-4 text-bera-pine font-semibold">Full or Partial Waiver</td>
                    <td className="py-3 px-4 text-bera-pineDark/75">Varies by province</td>
                    <td className="py-3 px-4 text-bera-pineDark/75">Annual or partial grant</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-bold text-bera-pineDark">University Merit / Presidential</td>
                    <td className="py-3 px-4 text-bera-terracotta font-semibold">25% – 100% Tuition Waiver</td>
                    <td className="py-3 px-4 text-bera-pineDark/75">Usually self-paid</td>
                    <td className="py-3 px-4 text-bera-pineDark/75">Grade-based renewal</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 4 Pillars Section */}
        <section className="py-8 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-bera-ivory rounded-2xl p-6 border border-bera-sand shadow-soft flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-bera-terracotta block mb-2">
                  Choose Your Route
                </span>
                <h3 className="text-base sm:text-lg font-bold text-bera-pineDark mb-2">
                  Find the right funding route.
                </h3>
                <p className="text-sm text-bera-pineDark/75 leading-relaxed">
                  Look into government, university and local funding options. Check which route accepts your nationality, academic background and proposed study level.
                </p>
              </div>
            </div>

            <div className="bg-bera-ivory rounded-2xl p-6 border border-bera-sand shadow-soft flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-bera-pine block mb-2">
                  Understand the Offer
                </span>
                <h3 className="text-base sm:text-lg font-bold text-bera-pineDark mb-2">
                  Know what the award covers.
                </h3>
                <p className="text-sm text-bera-pineDark/75 leading-relaxed">
                  Check tuition, accommodation, insurance and living support separately. Confirm the funding period, renewal conditions and any costs you will need to pay.
                </p>
              </div>
            </div>

            <div className="bg-bera-ivory rounded-2xl p-6 border border-bera-sand shadow-soft flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-bera-sage block mb-2">
                  Prepare Your Application
                </span>
                <h3 className="text-base sm:text-lg font-bold text-bera-pineDark mb-2">
                  Build a complete application.
                </h3>
                <p className="text-sm text-bera-pineDark/75 leading-relaxed">
                  Follow the current award notice. Prepare your academic records, language evidence, study plan and any other required documents.
                </p>
              </div>
              <Link
                href="/checklist"
                className="mt-4 pt-3 border-t border-bera-sand text-xs font-bold text-bera-pine hover:text-bera-terracotta inline-flex items-center gap-1"
              >
                <span>Open document checklist</span>
                <ArrowRight size={13} />
              </Link>
            </div>

            <div className="bg-bera-pine text-bera-ivory rounded-2xl p-6 shadow-card flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-amber-200 block mb-2">
                  Discuss Your Options
                </span>
                <h3 className="text-base sm:text-lg font-bold text-white mb-2">
                  Get tailored guidance.
                </h3>
                <p className="text-sm text-bera-cream/80 leading-relaxed">
                  Share your results, preferred subject and target intake. Scholarship decisions are made solely by the awarding institution or authority.
                </p>
              </div>
              <Link
                href="/contact"
                className="mt-4 pt-3 border-t border-white/15 text-xs font-bold text-amber-200 hover:text-white inline-flex items-center gap-1"
              >
                <span>Book a free consultation</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </section>

        {/* Major Funding Categories */}
        <section className="py-14 bg-bera-ivory border-y border-bera-sand">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-10 text-center max-w-3xl mx-auto">
              <span className="text-[11px] font-bold uppercase tracking-widest text-bera-terracotta block mb-1">
                Scholarship Tiers
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-bera-pineDark tracking-tight">
                Major Scholarship Categories in China
              </h2>
              <p className="text-sm sm:text-base text-bera-pineDark/75 mt-2">
                Explore the difference between full stipends, government tuition waivers, and institutional awards.
              </p>
            </div>

            <div className="divide-y divide-bera-sand border-y border-bera-sand">
              {scholarshipTypes.map((type, idx) => (
                <div
                  key={idx}
                  className="py-7 sm:py-8 grid md:grid-cols-12 gap-4 md:gap-8 items-center group"
                >
                  <div className="md:col-span-4 space-y-2">
                    <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-bera-terracotta">
                      0{idx + 1} &middot; {type.badge}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-bera-pineDark group-hover:text-bera-terracotta transition-colors">
                      {type.title}
                    </h3>
                  </div>

                  <p className="md:col-span-6 text-sm text-bera-pineDark/75 leading-relaxed">
                    {type.desc}
                  </p>

                  <div className="md:col-span-2 md:text-right">
                    <Link
                      href={type.link}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-bera-terracotta hover:text-bera-pineDark transition-colors"
                    >
                      <span>{type.linkText}</span>
                      <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3-Step Admissions Framework */}
        <section className="py-14 bg-bera-cream bg-pattern-section-dots">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <span className="text-[11px] font-bold uppercase tracking-widest text-bera-pine block mb-1">
                Admissions Process
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-bera-pineDark tracking-tight">
                Prepare Your University Application
              </h2>
              <p className="text-bera-pineDark/75 text-sm sm:text-base mt-2">
                Start with your preferred programme, academic results, and target intake.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {steps.map((st) => (
                <div key={st.num} className="p-6 sm:p-8 rounded-2xl bg-bera-ivory border border-bera-sand space-y-3">
                  <div className="w-9 h-9 rounded-full bg-bera-terracotta text-white font-mono font-bold flex items-center justify-center text-xs">
                    0{st.num}
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-bera-pineDark">{st.title}</h3>
                  <p className="text-sm text-bera-pineDark/75 leading-relaxed">
                    {st.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Checklist CTA Banner */}
            <div className="relative overflow-hidden mt-10 p-6 sm:p-8 rounded-2xl bg-bera-pine text-bera-ivory flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
              <div aria-hidden="true" className="absolute inset-0 bg-pattern-banner-contour pointer-events-none opacity-75" />
              <div className="relative z-10">
                <h4 className="text-base sm:text-lg font-bold text-white">Need the Full Application Document Checklist?</h4>
                <p className="text-xs sm:text-sm text-bera-cream/80 mt-1">
                  Download or complete the interactive checklist for passports, transcripts, and medical forms.
                </p>
              </div>
              <Link
                href="/checklist"
                className="relative z-10 px-6 py-3 rounded-full bg-bera-terracotta hover:bg-bera-terracottaDark text-white font-bold text-xs sm:text-sm transition-colors inline-flex items-center gap-2 shrink-0"
              >
                <span>View Full Document Checklist</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
