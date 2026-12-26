import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import {
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'China Student Visa (X1 & X2) Guide from Nigeria | Abuja & Lagos | Weltudy',
  description:
    'Step-by-step China student visa guidance for Nigerian citizens (also covering West African & international applicants). Compare X1 (>180 days) vs X2 (≤180 days), JW201/JW202 forms, medical clearance, and Chinese Embassy Abuja / Consulate Lagos submission steps.',
  keywords: [
    'China student visa Nigeria',
    'China X1 visa requirements Abuja Lagos',
    'JW202 form China visa Nigeria',
    'JW201 visa application China',
    'Chinese Embassy Abuja student visa',
    'China study visa documents Africa',
  ],
  alternates: {
    canonical: '/visa',
  },
  openGraph: {
    title: 'China Student Visa (X1 & X2) Guide for Nigeria & Africa | weltudy.com',
    description:
      'Prepare your Chinese Embassy Abuja or Lagos Consulate study visa file: X1 and X2 categories, JW202 clearance, and physical exam checklist.',
    url: 'https://weltudy.com/visa',
    siteName: 'Weltudy',
    images: [
      {
        url: '/blogImage/18-china-student-visa-from-nigeria.jpg',
        width: 1200,
        height: 630,
        alt: 'China Student Visa Guide for Nigerian & African Students',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'China Student Visa Guide | weltudy.com',
    description:
      'Practical X1 and X2 China student visa filing guidance for Nigerian and African applicants.',
    images: ['/blogImage/18-china-student-visa-from-nigeria.jpg'],
  },
};

export default function VisaPage() {
  const visaCategories = [
    {
      category: "X1 Visa",
      title: "X1 Visa — Study Longer Than 180 Days",
      desc: "For students undertaking programmes lasting more than 180 days. Prepare your admission notice, JW201 or JW202 form, and other documents required for your application. After entering China, apply for a study residence permit within 30 days with guidance from your university.",
      badgeColor: "bg-[#CA522F] text-white"
    },
    {
      category: "X2 Visa",
      title: "X2 Visa — Study Up to 180 Days",
      desc: "For students undertaking programmes lasting no more than 180 days, including eligible short-term language and exchange courses. Confirm the required admission and supporting documents before applying, and follow the permitted stay shown on your issued visa.",
      badgeColor: "bg-[#102A5C] text-white"
    },
  ];

  const questionsToResolve = [
    {
      q: "Which documents should I check?",
      a: "Review the latest checklist for your study category with the Chinese Visa Application Service Center / Embassy in Abuja or the Consulate-General in Lagos (or the accredited China mission in your country). Ensure your passport has 6+ months validity (12+ months recommended for X1), along with your original Admission Notice, JW201/JW202/DQ form, police character clearance, and Foreigner Physical Examination Record."
    },
    {
      q: "What should I arrange with the university before departure?",
      a: "Confirm exact campus reporting dates, international dorm room reservation, arrival airport pickup contact, registration procedures, and any post-arrival local health check or residence permit fees (RMB 400–800)."
    },
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white sm:bg-bera-cream">
        <PageHeader
          variant="hero"
          eyebrow="Embassy & Arrival Protocol"
          title="China Student Visa Guidance"
          description="Understand X1 and X2 study visa categories and organize your documents for Chinese Embassy and Consulate submissions in Nigeria and across Africa."
          breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Visa Guide' }]}
        />

        {/* Categories Section (Full-Width Mobile, Rounded White Card Desktop) */}
        <section className="py-0 sm:py-12 max-w-7xl mx-auto px-0 sm:px-6 lg:px-8">
          <div className="bg-white rounded-none sm:rounded-3xl px-4 py-8 sm:p-10 border-b sm:border border-slate-200 sm:shadow-soft space-y-8">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-bera-terracotta block mb-1">
                Visa Categories
              </span>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-bera-pineDark tracking-tight">
                Student Visas for China
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed max-w-3xl">
                Follow the latest student visa requirements from the Chinese Embassy in Abuja, the Consulate-General in Lagos, or the authorized Chinese visa mission serving your country. Your visa category depends on the duration of your study programme.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {visaCategories.map((visa, idx) => (
                <div
                  key={idx}
                  className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 hover:border-bera-pine transition-colors space-y-3"
                >
                  <span className={`inline-block px-2.5 py-0.5 rounded-md text-xs font-bold ${visa.badgeColor}`}>
                    {visa.category}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-bera-pineDark">
                    {visa.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {visa.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-[#EBF1FA] border border-[#102A5C]/20 text-sm text-bera-pineDark flex items-start gap-3">
              <CheckCircle2 size={18} className="text-bera-pine shrink-0 mt-0.5" />
              <div>
                <strong className="block font-bold mb-0.5">Visa Application Support</strong>
                <span className="text-slate-700">
                  We help you understand the application steps and organise supporting documents according to the applicable requirements.
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Questions Before Departure (Full-Width Mobile, Rounded White Card Desktop) */}
        <section className="pb-0 sm:pb-10 max-w-7xl mx-auto px-0 sm:px-6 lg:px-8">
          <div className="bg-white rounded-none sm:rounded-3xl px-4 py-8 sm:p-10 border-b sm:border border-slate-200 sm:shadow-soft space-y-6">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-bera-pine block mb-1">
                Before Departure
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-bera-pineDark">
                Key Questions to Resolve
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {questionsToResolve.map((item, idx) => (
                <div key={idx} className="p-5 sm:p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                  <h4 className="font-bold text-sm sm:text-base text-bera-pineDark">{item.q}</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href="/checklist"
                className="w-full sm:w-auto px-6 py-3 rounded-full bg-bera-pine hover:bg-bera-pineDark text-white text-xs sm:text-sm font-bold transition-colors inline-flex items-center justify-center gap-2"
              >
                <span>Open Document Preparation Checklist</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>

        {/* Contact Banner */}
        <section className="py-8 sm:py-0 sm:pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden bg-bera-pine text-white rounded-3xl p-7 sm:p-12 text-center shadow-card-dark">
            <div aria-hidden="true" className="absolute inset-0 bg-pattern-banner-contour pointer-events-none opacity-75" />
            <div className="relative z-10 max-w-2xl mx-auto space-y-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                Have Questions About Your Visa Application?
              </h3>
              <p className="text-white/80 text-sm sm:text-base leading-relaxed">
                Contact our counselors or message us on WhatsApp for guidance on required documents and application steps.
              </p>
              <div className="pt-3 flex flex-col sm:flex-row justify-center gap-3">
                <Link
                  href="/contact"
                  className="px-8 py-3.5 rounded-full bg-bera-terracotta hover:bg-bera-terracottaDark text-white font-bold text-sm transition-colors inline-flex items-center justify-center gap-2 shadow-glow-pink"
                >
                  <span>Book Free Consultation</span>
                  <ArrowRight size={16} />
                </Link>
                <a
                  href="https://wa.me/8613060850167"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-sm transition-colors inline-flex items-center justify-center gap-2 border border-white/20"
                >
                  <span>WhatsApp (+86 130 6085 0167)</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
