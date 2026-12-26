import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import PhotoSpace from '@/components/PhotoSpace';
import StudentTestimonials from '@/components/StudentTestimonials';
import { FacebookIcon, InstagramIcon } from '@/components/SocialLinks';
import {
  GraduationCap,
  Award,
  FileCheck2,
  BookOpenCheck,
  PlaneTakeoff,
  MessageSquare,
  MapPin,
  ArrowRight,
  Sparkles
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Weltudy | China Study Admissions Advisory in Nigeria',
  description:
    'Meet weltudy.com — focused primarily on guiding Nigerian students into accredited Chinese universities (while welcoming West African & international applicants too), from shortlisting to Abuja/Lagos X1 visa prep.',
  keywords: [
    'about Weltudy',
    'China study advisory Nigeria',
    'study in China support Africa',
    'Nigeria China admissions guide',
    'Chinese scholarship counselors Nigeria Africa',
    'weltudy.com',
  ],
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Weltudy | China Study Advisory for Nigeria & Africa',
    description:
      'Discover how Weltudy supports Nigerian and African candidates with verified Chinese university matches, scholarship checks, and visa readiness.',
    url: 'https://weltudy.com/about',
    siteName: 'Weltudy',
    images: [
      {
        url: '/aboutImage/weltudy-about-banner.jpg',
        width: 1200,
        height: 630,
        alt: 'About Weltudy — Study in China Admissions for Nigeria & Africa',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Weltudy | China Admissions Advisory',
    description:
      'Transparent Chinese university matching, fee planning, and visa support for Nigerian and African students.',
    images: ['/aboutImage/weltudy-about-banner.jpg'],
  },
};

export default function AboutPage() {
  const services = [
    {
      num: "01",
      title: "University and programme selection",
      desc: "Careful matching of Bachelor’s, Chinese language, Foundation, Diploma, Master’s, and PhD routes based on your academic background, preferred city in China, and career aspirations.",
      link: "/contact",
      linkText: "Request Shortlisting",
      icon: GraduationCap,
      color: "bg-brand-pink",
    },
    {
      num: "02",
      title: "Scholarship application guidance",
      desc: "Transparent advisory covering Chinese Government Scholarships (CSC Type A & Type B), provincial government awards, and institutional full or partial tuition waivers.",
      link: "/blogs/full-scholarship-or-tuition-waiver",
      linkText: "Explore Scholarship Guide",
      icon: Award,
      color: "bg-brand-green",
    },
    {
      num: "03",
      title: "Document preparation and application support",
      desc: "Comprehensive review of source documents: academic transcripts, notarized certificates, Foreigner Physical Examination forms, police clearance records, and study proposals.",
      link: "/blogs/china-university-application-documents",
      linkText: "View Document Checklist",
      icon: FileCheck2,
      color: "bg-brand-purple",
    },
    {
      num: "04",
      title: "CSCA information and preparation guidance",
      desc: "Independent student guidance on the China Standardized Competence Assessment (CSCA), syllabus components, eligibility criteria, and preparation sequence for undergraduate routes.",
      link: "/blogs/csca-for-nigerian-and-african-students",
      linkText: "Read CSCA Guide",
      icon: BookOpenCheck,
      color: "bg-brand-dark",
    },
    {
      num: "05",
      title: "Visa document and arrival guidance",
      desc: "End-to-end guidance from university admission notice and JW202/DQ verification to Abuja Embassy or Lagos Consulate visa (X1/X2) submission, pre-departure orientation, and campus registration.",
      link: "/blogs/china-student-visa-from-nigeria",
      linkText: "Read Visa Timeline",
      icon: PlaneTakeoff,
      color: "bg-brand-pink",
    },
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white sm:bg-bera-cream">
        <PageHeader
          variant="hero"
          eyebrow="Who We Are"
          title="About Weltudy"
          description="A Nigeria-first China admissions advisory (also welcoming West African and international students) supporting course matching, scholarship planning, credential checks, and visa readiness."
          breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'About Us' }]}
        />

        {/* ABOUT US: Story & Identity (Full-Width Mobile, Rounded White Card Desktop) */}
        <section className="py-0 sm:py-16 max-w-7xl mx-auto px-0 sm:px-6 lg:px-8">
          <div className="bg-white rounded-none sm:rounded-3xl px-4 py-8 sm:p-12 lg:p-14 border-b sm:border border-slate-200 sm:shadow-soft">
            <div className="grid lg:grid-cols-12 gap-8 sm:gap-12 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-bera-terracotta block mb-2">
                    Our Mission
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-bera-pineDark tracking-tight leading-tight">
                    Your Study in China Journey Starts Here
                  </h2>
                </div>

                <div className="space-y-4 text-slate-700 text-base sm:text-lg leading-relaxed">
                  <p>
                    Weltudy (weltudy.com) guides Nigerian students first—alongside applicants across English- and French-speaking African nations—to evaluate university admissions in China with transparency and precision.
                  </p>
                  <p>
                    We assist candidates across degree matching, scholarship verification, document preparation, CSCA readiness, and embassy visa checklists.
                  </p>
                  <p className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-bera-pineDark font-medium text-base">
                    Every review starts with your WAEC/NECO, A-Level, Baccalauréat, or degree transcript, subject focus, family Naira/USD budget, and target semester.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3 text-sm text-slate-700">
                  <MapPin size={18} className="text-bera-terracotta shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-bera-pineDark block font-bold">Regional Coverage:</strong>
                    <span>Nigeria Admissions Desk (Lagos, Abuja &amp; Nationwide) &middot; Expanding across Anglophone &amp; Francophone Africa with China-side Liaison (+86 130 6085 0167).</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-5">
                <PhotoSpace
                  title="Weltudy Student Admissions Counseling Suite"
                  aspectRatio="aspect-[16/10]"
                  fallbackSrc="/aboutImage/weltudy-office-room.jpg"
                  sizes="(max-width: 1024px) 100vw, 520px"
                  priority={true}
                />

                <div className="p-6 rounded-2xl bg-bera-pine text-white border border-[#091836] shadow-soft">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-bold text-amber-200 uppercase tracking-widest">Direct Counseling</span>
                    <span className="text-xs bg-white/10 px-2.5 py-0.5 rounded-md text-white/90">Nigeria &amp; China</span>
                  </div>
                  <h4 className="text-base sm:text-lg font-bold text-white">Personalized China Advisory</h4>
                  <p className="text-white/80 text-xs mt-1 mb-3">
                    Dedicated one-on-one counseling for families in Nigeria and across English- and French-speaking Africa.
                  </p>
                  <div className="text-xs space-y-1 text-white/80 border-t border-white/15 pt-3">
                    <p>Nigeria Desk: <strong className="text-white">+234 0816 492 2655</strong></p>
                    <p>WhatsApp (Nigeria): <strong className="text-emerald-200">+234 0816 492 2655</strong></p>
                    <p>China Desk (WhatsApp &amp; WeChat): <strong className="text-emerald-200">+86 130 6085 0167</strong></p>
                    <p>Email: <strong className="text-amber-200">info@weltudy.com</strong></p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* OUR SERVICES: Support for your study plans */}
        <section className="py-14 sm:py-20 bg-white border-b sm:border-y border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-bera-pine text-[11px] font-bold uppercase tracking-widest block mb-2">
                Our Services
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-bera-pineDark tracking-tight mb-3">
                Support for Your Study Plans
              </h2>
              <p className="text-slate-600 text-base sm:text-lg">
                Structured, transparent guidance built for Nigerian and African candidates applying to Chinese universities.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 hover:border-bera-pine transition-all duration-200 flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-white ${item.color}`}>
                          <Icon size={20} />
                        </div>
                        <span className="font-mono text-xs font-bold text-bera-sage group-hover:text-bera-terracotta transition-colors">
                          {item.num}
                        </span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold text-bera-pineDark mb-2.5 group-hover:text-bera-pine transition-colors">
                        {item.title}
                      </h3>

                      <p className="text-sm text-slate-600 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between">
                      <Link
                        href={item.link}
                        className="text-xs font-bold text-bera-terracotta hover:text-bera-pineDark transition-colors inline-flex items-center gap-1.5"
                      >
                        <span>{item.linkText}</span>
                        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                );
              })}

              <div className="p-6 sm:p-8 rounded-2xl bg-bera-pineDark text-white flex flex-col justify-between group">
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-white/10 text-amber-200">
                      <Sparkles size={20} />
                    </div>
                    <span className="text-[11px] font-bold text-amber-200 uppercase tracking-widest">
                      Knowledge Base
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-white mb-2.5">
                    Study in China Blog &amp; Guides
                  </h3>

                  <p className="text-sm text-white/80 leading-relaxed">
                    Explore our editorial library covering CSCA exam syllabuses, MBBS rules, March vs. September intakes, and living expenses in China.
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/15">
                  <Link
                    href="/blogs"
                    className="text-xs font-bold text-amber-200 hover:text-white inline-flex items-center gap-1.5"
                  >
                    <span>Browse Blog &amp; Guides</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* OPERATIONAL FACTS */}
        <section className="relative overflow-hidden py-16 sm:py-20 bg-bera-pine text-white">
          <div aria-hidden="true" className="absolute inset-0 bg-pattern-banner-contour pointer-events-none opacity-75" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-amber-200 text-[11px] font-bold uppercase tracking-widest block mb-2">
                Operational Overview
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-3 text-white">
                Committed to Student Clarity
              </h2>
              <p className="text-white/80 text-base">
                Transparent student guidance, application assistance, and direct institutional support for higher education in China.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 text-center">
              <div className="p-6 rounded-2xl bg-white/10 border border-white/15">
                <div className="text-[11px] font-bold uppercase tracking-widest text-white/70 mb-2">Brand Name</div>
                <div className="text-2xl sm:text-3xl font-extrabold text-amber-200">weltudy.com</div>
                <div className="text-xs text-white/75 mt-1.5">China Study Advisory</div>
              </div>

              <div className="p-6 rounded-2xl bg-white/10 border border-white/15">
                <div className="text-[11px] font-bold uppercase tracking-widest text-white/70 mb-2">Primary Focus</div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white">China</div>
                <div className="text-xs text-white/75 mt-1.5">Degrees &amp; Scholarships</div>
              </div>

              <div className="p-6 rounded-2xl bg-white/10 border border-white/15">
                <div className="text-[11px] font-bold uppercase tracking-widest text-white/70 mb-2">Regional Focus</div>
                <div className="text-2xl sm:text-3xl font-extrabold text-emerald-200">Nigeria &amp; Africa</div>
                <div className="text-xs text-white/75 mt-1.5">Anglophone &amp; Francophone support</div>
              </div>
            </div>
          </div>
        </section>

        <StudentTestimonials />

        {/* PRE-DEPARTURE PHOTO BANNER & CLOSING CONTACT (Full-Width Mobile, Rounded White Card Desktop) */}
        <section className="py-8 sm:py-20 bg-white sm:bg-bera-cream border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-0 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
            <div className="px-4 sm:px-0">
              <PhotoSpace
                title="Weltudy Admissions Boardroom & Pre-Departure Briefing"
                aspectRatio="aspect-[16/10] sm:aspect-[21/9]"
                fallbackSrc="/aboutImage/weltudy-about-banner.jpg"
                sizes="(max-width: 768px) 100vw, 1280px"
                objectPosition="center 50%"
              />
            </div>

            <div className="bg-white text-bera-pineDark rounded-none sm:rounded-3xl px-4 py-8 sm:p-12 border-t sm:border border-slate-200 sm:shadow-soft">
              <div className="max-w-3xl mx-auto text-center space-y-6">
                <div>
                  <span className="text-bera-terracotta text-[11px] font-bold uppercase tracking-widest block mb-2">
                    Contact Us
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-bera-pineDark">
                    Speak with Our Advisors
                  </h2>
                  <p className="text-slate-600 text-sm sm:text-base mt-2">
                    Connect directly with our counselors to discuss your target university and scholarship path.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-left">
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                    <span className="text-[10px] font-bold uppercase text-bera-sage block mb-1">Nigeria Hotline</span>
                    <a href="tel:+2348164922655" className="text-sm sm:text-base font-bold text-bera-pineDark hover:text-bera-terracotta transition-colors">
                      +234 0816 492 2655
                    </a>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                    <span className="text-[10px] font-bold uppercase text-bera-pine block mb-1">Nigeria WhatsApp</span>
                    <a
                      href="https://wa.me/2348164922655"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm sm:text-base font-bold text-bera-pineDark hover:text-bera-pine transition-colors"
                    >
                      +234 0816 492 2655
                    </a>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                    <span className="text-[10px] font-bold uppercase text-bera-terracotta block mb-1">China Desk (WA &amp; WeChat)</span>
                    <a
                      href="https://wa.me/8613060850167"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm sm:text-base font-bold text-bera-pineDark hover:text-bera-terracotta transition-colors"
                    >
                      +86 130 6085 0167
                    </a>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-bera-sage font-medium">
                  Nigeria &amp; Africa Admissions Desk (+234 0816 492 2655) &bull; Direct China Student Liaison (+86 130 6085 0167) &bull; info@weltudy.com
                </p>

                <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
                  <Link
                    href="/contact"
                    className="px-7 py-3.5 rounded-full bg-bera-terracotta hover:bg-bera-terracottaDark text-white font-bold transition-colors inline-flex items-center justify-center gap-2 text-sm shadow-glow-pink"
                  >
                    <span>Book a free consultation</span>
                    <ArrowRight size={17} />
                  </Link>

                  <a
                    href="https://wa.me/8613060850167"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-7 py-3.5 rounded-full bg-bera-pine hover:bg-bera-pineDark text-white font-bold transition-colors inline-flex items-center justify-center gap-2 text-sm"
                  >
                    <MessageSquare size={17} />
                    <span>Chat on WhatsApp (+86 130 6085 0167)</span>
                  </a>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                  <span className="text-xs text-bera-sage font-medium">Follow Us:</span>
                  <a
                    href="https://www.facebook.com/weltudy/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-50 hover:bg-bera-pine hover:text-white text-xs font-semibold text-bera-pineDark border border-slate-200 transition-colors"
                  >
                    <FacebookIcon className="w-3.5 h-3.5" />
                    <span>Facebook</span>
                  </a>
                  <a
                    href="https://www.instagram.com/weltudy/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-50 hover:bg-bera-terracotta hover:text-white text-xs font-semibold text-bera-pineDark border border-slate-200 transition-colors"
                  >
                    <InstagramIcon className="w-3.5 h-3.5" />
                    <span>Instagram</span>
                  </a>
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
