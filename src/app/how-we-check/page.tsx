import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import {
  Building2,
  BookOpen,
  Calendar,
  AlertCircle,
  Mail,
  Phone,
  MessageSquare,
  MapPin,
  ArrowRight
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'How We Check University Information | Weltudy',
  description: 'Our approach to university sources, programme information, intake dates, corrections and independent education guidance.',
  keywords: [
    'Weltudy university verification',
    'Chinese university information Nigeria Africa',
    'verified China admissions advisory Nigeria',
  ],
  alternates: {
    canonical: '/how-we-check',
  },
  openGraph: {
    title: 'How We Check University Information | Weltudy',
    description: 'Our approach to verifying Chinese university sources, programme information, and intake dates for Nigerian and African students.',
    url: 'https://weltudy.com/how-we-check',
    siteName: 'Weltudy',
    locale: 'en_US',
    alternateLocale: ['en_NG', 'fr_FR'],
    type: 'website',
    images: [
      {
        url: '/homeImage/weltudy-home-banner.jpg',
        width: 1200,
        height: 630,
        alt: 'Weltudy — How We Check University Information',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How We Check University Information | Weltudy',
    description: 'Verification standards for Chinese university admissions and scholarship data.',
    images: ['/homeImage/weltudy-home-banner.jpg'],
  },
};

export default function HowWeCheckPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-white sm:bg-bera-cream">
        <PageHeader
          variant="workspace"
          eyebrow="Verification Policy"
          title="How We Check University Information"
          description="Our approach to university sources, programme information, intake dates, corrections, and independent education guidance."
          breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'How We Check Info' }]}
        />

        <section className="py-0 sm:py-12 max-w-4xl mx-auto px-0 sm:px-6 lg:px-8">
          <div className="bg-bera-ivory rounded-none sm:rounded-3xl px-4 py-8 sm:p-10 border-b sm:border border-bera-sand sm:shadow-soft space-y-8">
            
            {/* Section Tag */}
            <div className="border-b border-slate-100 pb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-pink block mb-1">
                INFORMATION REVIEW
              </span>
              <h2 className="text-xl sm:text-3xl font-extrabold text-brand-dark tracking-tight">
                Independent Education Guidance Standards
              </h2>
              <p className="text-sm text-slate-500 font-medium mt-1">
                Independent university data verification standards and student advisory scope.
              </p>
            </div>

            {/* 1. University and official sources */}
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-brand-pink/10 text-brand-pink flex items-center justify-center font-bold flex-shrink-0">
                  <Building2 size={16} />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-brand-dark">
                  University and Official Sources
                </h3>
              </div>
              <div className="pl-10 space-y-2">
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
                  The tuition table contains indicative planning ranges. They are not verified current university quotations.
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Visit the university’s official website to check the updated fee for your programme and intake.
                </p>
              </div>
            </div>

            {/* 2. Useful student guidance */}
            <div className="space-y-3 pt-4 border-t border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-brand-green/10 text-brand-green flex items-center justify-center font-bold flex-shrink-0">
                  <BookOpen size={16} />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-brand-dark">
                  Useful Student Guidance
                </h3>
              </div>
              <div className="pl-10 space-y-2">
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
                  Our blog articles and study guides explain how to compare study routes and prepare an application from Nigeria and across Africa. General subject lists are areas to explore, not an intake catalogue.
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  The university’s current notice determines eligibility, documents and programme availability.
                </p>
              </div>
            </div>

            {/* 3. Dates and updates */}
            <div className="space-y-3 pt-4 border-t border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-brand-purple/10 text-brand-purple flex items-center justify-center font-bold flex-shrink-0">
                  <Calendar size={16} />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-brand-dark">
                  Dates and Updates
                </h3>
              </div>
              <div className="pl-10 space-y-2">
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
                  The tuition page was updated and CSCA information was reviewed on <strong>12 October 2026</strong>.
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  A review date records when information was checked; it does not establish a later intake’s fees or admission rules.
                </p>
              </div>
            </div>

            {/* 4. Corrections */}
            <div className="space-y-3 pt-4 border-t border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold flex-shrink-0">
                  <AlertCircle size={16} />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-brand-dark">
                  Corrections
                </h3>
              </div>
              <div className="pl-10 space-y-2">
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
                  If you find a discrepancy, tell Weltudy the page title and share the relevant official notice with our team.
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  We will review the information before updating it.
                </p>
              </div>
            </div>

            {/* Contact Box */}
            <div className="pt-6 border-t border-bera-sand">
              <div className="p-6 rounded-2xl bg-bera-cream border border-bera-sand space-y-4">
                <h4 className="font-bold text-base sm:text-lg text-bera-pineDark">
                  Contact Weltudy
                </h4>
                <div className="grid sm:grid-cols-2 gap-3 text-xs sm:text-sm font-semibold text-bera-pineDark/80">
                  <div className="flex items-center gap-2">
                    <Phone size={15} className="text-bera-pine shrink-0" />
                    <span>Nigeria Hotline: <a href="tel:+2348164922655" className="hover:text-bera-terracotta">+234 0816 492 2655</a></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MessageSquare size={15} className="text-bera-pine shrink-0" />
                    <span>China Desk (WA &amp; WeChat): <a href="https://wa.me/8613060850167" target="_blank" rel="noopener noreferrer" className="hover:text-bera-pine">+86 130 6085 0167</a></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail size={15} className="text-bera-terracotta shrink-0" />
                    <span>Email: <a href="mailto:info@weltudy.com" className="hover:text-bera-terracotta">info@weltudy.com</a></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={15} className="text-bera-sage shrink-0" />
                    <span>Nigeria &amp; Africa Desk</span>
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <Link
                    href="/contact"
                    className="px-6 py-2.5 rounded-full bg-bera-terracotta text-white text-xs font-bold hover:bg-bera-terracottaDark transition-colors inline-flex items-center justify-center gap-1.5"
                  >
                    <span>Request Free Consultation</span>
                    <ArrowRight size={13} />
                  </Link>
                  <Link
                    href="/universities#tuition"
                    className="px-6 py-2.5 rounded-full bg-bera-ivory border border-bera-sand text-bera-pineDark text-xs font-bold hover:border-bera-pine transition-colors text-center"
                  >
                    View Indicative Tuition Planning Ranges
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
