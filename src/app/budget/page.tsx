import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import BudgetPlanner from '@/components/BudgetPlanner';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'China Study Budget Calculator (RMB & Naira NGN) | Weltudy',
  description:
    'Estimate first-year tuition, campus dormitory rent, meals, insurance, residence permits, and visa expenses in RMB and Nigerian Naira (NGN) with Weltudy’s student budget planner.',
  keywords: [
    'cost of studying in China from Nigeria',
    'China student living expenses RMB NGN Naira',
    'Chinese university tuition fees Naira',
    'campus dormitory cost China',
    'monthly student budget in China Africa',
  ],
  alternates: {
    canonical: '/budget',
  },
  openGraph: {
    title: 'China Study Budget Calculator (RMB & Naira NGN) | Weltudy',
    description:
      'Plan university tuition, hostel housing, meals, and pre-departure travel expenses transparently with weltudy.com.',
    url: 'https://weltudy.com/budget',
    siteName: 'Weltudy',
    images: [
      {
        url: '/blogImage/12-study-in-china-cost-from-nigeria.jpg',
        width: 1200,
        height: 630,
        alt: 'Cost of Studying in China in RMB and Naira — Weltudy',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cost of Studying in China Calculator (RMB & NGN) | Weltudy',
    description:
      'Model annual tuition, campus dormitories, and living expenses in RMB and Naira.',
    images: ['/blogImage/12-study-in-china-cost-from-nigeria.jpg'],
  },
};

export default function BudgetPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-white sm:bg-bera-cream">
        <PageHeader
          variant="workspace"
          eyebrow="Financial Planning Workbench"
          title="Student Budget Planner"
          description="Model annual tuition, campus dormitory, setup fees, and living costs in RMB and Nigerian Naira (NGN) before applying from Nigeria or West Africa."
          breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Budget Planner' }]}
        >
          <div className="flex justify-center">
            <Link
              href="/universities#tuition"
              className="px-6 py-2.5 rounded-full bg-bera-terracotta hover:bg-bera-terracottaDark text-white text-xs sm:text-sm font-bold transition-colors inline-flex items-center gap-2 shadow-glow-pink"
            >
              <span>View Tuition by University</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </PageHeader>

        <section className="py-0 sm:py-12 max-w-7xl mx-auto px-0 sm:px-6 lg:px-8">
          <BudgetPlanner />
        </section>
      </main>
      <Footer />
    </>
  );
}
