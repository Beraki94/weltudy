import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageHeader from '@/components/PageHeader';
import ConsultationForm from '@/components/ConsultationForm';
import PhotoSpace from '@/components/PhotoSpace';
import { FacebookIcon, InstagramIcon } from '@/components/SocialLinks';
import {
  Phone,
  MessageSquare,
  Mail,
  MapPin,
  AlertCircle,
  Clock,
  ArrowRight
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Book a Free China Admission Consultation in Nigeria | Weltudy',
  description:
    'Contact weltudy.com for personalized counseling on Chinese university admissions, CSC & merit scholarships, MBBS tracks, CSCA readiness, and X1/X2 student visa applications from Nigeria and Africa.',
  keywords: [
    'Weltudy contact Nigeria',
    'China education advisory Nigeria',
    'book China university consultation Abuja Lagos',
    'Weltudy WhatsApp number',
    'study in China counseling Nigeria Africa',
  ],
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Book a Free China Admission Consultation | Weltudy',
    description:
      'Connect with our Nigeria and China admissions desks online, by phone, or via WhatsApp/WeChat to plan your university study in China.',
    url: 'https://weltudy.com/contact',
    siteName: 'Weltudy',
    images: [
      {
        url: '/contactImage/weltudy-office-meeting-room.jpg',
        width: 1200,
        height: 630,
        alt: 'Weltudy China Admissions Counseling',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Weltudy — Free China Admissions Counseling',
    description:
      'Speak directly with our Nigeria and China advisory desks by phone, WhatsApp, WeChat, or email.',
    images: ['/contactImage/weltudy-office-meeting-room.jpg'],
  },
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-white sm:bg-bera-cream">
        <PageHeader
          variant="hero"
          eyebrow="Free Counseling Session"
          title="Let’s Plan Your Study in China"
          description="Tell us your academic background and study goals. An advisor will review your profile and agree on an in-person or online appointment time."
          breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
        />

        {/* Balanced 2-Column Conversion Workspace */}
        <section className="py-6 sm:py-14 max-w-7xl mx-auto px-0 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-0 sm:gap-8 items-start">
            {/* Left Column: 2 Clean Cohesive Cards (Inset Cards Mobile & Desktop) */}
            <div className="lg:col-span-5 px-4 sm:px-0 space-y-6">
              {/* Panel 1: Royal Navy + Diamond-Lattice Direct Advisory Card */}
              <div className="relative overflow-hidden bg-bera-pine text-white rounded-3xl p-6 sm:p-8 shadow-card-dark border border-[#102A5C]">
                <div aria-hidden="true" className="absolute inset-0 bg-pattern-banner-contour pointer-events-none opacity-75" />
                <div className="relative z-10 space-y-6">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-widest text-amber-200 block mb-1">
                      Direct Counseling Desk
                    </span>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                      Reach Us Directly
                    </h2>
                    <p className="text-xs sm:text-sm text-white/80 mt-1.5">
                      Speak with our Nigeria admissions desk (also assisting West African &amp; international applicants) by hotline, WhatsApp, WeChat, or email.
                    </p>
                  </div>

                  {/* Aligned Hairline Contact Rows */}
                  <div className="divide-y divide-white/15 border-y border-white/15">
                    {/* Nigeria Hotline */}
                    <div className="py-3.5 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-xl bg-bera-terracotta text-white flex items-center justify-center shrink-0">
                          <Phone size={16} />
                        </div>
                        <div className="min-w-0">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-white/65 block">
                            Nigeria Desk (Hotline)
                          </span>
                          <a href="tel:+2348164922655" className="text-sm font-bold text-white hover:text-amber-200 transition-colors truncate block">
                            +234 0816 492 2655
                          </a>
                        </div>
                      </div>
                      <a
                        href="tel:+2348164922655"
                        className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-bera-terracotta text-white text-xs font-bold transition-colors shrink-0 border border-white/15"
                      >
                        Call
                      </a>
                    </div>

                    {/* Nigeria WhatsApp */}
                    <div className="py-3.5 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0">
                          <MessageSquare size={16} />
                        </div>
                        <div className="min-w-0">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-white/65 block">
                            Nigeria &amp; Africa WhatsApp
                          </span>
                          <a
                            href="https://wa.me/2348164922655"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-bold text-white hover:text-emerald-300 transition-colors truncate block"
                          >
                            +234 0816 492 2655
                          </a>
                        </div>
                      </div>
                      <a
                        href="https://wa.me/2348164922655"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-1.5 rounded-full bg-[#091836]/60 hover:bg-emerald-700 text-white text-xs font-bold transition-colors shrink-0 border border-white/15"
                      >
                        Chat
                      </a>
                    </div>

                    {/* China Desk */}
                    <div className="py-3.5 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-xl bg-white/10 text-amber-200 flex items-center justify-center shrink-0">
                          <MessageSquare size={16} />
                        </div>
                        <div className="min-w-0">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-white/65 block">
                            WhatsApp &amp; WeChat (China Desk)
                          </span>
                          <a
                            href="https://wa.me/8613060850167"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-bold text-white hover:text-amber-200 transition-colors truncate block"
                          >
                            +86 130 6085 0167
                          </a>
                        </div>
                      </div>
                      <a
                        href="https://wa.me/8613060850167"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors shrink-0 border border-white/15"
                      >
                        Connect
                      </a>
                    </div>

                    {/* Email */}
                    <div className="py-3.5 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-xl bg-white/10 text-white/90 flex items-center justify-center shrink-0">
                          <Mail size={16} />
                        </div>
                        <div className="min-w-0">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-white/65 block">
                            Official Email
                          </span>
                          <a href="mailto:info@weltudy.com" className="text-sm font-bold text-white hover:text-amber-200 transition-colors truncate block">
                            info@weltudy.com
                          </a>
                        </div>
                      </div>
                      <a
                        href="mailto:info@weltudy.com"
                        className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors shrink-0 border border-white/15"
                      >
                        Email
                      </a>
                    </div>
                  </div>

                  {/* Coverage & Hours */}
                  <div className="space-y-2.5 text-xs text-white/85">
                    <div className="flex items-start gap-2.5">
                      <MapPin size={15} className="text-bera-terracotta shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-white">Nigeria Primary Desk:</strong> Dedicated online &amp; phone counseling across Lagos, Abuja, and nationwide — welcoming West African &amp; international candidates.
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Clock size={15} className="text-emerald-300 shrink-0" />
                      <span>
                        <strong className="text-white">Hours:</strong> Mon – Sat, 9:00 AM – 6:00 PM (WAT)
                      </span>
                    </div>
                  </div>

                  {/* Integrated Social Channels */}
                  <div className="pt-2 flex items-center justify-between gap-3 border-t border-white/15">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-white/65">
                      Follow Us
                    </span>
                    <div className="flex items-center gap-2">
                      <a
                        href="https://www.facebook.com/weltudy/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-[#091836] text-white text-xs font-semibold border border-white/15 transition-colors"
                      >
                        <FacebookIcon className="w-3.5 h-3.5" />
                        <span>Facebook</span>
                      </a>
                      <a
                        href="https://www.instagram.com/weltudy/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-bera-terracotta text-white text-xs font-semibold border border-white/15 transition-colors"
                      >
                        <InstagramIcon className="w-3.5 h-3.5" />
                        <span>Instagram</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Panel 2: Rounded Crisp Advisory Photo + Before Your Consultation Card */}
              <div className="bg-white rounded-3xl border border-slate-200 shadow-card overflow-hidden">
                <PhotoSpace
                  title="Weltudy Admissions Counseling Session"
                  aspectRatio="aspect-[16/9]"
                  fallbackSrc="/contactImage/weltudy-office-meeting-room.jpg"
                  sizes="(max-width: 1024px) 100vw, 520px"
                  priority={true}
                  className="!rounded-none !border-0 !shadow-none"
                />
                <div className="p-6 space-y-3 border-t border-slate-200">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-bera-terracotta">
                    <AlertCircle size={15} />
                    <span>Before Your Consultation</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Keep your latest academic qualification, grades/CGPA, preferred subject, and approximate family budget handy. <strong className="text-bera-pineDark">Do not send passport or sensitive documents through this general form.</strong>
                  </p>
                  <Link
                    href="/checklist"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-bera-pine hover:text-bera-terracotta transition-colors pt-1"
                  >
                    <span>Preview Document Preparation Checklist</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Column: Full-Width Form on Mobile, Rounded Card on Desktop */}
            <div className="lg:col-span-7 mt-6 sm:mt-0">
              <ConsultationForm />
            </div>
          </div>
        </section>

        {/* Clean Regional Coverage Map Section */}
        <section className="max-w-7xl mx-auto px-0 sm:px-6 lg:px-8 pb-0 sm:pb-16">
          <div className="bg-white rounded-none sm:rounded-3xl border-b sm:border border-slate-200 sm:shadow-card overflow-hidden">
            <div className="px-4 py-5 sm:px-6 sm:py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-bera-terracotta block">
                  Nigeria &amp; West Africa Coverage
                </span>
                <h3 className="text-base sm:text-lg font-bold text-bera-pineDark">
                  Abuja &amp; Lagos Visa Catchment &middot; Worldwide Campus Links
                </h3>
              </div>
              <span className="text-xs text-bera-sage font-medium">
                Nigeria Desk: +234 0816 492 2655 &bull; China Desk: +86 130 6085 0167
              </span>
            </div>
            <div className="h-[340px] w-full bg-bera-cream relative">
              <iframe
                src="https://www.google.com/maps?q=Abuja,Nigeria&output=embed"
                className="w-full h-full border-0"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Nigeria Admissions & Visa Hub"
              ></iframe>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
