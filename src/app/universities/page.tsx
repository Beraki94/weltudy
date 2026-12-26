import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import UniversityDirectory from '@/components/UniversityDirectory';
import TuitionPlanningTables from '@/components/TuitionPlanningTables';
import { DollarSign, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Top Chinese Universities & Tuition Fees for Nigerian Students (2026–2027) | Weltudy',
  description:
    'Search 130+ accredited Chinese universities across Beijing, Shanghai, Nanjing, Harbin, and Guangzhou. Compare indicative tuition in RMB and Naira (NGN), English-taught Bachelor’s, Master’s, MBBS tracks, and merit awards.',
  keywords: [
    'Chinese universities for Nigerian students',
    'China university tuition fees Naira 2026',
    'English taught universities in China Africa',
    'study in Beijing Shanghai Nanjing Harbin Nigeria',
    'MBBS universities in China for Nigeria',
    'accredited Chinese university list Africa',
  ],
  alternates: {
    canonical: '/universities',
  },
  openGraph: {
    title: 'Top Chinese Universities & Tuition Fees for Nigeria & Africa | Weltudy',
    description:
      'Filter 130+ Chinese universities by province and compare RMB and NGN tuition ranges, study levels, and scholarship routes.',
    url: 'https://weltudy.com/universities',
    siteName: 'Weltudy',
    images: [
      {
        url: '/homeImage/01-Beihang-University-Campus.jpg',
        width: 1200,
        height: 630,
        alt: 'Chinese University Campuses — Weltudy Directory',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Top Chinese Universities & Tuition Fees | weltudy.com',
    description:
      'Explore 130+ Chinese universities by province with annual tuition planning ranges in RMB.',
    images: ['/homeImage/01-Beihang-University-Campus.jpg'],
  },
};

export default function UniversitiesPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-bera-cream">
        <PageHeader
          variant="workspace"
          eyebrow="Universities in China"
          title="Choosing a University in China"
          description="Filter 130+ institutions by province and city, switch between card and table views, and compare indicative RMB tuition below."
          breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Universities' }]}
        >
          <div className="flex justify-center">
            <a
              href="#tuition"
              className="px-6 py-2.5 rounded-full bg-bera-terracotta hover:bg-bera-terracottaDark text-white font-bold text-xs sm:text-sm transition-colors inline-flex items-center gap-1.5 shadow-glow-pink"
            >
              <DollarSign size={14} />
              <span>Jump to Tuition Fees</span>
            </a>
          </div>
        </PageHeader>

        {/* Section 1: Split-Sidebar Universities Directory */}
        <section className="py-10 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <UniversityDirectory />
        </section>

        {/* Section 2: Annual Tuition Fees */}
        <section id="tuition" className="py-12 sm:py-16 bg-bera-ivory border-t border-bera-sand scroll-mt-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-bera-terracotta block mb-1">
                Tuition Planning
              </span>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-bera-pineDark tracking-tight">
                University Tuition Fees in China
              </h2>
              <p className="text-sm sm:text-base text-bera-pineDark/75 font-medium mt-2 leading-relaxed max-w-3xl">
                Explore approximate annual tuition ranges by university and subject to plan your budget. These are <strong>indicative planning estimates</strong>, not confirmed current university fees.
              </p>
              <p className="text-xs text-bera-sage mt-1 font-medium">
                These subjects are research interests, not confirmed offers. A planning estimate does not establish programme availability or a scholarship.
              </p>
            </div>

            <TuitionPlanningTables />
          </div>
        </section>

        {/* Consultation Call to Action */}
        <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden bg-bera-pine text-bera-ivory rounded-3xl p-7 sm:p-12 text-center shadow-card border border-bera-pineDark">
            <div aria-hidden="true" className="absolute inset-0 bg-pattern-banner-contour pointer-events-none opacity-80" />
            <div className="relative z-10 max-w-2xl mx-auto space-y-4">
              <span className="text-[11px] font-bold uppercase tracking-widest text-amber-200 block">
                Free Admissions Assessment
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                Need Help Shortlisting Universities?
              </h3>
              <p className="text-bera-cream/85 text-sm sm:text-base leading-relaxed">
                Our Nigeria-focused advisors review your WAEC/NECO, A-Levels, Baccalauréat, or Bachelor’s grades, preferred major, and target intake (March or September) to shortlist 3–5 matching universities.
              </p>
              <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
                <Link
                  href="/contact"
                  className="px-7 py-3.5 rounded-full bg-bera-terracotta hover:bg-bera-terracottaDark text-white font-bold text-sm transition-all inline-flex items-center justify-center gap-2"
                >
                  <span>Request Free University Shortlist</span>
                  <ArrowRight size={16} />
                </Link>
                <a
                  href="https://wa.me/8613060850167"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-7 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-sm transition-all inline-flex items-center justify-center gap-2 border border-white/20"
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
