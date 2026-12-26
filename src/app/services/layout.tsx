import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'China Admissions Advisory & Visa File Support | Weltudy Nigeria & Africa',
  description:
    'Structured application mentoring for Nigerian and African students targeting Chinese universities: university matching, CSC and merit scholarship preparation, document legalization checks, CSCA readiness, and X1/X2 visa filing.',
  keywords: [
    'China study advisory Nigeria',
    'Chinese university application support Africa',
    'CSC scholarship guidance Nigeria',
    'JW202 China visa support Abuja Lagos',
    'CSCA exam readiness coaching',
    'China student document authentication Nigeria',
  ],
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    title: 'China Admissions Advisory & Visa File Support | weltudy.com',
    description:
      'End-to-end admissions guidance, scholarship preparation, and X1 visa documentation mentoring for Nigerian and African applicants.',
    url: 'https://weltudy.com/services',
    siteName: 'Weltudy',
    images: [
      {
        url: '/homeImage/weltudy-home-banner.jpg',
        width: 1200,
        height: 630,
        alt: 'Weltudy China Admissions and Counseling Services',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Study in China Services | weltudy.com',
    description:
      'Transparent admissions support and application filing for Nigerian and African students applying to China.',
    images: ['/homeImage/weltudy-home-banner.jpg'],
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

