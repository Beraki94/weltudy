import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import PhotoSpace from '@/components/PhotoSpace';
import {
  Home,
  UtensilsCrossed,
  MessageCircle,
  Bus,
  HeartPulse,
  Scale,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Student Life in China for Nigerian Students | Campus, Dorms & Food | Weltudy',
  description:
    'Campus life in China for Nigerian students first — plus West African and international scholars: dormitories, halal and African/international food options, high-speed rail, WeChat Pay/Alipay setup, and RMB/Naira budgets.',
  keywords: [
    'student life in China for Nigerian students',
    'African students in China campus life',
    'halal food in Chinese universities',
    'international student dorms China',
    'WeChat Alipay for foreign students China',
  ],
  alternates: {
    canonical: '/student-life',
  },
  openGraph: {
    title: 'Student Life in China for Nigerian & African Students | Weltudy',
    description:
      'Guide to everyday university living in China: campus hostels, food budgets in RMB and Naira, safety, transit, and health coverage.',
    url: 'https://weltudy.com/student-life',
    siteName: 'Weltudy',
    images: [
      {
        url: '/studentpageImage/weltudy-student-life-banner.jpg',
        width: 1200,
        height: 630,
        alt: 'Student Life in China for Nigerian & African Students',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Student Life in China | weltudy.com',
    description:
      'Campus hostels, dining costs, transport, and pre-departure arrival steps for Nigerian and African students in China.',
    images: ['/studentpageImage/weltudy-student-life-banner.jpg'],
  },
};

export default function StudentLifePage() {
  const costCards = [
    {
      title: "Campus Accommodation",
      desc: "Annual international student dormitory fees typically range from RMB 3,000–8,000 (indicatively around ₦645,000–₦1,720,000), depending on city, single/double room tier, and facilities.",
      icon: Home,
      color: "text-brand-pink",
      bgColor: "bg-brand-pink/10",
    },
    {
      title: "Food and Dining",
      desc: "Plan roughly RMB 1,000–1,800 per month (indicatively ₦215,000–₦387,000) for campus canteens, Muslim/halal dining halls, and groceries depending on your city and habits.",
      icon: UtensilsCrossed,
      color: "text-brand-green",
      bgColor: "bg-brand-green/10",
    },
  ];

  const generalCards = [
    {
      title: "Language and Communication",
      desc: "Learn useful everyday Mandarin for shopping, dining and getting around. Get guidance on local SIM cards, campus Wi-Fi and commonly used apps such as WeChat and Alipay.",
      icon: MessageCircle,
      color: "text-brand-purple",
      bgColor: "bg-brand-purple/10",
    },
    {
      title: "Transport and City Life",
      desc: "Explore local buses, metro services and other transport options available near your campus. Plan your arrival journey and budget separately for daily travel.",
      icon: Bus,
      color: "text-brand-dark",
      bgColor: "bg-brand-dark/10",
    },
    {
      title: "Health and Wellbeing",
      desc: "Check your university’s medical insurance requirements, fees and coverage. Learn how to access campus clinics and nearby hospitals, and budget separately for any expenses insurance does not cover.",
      icon: HeartPulse,
      color: "text-rose-600",
      bgColor: "bg-rose-50",
    },
    {
      title: "Study and Campus Rules",
      desc: "Understand your university’s attendance, academic and accommodation rules. Consult the international student office about internship or part-time work requirements before making arrangements.",
      icon: Scale,
      color: "text-amber-600",
      bgColor: "bg-amber-50",
    },
  ];

  const arrivalChecklist = [
    "Keep digital and paper copies of key documents (Passport, JW202/DQ, Admission Notice, Physical Exam)",
    "Save the university international office’s arrival emergency contact and dorm manager numbers",
    "Confirm dormitory reservation, opening times, and university official reporting dates",
    "Prepare suitable clothing for the city’s climate (winter coats for northern China vs temperate clothing for southeast)",
    "Keep some Chinese yuan (RMB) in cash for meals, local transport and essential purchases during your first few days, while you arrange local payment options.",
    "Share your flight itinerary and travel plan with family back home"
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white sm:bg-bera-cream">
        <PageHeader
          variant="hero"
          eyebrow="Campus & City Guide"
          title="Prepare for Life Beyond the Classroom"
          description="Prepare for everyday student life in China: accommodation, food, language, transport, and university support."
          breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Student Life' }]}
        />

        {/* Intro Section (Full-Width Mobile, Rounded Card Desktop) */}
        <section className="pt-0 sm:pt-10 pb-0 sm:pb-4 max-w-7xl mx-auto px-0 sm:px-6 lg:px-8">
          <div className="bg-white rounded-none sm:rounded-3xl px-4 py-8 sm:p-10 border-b sm:border border-slate-200 sm:shadow-soft">
            <span className="text-[11px] font-bold uppercase tracking-widest text-bera-terracotta block mb-1">
              Make China Feel Familiar
            </span>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-bera-pineDark tracking-tight">
              A Complete Everyday Guide for Nigerian &amp; West African Students
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed max-w-3xl">
              Moving abroad to study in China is an exciting milestone. With modern high-speed trains, cashless campus dining, international student dormitories, and vibrant student communities, preparation makes your transition smooth and enjoyable.
            </p>
          </div>
        </section>

        {/* Student Life Cards */}
        <section className="py-8 sm:py-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {costCards.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="bg-slate-50 sm:bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 sm:shadow-soft hover:border-bera-pine transition-colors flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="w-11 h-11 rounded-xl bg-[#FDF1ED] text-bera-terracotta flex items-center justify-center">
                        <Icon size={21} />
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-bera-pineDark">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="text-xs text-bera-sage font-medium mt-3 px-1">
              These are indicative planning estimates. Actual campus housing and living costs vary by city, and Nigerian Naira (NGN) equivalents move with exchange rates.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 pt-2">
            {generalCards.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-slate-50 sm:bg-white rounded-2xl p-6 border border-slate-200 sm:shadow-soft hover:border-bera-pine transition-colors flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="w-11 h-11 rounded-xl bg-bera-sageSoft text-bera-pine flex items-center justify-center">
                      <Icon size={20} />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-bera-pineDark">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Photo Space: Campus Life in China */}
        <section className="py-4 sm:py-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PhotoSpace
            title="Everyday Life & International Campus Communities in China"
            aspectRatio="aspect-[16/10] sm:aspect-[21/9]"
            fallbackSrc="/studentpageImage/weltudy-student-life-banner.jpg"
            sizes="(max-width: 768px) 100vw, 1280px"
            objectPosition="center 50%"
          />
        </section>

        {/* Arrival Checklist (Full-Width Mobile, Rounded White Card Desktop) */}
        <section className="py-0 sm:py-8 sm:pb-16 max-w-7xl mx-auto px-0 sm:px-6 lg:px-8">
          <div className="bg-white rounded-none sm:rounded-3xl px-4 py-8 sm:p-10 border-t sm:border border-slate-200 sm:shadow-soft space-y-6">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-bera-pine block mb-1">
                Your Arrival Checklist
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-bera-pineDark">
                Small Preparations. A Smoother Start.
              </h3>
              <p className="text-sm text-bera-sage mt-1">
                Tick these essential travel checks before flying from Murtala Muhammed (Lagos), Nnamdi Azikiwe (Abuja), or your local African departure airport.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-3.5 pt-1">
              {arrivalChecklist.map((task, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-bera-pine shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {task}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-sm text-bera-sage font-medium">
                Want a guided pre-departure briefing with our advisors?
              </span>
              <Link
                href="/contact"
                className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-bera-terracotta hover:bg-bera-terracottaDark text-white text-xs font-bold transition-colors inline-flex items-center justify-center gap-1.5"
              >
                <span>Book Pre-Departure Counseling</span>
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
