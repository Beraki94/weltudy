import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Study in China Blog for Nigerian Students 2026-2027 | Weltudy',
  description:
    'In-depth China admissions playbooks written for Nigerian students first — and welcoming West African & international applicants. WAEC/NECO entry routes, CSC scholarships, CSCA WAT schedules, Abuja/Lagos X1 visas, MBBS, and RMB-to-NGN budgeting.',
  keywords: [
    'study in China from Nigeria blog',
    'China university admission guide Nigeria',
    'CSC scholarship for Nigerian students',
    'CSCA exam syllabus Nigeria WAT',
    'China student visa Abuja Lagos guide',
    'MBBS in China for Nigerian students',
    'cost of living in China in Naira NGN',
    'study in China from West Africa',
  ],
  alternates: {
    canonical: '/blogs',
  },
  openGraph: {
    title: 'China Study Journal for Nigerian & African Students | weltudy.com',
    description:
      'Step-by-step admissions guidance on Chinese scholarships, CSCA exam strategy, X1 visa files, and degree selection for Nigerian and African applicants.',
    url: 'https://weltudy.com/blogs',
    siteName: 'Weltudy',
    images: [
      {
        url: '/blogImage/01-study-in-china-from-nigeria-roadmap.jpg',
        width: 1200,
        height: 630,
        alt: 'Study in China Roadmap for Nigerian and African Students — Weltudy Journal',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'China Study Journal & Guides | weltudy.com',
    description:
      'Admissions checklists, scholarship instructions, and visa walkthroughs for Nigerian and African students applying to China.',
    images: ['/blogImage/01-study-in-china-from-nigeria-roadmap.jpg'],
  },
};

export default function BlogsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

