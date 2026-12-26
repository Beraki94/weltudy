import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import InteractiveChecklist from '@/components/InteractiveChecklist';

export const metadata: Metadata = {
  title: 'China University Document Checklist for Nigerian & African Students | Weltudy',
  description:
    'Interactive document checklist for Nigerian and African students applying to China: passport validity, WAEC/NECO/Baccalauréat transcripts, study plans, recommendation letters, Foreigner Physical Form, and police clearance.',
  keywords: [
    'China university document checklist Nigeria',
    'documents required to study in China from Nigeria',
    'notarized WAEC certificate Chinese university',
    'foreign physical examination form China',
    'police character certificate China visa Nigeria',
  ],
  alternates: {
    canonical: '/checklist',
  },
  openGraph: {
    title: 'China University Document Checklist for Nigeria & Africa | Weltudy',
    description:
      'Prepare every required academic, medical, and financial document before submitting your Chinese university portal file.',
    url: 'https://weltudy.com/checklist',
    siteName: 'Weltudy',
    images: [
      {
        url: '/blogImage/17-china-university-application-documents.jpg',
        width: 1200,
        height: 630,
        alt: 'China University Application Document Checklist — Weltudy',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Document Checklist for Chinese Universities | weltudy.com',
    description:
      'Track transcripts, translations, medical checks, and visa records for Chinese admissions.',
    images: ['/blogImage/17-china-university-application-documents.jpg'],
  },
};

export default function ChecklistPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-white sm:bg-bera-cream">
        <PageHeader
          variant="workspace"
          eyebrow="Application Readiness"
          title="Student Application Documents"
          description="Prepare clear copies of the documents relevant to your study level. Tick items as you prepare them and print or save your readiness list."
          breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Document Checklist' }]}
        >
          <div className="flex justify-center">
            <Link
              href="/contact"
              className="px-6 py-2.5 rounded-full bg-bera-terracotta hover:bg-bera-terracottaDark text-white text-xs sm:text-sm font-bold transition-colors inline-block shadow-glow-pink"
            >
              Book Document Review &rarr;
            </Link>
          </div>
        </PageHeader>

        <section className="py-0 sm:py-12 max-w-5xl mx-auto px-0 sm:px-6 lg:px-8">
          <InteractiveChecklist />
        </section>
      </main>
      <Footer />
    </>
  );
}
