import type { Metadata } from 'next';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import GlobalNetwork from '@/components/GlobalNetwork';
import Destinations from '@/components/Destinations';
import StudentTestimonials from '@/components/StudentTestimonials';
import AdmissionWorkflow from '@/components/AdmissionWorkflow';
import Fields from '@/components/Fields';
import PreFooterCta from '@/components/PreFooterCta';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';

export const metadata: Metadata = {
  title: 'Study in China from Nigeria | Chinese University Admissions & Scholarships 2026-2027 | Weltudy',
  description:
    'Apply to accredited Chinese universities from Nigeria with weltudy.com — also welcoming West African and international students. Structured guidance for CSC & provincial scholarships, English-taught Bachelor’s, Master’s, MBBS, Harbin language pathways, CSCA prep, and Abuja/Lagos X1 visa filing.',
  keywords: [
    'study in China from Nigeria',
    'China university admission Nigeria 2026',
    'CSC scholarship for Nigerian students',
    'China student visa JW202 Abuja Lagos',
    'MBBS in China for Nigerian students',
    'English taught bachelor degree in China Nigeria',
    'study in China without IELTS Nigeria',
    'Chinese university tuition waiver Nigeria',
    'study in China from West Africa',
    'weltudy.com Nigeria China admissions',
  ],
  alternates: {
    canonical: 'https://weltudy.com',
  },
  openGraph: {
    title: 'Study in China from Nigeria | Chinese University Admissions | Weltudy',
    description:
      'Discover Chinese university admissions, merit scholarships, English-medium degree routes, language pathways, and student visa guidance from Nigeria — also open to West African and African candidates.',
    url: 'https://weltudy.com',
    siteName: 'Weltudy',
    images: [
      {
        url: '/homeImage/weltudy-home-banner.jpg',
        width: 1200,
        height: 630,
        alt: 'Weltudy — Study in China from Nigeria',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Study in China from Nigeria | weltudy.com',
    description:
      'Admissions counseling, CSC scholarships, degree shortlisting, and visa preparation for Nigerian, West African, and international students.',
    images: ['/homeImage/weltudy-home-banner.jpg'],
  },
};

const homeFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Can Nigerian and African students study in China without IELTS?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Many Chinese universities accept an official English Proficiency Letter from your secondary school or university alongside strong WAEC, NECO, A-Level, or Bachelor’s English grades for English-taught programs.',
      },
    },
    {
      '@type': 'Question',
      name: 'How do Nigerian students apply for Chinese Government (CSC) and university scholarships?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Applicants apply via Type A bilateral diplomatic nominations or Type B direct university portals depending on the degree level. Weltudy reviews academic transcripts, statement of purpose drafts, and target university deadlines before submission.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the Harbin Pathway Program featured on weltudy.com?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The Harbin Pathway Program lets admitted candidates begin with a spring Mandarin foundation semester in March to prepare for September Bachelor’s or Master’s degree entry with scholarship assessment tiers.',
      },
    },
    {
      '@type': 'Question',
      name: 'What documents are required for a China Student Visa (X1/X2) in Nigeria?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Core documents include an international passport valid for at least 6 months, official Admission Notice, JW202/JW201 form, Foreigner Physical Examination Record, police character certificate, and authenticated WAEC/NECO or degree credentials.',
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      <JsonLd data={homeFaqSchema} />
      <Header />
      <main>
        <Hero />
        <Features />
        <AdmissionWorkflow />
        <Destinations />
        <Fields />
        <GlobalNetwork />
        <StudentTestimonials />
        <PreFooterCta />
      </main>
      <Footer />
    </>
  );
}
