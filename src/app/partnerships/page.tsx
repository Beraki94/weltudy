import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PhotoSpace from '@/components/PhotoSpace';

export const metadata: Metadata = {
  title: 'Chinese University Recruitment Partnerships across Africa | Weltudy',
  description:
    'Weltudy connects accredited Chinese universities with pre-screened Nigerian, Anglophone, and Francophone African applicants through direct portal filings, notarized document verification, and WeChat-speed coordination.',
  keywords: [
    'Chinese university partnerships Africa',
    'African student recruitment partner China',
    'Nigeria Ghana Francophone Africa admissions China',
    'Weltudy institutional collaboration',
    'China higher education Africa recruitment',
  ],
  alternates: {
    canonical: '/partnerships',
  },
  openGraph: {
    title: 'Chinese University Recruitment Partnerships across Africa | Weltudy',
    description:
      'Partner with weltudy.com for transparent admissions outreach across Nigeria, Anglophone Africa, and Francophone Africa.',
    url: 'https://weltudy.com/partnerships',
    siteName: 'Weltudy',
    images: [
      {
        url: '/partnershipImage/weltudy-partnership-1.jpg',
        width: 1200,
        height: 630,
        alt: 'Weltudy University Partnerships Across Africa and China',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'University Partnerships Across Africa | weltudy.com',
    description:
      'Connect your Chinese university international office with pre-screened Nigerian, Anglophone, and Francophone African applicants.',
    images: ['/partnershipImage/weltudy-partnership-1.jpg'],
  },
};
import {
  Building2,
  Globe2,
  CheckCircle2,
  MessageSquare,
  FileCheck,
  ShieldCheck,
  Send,
  FileText,
  UserCheck,
  GraduationCap,
  MapPin,
  Phone,
  Mail,
  QrCode,
  ArrowRight,
  Handshake,
  ArrowUpRight,
  ChevronRight
} from 'lucide-react';

export default function PartnershipsPage() {

  const stats = [
    { label: "Study Destination", value: "China", desc: "Degree, Chinese language and foundation programmes" },
    { label: "Target Intakes", value: "March & September", desc: "Programme availability aligned with university calendars" },
    { label: "Primary Student Focus", value: "Nigeria & Africa", desc: "Supporting Nigeria first across English & French-speaking Africa" },
    { label: "University Coordination", value: "Direct Filing", desc: "Pre-screened credentials, notarised checks & portal follow-up" },
  ];

  const recruitmentMarkets = [
    {
      country: "Nigeria",
      region: "West Africa · English",
      tag: "Primary Priority Hub",
      desc: "High-intent STEM, Medicine, Business, and postgraduate applicants presenting WAEC, NECO, JAMB, A-Levels, HND, and Bachelor transcripts.",
      color: "border-[#102A5C]/25 bg-[#EBF1FA] text-[#102A5C]",
    },
    {
      country: "Ghana",
      region: "West Africa · English",
      tag: "Anglophone Corridor",
      desc: "WASSCE graduates and degree holders pursuing English-taught engineering, public health, economics, and computer science programmes.",
      color: "border-emerald-500/30 bg-emerald-50 text-emerald-700",
    },
    {
      country: "Kenya",
      region: "East Africa · English",
      tag: "East African Hub",
      desc: "KCSE, IGCSE, and A-Level candidates seeking accredited Chinese degree pathways, renewable energy, architecture, and Master’s research.",
      color: "border-[#CA522F]/25 bg-[#FDF1ED] text-[#CA522F]",
    },
    {
      country: "Côte d’Ivoire",
      region: "West Africa · French",
      tag: "Francophone Hub",
      desc: "Baccalauréat holders ready for Mandarin language pathways (HSK) and English-medium degrees; dedicated French portal track incoming.",
      color: "border-amber-500/30 bg-amber-50 text-amber-700",
    },
    {
      country: "Cameroon",
      region: "Central Africa · Bilingual EN/FR",
      tag: "Bilingual Africa",
      desc: "Bilingual GCE Advanced Level and Baccalauréat candidates well suited to civil engineering, medicine, pharmacy, and technology degrees.",
      color: "border-blue-500/30 bg-blue-50 text-blue-700",
    },
    {
      country: "Senegal & Benin",
      region: "West Africa · French",
      tag: "Francophone Expansion",
      desc: "French-speaking Baccalauréat and licence graduates transitioning via structured 1-year Chinese language foundations into major degrees.",
      color: "border-slate-300 bg-slate-100 text-slate-700",
    },
  ];

  const workflowStages = [
    {
      step: "01",
      title: "Screening",
      desc: "We assess academic records, financial capacity, and language level before recommending any university. Students who cannot meet entry requirements are filtered out at this stage rather than becoming a rejected application on your desk.",
      icon: <UserCheck size={26} className="text-white" />,
      color: "bg-brand-pink",
    },
    {
      step: "02",
      title: "University & Programme Matching",
      desc: "Students are matched to programmes they realistically qualify for, with scholarship eligibility taken into account and fees explained in full before they commit.",
      icon: <GraduationCap size={26} className="text-white" />,
      color: "bg-brand-purple",
    },
    {
      step: "03",
      title: "Document Preparation",
      desc: "Transcripts, certificates, passport, medical report and police clearance are collected, verified and notarised or authenticated according to your requirements.",
      icon: <FileText size={26} className="text-white" />,
      color: "bg-brand-green",
    },
    {
      step: "04",
      title: "Application Submission",
      desc: "Our counsellors submit through your portal and track each file until a decision is issued, responding to requests for additional documents directly.",
      icon: <Send size={26} className="text-white" />,
      color: "bg-brand-dark",
    },
    {
      step: "05",
      title: "Admission & JW202",
      desc: "We manage acceptance confirmation, tuition deposit and JW202 issuance with your international office, and keep the student informed at each step.",
      icon: <FileCheck size={26} className="text-white" />,
      color: "bg-brand-pink",
    },
    {
      step: "06",
      title: "Visa & Arrival Assistance",
      desc: "Students are prepared for the visa application, briefed on arrival procedures and accommodation, and supported through campus registration.",
      icon: <ShieldCheck size={26} className="text-white" />,
      color: "bg-brand-green",
    },
  ];

  const whyWorkWithUs = [
    {
      title: "Reachable on WeChat",
      desc: "We communicate directly in the channel your admissions team already checks (+86 130 6085 0167), resolving file queries the same day without email backlog.",
      icon: <MessageSquare size={26} className="text-white" />,
      badge: "Real-Time Comms",
      color: "bg-brand-green",
    },
    {
      title: "Pre-Screened Applicants",
      desc: "We verify academic credentials and check eligibility against your published criteria before submitting, so your admissions team is not processing files that were never going to qualify.",
      icon: <UserCheck size={26} className="text-white" />,
      badge: "Quality Filter",
      color: "bg-brand-pink",
    },
    {
      title: "Documents Prepared at Source",
      desc: "Transcripts, police clearances, medical reports, and certificates are collected, verified, and notarised or authenticated in the student's home country before submission.",
      icon: <FileCheck size={26} className="text-white" />,
      badge: "Zero Incomplete Files",
      color: "bg-brand-purple",
    },
    {
      title: "Direct Submission",
      desc: "Applications are submitted and tracked by our own counsellors directly through your portal. We do not sub-contract recruitment to third-party agencies.",
      icon: <Send size={26} className="text-white" />,
      badge: "No Sub-Contracting",
      color: "bg-brand-dark",
    },
    {
      title: "Visa & Arrival Assistance",
      desc: "We coordinate with universities throughout the admission and JW202 application process, guide students through their X1 visa applications, provide pre-departure guidance, assist with dormitory arrangements, and support on-campus registration after arrival in China",
      icon: <ShieldCheck size={26} className="text-white" />,
      badge: "End-to-End Care",
      color: "bg-brand-pink",
    },
    {
      title: "One Named Institutional Desk",
      desc: "A dedicated Institutional Relations & Africa Admissions Lead manages your university account end-to-end, giving your office a single accountable point of contact.",
      icon: <Building2 size={26} className="text-white" />,
      badge: "Accountability",
      color: "bg-brand-green",
    },
  ];

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white sm:bg-bera-cream">
        {/* HERO SECTION — Aligned with unified PageHeader 'hero' grammar */}
        <section className="relative overflow-x-clip bg-gradient-to-br from-bera-pineDark via-[#0D2148] to-bera-pine text-white pt-32 sm:pt-36 pb-14 sm:pb-20">
          <div
            aria-hidden="true"
            className="absolute -bottom-24 -left-16 sm:-bottom-36 sm:-left-24 w-64 h-64 sm:w-80 sm:h-80 rounded-full border-[28px] sm:border-[36px] border-white/5 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute -top-24 -right-16 sm:-top-36 sm:-right-20 w-72 h-72 sm:w-[400px] sm:h-[400px] rounded-full border-[32px] sm:border-[42px] border-[#CA522F]/15 pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute -top-32 -right-24 sm:-top-44 sm:-right-28 w-[336px] h-[336px] sm:w-[464px] sm:h-[464px] rounded-full border border-amber-300/15 pointer-events-none"
          />
          <div
            className="absolute -top-32 right-0 w-[520px] h-[520px] rounded-full pointer-events-none opacity-25 blur-3xl"
            style={{ background: 'radial-gradient(circle, #3B82F6 0%, transparent 70%)' }}
          />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <nav className="flex items-center gap-1.5 text-xs font-medium text-slate-300 mb-5" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight size={12} className="text-slate-400" />
              <span className="text-amber-300 font-semibold">Institutional Partnerships</span>
            </nav>

            <div className="grid lg:grid-cols-12 gap-12 items-center">
              
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 mb-5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[11px] font-bold uppercase tracking-widest text-white/95">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-300" />
                  <span>Prepared for University International Offices · 2026 / 2027</span>
                </div>

                <h1 className="text-[31px] sm:text-[42px] lg:text-[48px] font-extrabold tracking-tight leading-[1.08] mb-4 sm:mb-5">
                  International Student Recruitment for{' '}
                  <span className="font-editorial italic font-semibold text-amber-300">
                    Chinese Universities
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-slate-200/90 mb-6 sm:mb-8 leading-relaxed font-normal max-w-2xl">
                  <strong>Weltudy</strong> (<strong>weltudy.com</strong>) connects Chinese universities with pre-screened, authentic applicants from Nigeria first and across Anglophone and Francophone Africa — pairing direct portal filings with WeChat-speed coordination.
                </p>

                <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 items-stretch sm:items-center">
                  <a
                    href="#proposal"
                    className="w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-bera-terracotta text-white font-bold hover:bg-bera-terracottaDark shadow-glow-pink transition-all flex items-center justify-center gap-2 text-sm sm:text-base"
                  >
                    View Cooperation Terms <ArrowRight size={18} />
                  </a>
                  <a
                    href="#contact"
                    className="w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold border border-white/20 transition-all flex items-center justify-center gap-2 text-sm sm:text-base"
                  >
                    Connect on WeChat <MessageSquare size={18} className="text-emerald-300" />
                  </a>
                </div>
              </div>

              {/* Photo Space: Chinese Campus & University Network */}
              <div className="lg:col-span-5">
                <PhotoSpace
                  title="Chinese University Campus & International Student Life"
                  subtitle="Connecting Nigerian and African scholars with accredited degree and Mandarin pathways in China"
                  badge="Africa-to-China Network"
                  aspectRatio="aspect-[4/3]"
                  fallbackSrc="/partnershipImage/weltudy-partnership-1.jpg"
                  sizes="(max-width: 1024px) 100vw, 520px"
                  priority={true}
                  className="shadow-2xl border-2 border-white/20"
                />
              </div>

            </div>

            {/* Quick Metrics Ribbon */}
            <div className="mt-10 sm:mt-16 pt-8 sm:pt-12 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-6">
              {stats.map((st, i) => (
                <div key={i} className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-white/10 flex flex-col justify-between">
                  <div>
                    <div className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white mb-1.5 leading-tight tracking-tight">
                      {st.value}
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-brand-pink uppercase tracking-wide">
                      {st.label}
                    </div>
                  </div>
                  <div className="text-xs text-slate-300/80 mt-2 font-medium leading-relaxed">
                    {st.desc}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* AT A GLANCE DOSSIER (Full-Width Mobile, Rounded White Card Desktop) */}
        <section className="py-0 sm:py-16 max-w-7xl mx-auto px-0 sm:px-6 lg:px-8">
          <div className="bg-white rounded-none sm:rounded-3xl px-4 py-8 sm:p-12 lg:p-14 border-b sm:border border-slate-200 sm:shadow-soft">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 mb-3 text-bera-terracotta text-[11px] font-bold uppercase tracking-widest">
                  <Building2 size={14} />
                  <span>Institutional Overview</span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-brand-dark mb-4 sm:mb-6 tracking-tight">
                  At a Glance: weltudy.com
                </h2>
                <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-6 sm:mb-8">
                  <strong>Weltudy</strong> (<strong>weltudy.com</strong>) is a dedicated China admissions advisory focused on Nigeria and wider Anglophone and Francophone Africa. We prepare student applicants through structured academic verification, scholarship screening, notarized documentation, X1/X2 visa readiness, and arrival orientation.
                </p>

                <div className="grid sm:grid-cols-2 gap-3 sm:gap-4 text-sm font-medium">
                  <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-slate-50 border border-slate-200">
                    <span className="text-slate-500 text-xs uppercase tracking-wider block font-bold mb-1">Brand &amp; Portal</span>
                    <strong className="text-brand-dark text-sm sm:text-base">Weltudy (weltudy.com)</strong>
                  </div>
                  <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-slate-50 border border-slate-200">
                    <span className="text-slate-500 text-xs uppercase tracking-wider block font-bold mb-1">Languages &amp; Roadmap</span>
                    <strong className="text-brand-dark text-sm sm:text-base">English (Active) &amp; French (Expanding)</strong>
                  </div>
                  <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-slate-50 border border-slate-200">
                    <span className="text-slate-500 text-xs uppercase tracking-wider block font-bold mb-1">Institutional Route</span>
                    <strong className="text-brand-green text-sm sm:text-base">Direct Submissions</strong>
                  </div>
                  <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-slate-50 border border-slate-200">
                    <span className="text-slate-500 text-xs uppercase tracking-wider block font-bold mb-1">Primary Destination</span>
                    <strong className="text-brand-pink text-sm sm:text-base">China (Degree, MBBS &amp; Language)</strong>
                  </div>
                  <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-slate-50 border border-slate-200 sm:col-span-2">
                    <span className="text-slate-500 text-xs uppercase tracking-wider block font-bold mb-1">Regional Coordination</span>
                    <strong className="text-brand-dark text-sm sm:text-base">
                      Nigeria Admissions Desk (+234 0816 492 2655) &bull; China WeChat Desk (+86 130 6085 0167)
                    </strong>
                  </div>
                </div>
              </div>

              {/* Photo Space: Advisory Desk */}
              <div className="lg:col-span-5">
                <PhotoSpace
                  title="Weltudy Student Admissions Counseling Suite"
                  subtitle="Pre-screening Nigerian and African candidates prior to direct university portal filing"
                  badge="Africa &amp; China Desk"
                  aspectRatio="aspect-[4/3]"
                  fallbackSrc="/partnershipImage/weltudy-partnership-2.jpg"
                  sizes="(max-width: 1024px) 100vw, 520px"
                  className="shadow-xl"
                />
              </div>

            </div>
          </div>
        </section>

        {/* WHY UNIVERSITIES WORK WITH US (6 PILLARS) */}
        <section className="py-14 sm:py-20 bg-white sm:bg-bera-ivory border-b sm:border-y border-slate-200 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
              <div className="inline-flex items-center gap-2 mb-2.5 text-bera-pine text-[11px] font-bold uppercase tracking-widest">
                <ShieldCheck size={14} />
                <span>Trusted Liaison for Admissions Offices</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-dark tracking-tight mb-4 sm:mb-5">
                Why Universities Work With Us
              </h2>
              <p className="text-sm sm:text-lg text-slate-600 font-medium">
                We remove administrative friction, eliminate unqualified files, and provide same-day communication via the channels your international admissions officers use daily.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
              {whyWorkWithUs.map((pillar, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200 hover:border-bera-pine transition-colors flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2.5 mb-5 sm:mb-6">
                      <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center ${pillar.color} shadow-sm group-hover:scale-110 transition-transform flex-shrink-0`}>
                        {pillar.icon}
                      </div>
                      <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-white text-bera-pineDark border border-slate-200">
                        {pillar.badge}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-brand-dark mb-3 group-hover:text-brand-pink transition-colors">
                      {pillar.title}
                    </h3>

                    <p className="text-slate-600 text-sm leading-relaxed font-normal">
                      {pillar.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200 flex items-center gap-1.5 text-xs font-bold text-brand-dark">
                    <CheckCircle2 size={14} className="text-brand-green" /> Verified Institutional Practice
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* A DIVERSE STUDENT POOL (6 MARKETS) */}
        <section className="py-12 sm:py-20 bg-white sm:bg-transparent border-b sm:border-b-0 border-slate-200 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-10 sm:mb-16">
            
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 mb-3 text-bera-terracotta text-[11px] font-bold uppercase tracking-widest">
                <Globe2 size={14} />
                <span>Mitigating Concentration Risk</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-brand-dark tracking-tight mb-4 sm:mb-6">
                Anglophone &amp; Francophone African Student Pipeline
              </h2>
              <p className="text-slate-600 text-sm sm:text-lg leading-relaxed mb-6">
                Starting with <strong>Nigeria</strong> as our primary student base, Weltudy actively recruits across <strong>Anglophone Africa (Nigeria, Ghana, Kenya)</strong> and <strong>Francophone &amp; bilingual African corridors (Côte d’Ivoire, Cameroon, Senegal, Benin)</strong> — alongside our upcoming dedicated French portal version.
              </p>
              <div className="p-4 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-sm text-slate-700 leading-relaxed font-medium text-sm sm:text-base">
                <span className="text-brand-pink font-bold block mb-1">Why Multi-Country African Sourcing Matters:</span>
                For Chinese university international offices seeking sustainable growth, drawing from English-speaking WAEC/WASSCE/KCSE systems alongside French Baccalauréat pathways balances classroom diversity, supports Mandarin-foundation cohorts, and builds a resilient recruitment pipeline across West, East, and Central Africa.
              </div>
            </div>

            {/* Photo Space: International Students Diversity */}
            <div className="lg:col-span-5">
              <PhotoSpace
                title="Diverse African & International Students on Campus"
                subtitle="Connecting scholars across Nigeria, Anglophone Africa, and Francophone Africa with China"
                badge="Pan-African Pipeline"
                aspectRatio="aspect-[4/3]"
                fallbackSrc="/partnershipImage/weltudy-partnership-3.jpg"
                sizes="(max-width: 1024px) 100vw, 520px"
                className="shadow-xl"
              />
            </div>

          </div>

          {/* 6 Recruitment Markets Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {recruitmentMarkets.map((market, idx) => (
              <div
                key={idx}
                className="p-5 sm:p-6 rounded-3xl bg-white border border-slate-200/90 shadow-card hover:shadow-card-hover hover:-translate-y-1.5 transition-all"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    {market.region}
                  </span>
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-md border ${market.color}`}>
                    {market.tag}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-brand-dark mb-2">{market.country}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{market.desc}</p>
              </div>
            ))}
          </div>

          {/* WHO OUR STUDENTS ARE (Warm Terracotta + Diamond-Lattice Banner) */}
          <div className="mt-10 sm:mt-16 rounded-3xl sm:rounded-[36px] bg-gradient-to-r from-[#A63D1D] via-bera-terracotta to-[#D96543] p-6 sm:p-12 lg:p-14 text-white shadow-card relative overflow-hidden">
            <div aria-hidden="true" className="absolute inset-0 bg-pattern-banner-contour pointer-events-none opacity-85" />
            <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <span className="text-amber-200 font-bold text-[11px] uppercase tracking-widest block mb-2">
                  Pre-Screening Standard
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-4">
                  Who Our Students Are
                </h3>
                <p className="text-white/90 text-base sm:text-lg leading-relaxed">
                  Applicants are typically secondary school leavers and bachelor’s graduates seeking undergraduate and postgraduate places, most of them self-funded or applying for merit and government scholarships. Every applicant is thoroughly pre-screened on academic record, financial capacity, and English/Chinese language proficiency before we recommend any institution.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-col gap-3">
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white/15 border border-white/25 text-sm font-semibold text-white">
                  <CheckCircle2 size={18} className="text-amber-200 flex-shrink-0" />
                  <span>Academic Record Verification</span>
                </div>
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white/15 border border-white/25 text-sm font-semibold text-white">
                  <CheckCircle2 size={18} className="text-amber-200 flex-shrink-0" />
                  <span>Financial Solvency Verification</span>
                </div>
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white/15 border border-white/25 text-sm font-semibold text-white">
                  <CheckCircle2 size={18} className="text-amber-200 flex-shrink-0" />
                  <span>Language Proficiency Check</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* HOW WE WORK (6-STAGE WORKFLOW) */}
        <section className="py-14 sm:py-20 bg-bera-cream border-b border-bera-sand relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
              <div className="inline-flex items-center gap-2 mb-2.5 text-bera-terracotta text-[11px] font-bold uppercase tracking-widest">
                <FileCheck size={14} />
                <span>Standardized Quality Process</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-dark tracking-tight mb-4 sm:mb-5">
                How We Work: The 6 Stages
              </h2>
              <p className="text-sm sm:text-lg text-slate-600 font-medium">
                Every applicant we send has been through the same six stages, so the files your international office receives are complete, consistent, and correctly documented.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
              {workflowStages.map((stage, idx) => (
                <div
                  key={idx}
                  className="bg-bera-ivory rounded-2xl p-6 sm:p-8 border border-bera-sand hover:border-bera-pine transition-colors relative group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5 sm:mb-6">
                      <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center ${stage.color} shadow-sm text-white font-bold flex-shrink-0`}>
                        {stage.icon}
                      </div>
                      <span className="text-2xl sm:text-3xl font-extrabold text-slate-300 group-hover:text-brand-pink transition-colors">
                        {stage.step}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-brand-dark mb-3">
                      {stage.title}
                    </h3>

                    <p className="text-slate-600 text-sm leading-relaxed font-normal">
                      {stage.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200/60 flex items-center gap-2 text-xs font-bold text-slate-500">
                    <span className="w-2 h-2 rounded-full bg-brand-green"></span> Stage {stage.step} of 06
                  </div>
                </div>
              ))}
            </div>

            {/* Photo Space: Student Visa & Arrival in China */}
            <div className="mt-10 sm:mt-16">
              <PhotoSpace
                title="Student Pre-Departure Briefing & Campus Arrival in China"
                subtitle="Students accompanied through JW202, Chinese embassy visa clearance, dorm check-in, and campus registration"
                badge="Campus Arrival Support"
                aspectRatio="aspect-[16/10] sm:aspect-[21/9]"
                fallbackSrc="/partnershipImage/weltudy-partnership-4.jpg"
                sizes="(max-width: 768px) 100vw, 1280px"
                className="shadow-xl"
              />
            </div>

          </div>
        </section>

        {/* PARTNERSHIP PROPOSAL SECTION */}
        <section id="proposal" className="py-12 sm:py-20 bg-white sm:bg-bera-ivory border-b border-slate-200 relative">
          <div className="max-w-7xl mx-auto px-0 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16 px-4 sm:px-0">
              <div className="inline-flex items-center gap-2 mb-2.5 text-bera-pine text-[11px] font-bold uppercase tracking-widest">
                <Handshake size={14} />
                <span>September 2027 Intake &amp; Beyond</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-dark tracking-tight mb-4 sm:mb-5">
                Institutional Cooperation Proposal
              </h2>
              <p className="text-sm sm:text-lg text-slate-600 font-medium">
                We are actively seeking recruitment cooperation agreements with Chinese universities for the September 2027 intake and beyond. We build deep, long-term institutional ties rather than a long list of nominal agreements.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-6 sm:gap-10">
              
              {/* What We Ask (Full-Width Mobile, Rounded Card Desktop) */}
              <div className="bg-slate-50 rounded-none sm:rounded-3xl px-4 py-8 sm:p-10 lg:p-12 border-y sm:border border-slate-200 sm:shadow-soft flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-[#FDF1ED] text-[#CA522F] flex items-center justify-center font-bold flex-shrink-0">
                      <FileText size={24} />
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs font-bold uppercase text-[#CA522F] tracking-wider block">Institutional Requirements</span>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-brand-dark leading-tight">What We Ask From The University</h3>
                    </div>
                  </div>

                  <ul className="space-y-6 text-slate-600">
                    <li className="flex items-start gap-4">
                      <div className="w-6 h-6 rounded-full bg-[#FDF1ED] text-[#CA522F] border border-[#CA522F]/25 flex items-center justify-center flex-shrink-0 mt-0.5 font-bold text-xs">
                        1
                      </div>
                      <div>
                        <strong className="block text-brand-dark text-base mb-1 font-bold">Cooperation Agreement</strong>
                        <p className="text-sm">A signed recruitment agreement covering the international markets we recruit from.</p>
                      </div>
                    </li>

                    <li className="flex items-start gap-4">
                      <div className="w-6 h-6 rounded-full bg-[#FDF1ED] text-[#CA522F] border border-[#CA522F]/25 flex items-center justify-center flex-shrink-0 mt-0.5 font-bold text-xs">
                        2
                      </div>
                      <div>
                        <strong className="block text-brand-dark text-base mb-1 font-bold">Current Requirements</strong>
                        <p className="text-sm">Admission criteria, deadlines, and scholarship eligibility for each intake, updated whenever they change.</p>
                      </div>
                    </li>

                    <li className="flex items-start gap-4">
                      <div className="w-6 h-6 rounded-full bg-[#FDF1ED] text-[#CA522F] border border-[#CA522F]/25 flex items-center justify-center flex-shrink-0 mt-0.5 font-bold text-xs">
                        3
                      </div>
                      <div>
                        <strong className="block text-brand-dark text-base mb-1 font-bold">A Named Contact</strong>
                        <p className="text-sm">One dedicated admissions officer in the international office whom we can reach directly.</p>
                      </div>
                    </li>

                    <li className="flex items-start gap-4">
                      <div className="w-6 h-6 rounded-full bg-[#FDF1ED] text-[#CA522F] border border-[#CA522F]/25 flex items-center justify-center flex-shrink-0 mt-0.5 font-bold text-xs">
                        4
                      </div>
                      <div>
                        <strong className="block text-brand-dark text-base mb-1 font-bold">Written Commission Terms</strong>
                        <p className="text-sm">Recruitment rates and payment schedule clearly set out in the bilateral agreement.</p>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-200 text-xs font-semibold text-slate-500">
                  Ready to share your institution&apos;s standard agency agreement template? Email us directly.
                </div>
              </div>

              {/* What We Commit To (Inset Rounded Card Mobile & Desktop) */}
              <div className="mx-4 sm:mx-0 bg-bera-pineDark text-white rounded-3xl sm:rounded-[36px] p-6 sm:p-10 lg:p-12 shadow-2xl relative overflow-hidden flex flex-col justify-between">
                <div aria-hidden="true" className="absolute inset-0 bg-pattern-banner-contour pointer-events-none opacity-75" />
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center font-bold flex-shrink-0">
                      <ShieldCheck size={24} />
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs font-bold uppercase text-emerald-300 tracking-wider block">Our Pledge to You</span>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-tight">What We Commit To</h3>
                    </div>
                  </div>

                  <ul className="space-y-6 text-slate-300">
                    <li className="flex items-start gap-4">
                      <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center flex-shrink-0 mt-0.5 font-bold text-xs">
                        ✓
                      </div>
                      <div>
                        <strong className="block text-white text-base mb-1 font-bold">Complete Applications Only</strong>
                        <p className="text-sm text-slate-300">Verified documents and screened candidates. We never submit speculative files to artificially inflate numbers.</p>
                      </div>
                    </li>

                    <li className="flex items-start gap-4">
                      <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center flex-shrink-0 mt-0.5 font-bold text-xs">
                        ✓
                      </div>
                      <div>
                        <strong className="block text-white text-base mb-1 font-bold">Accurate Representation</strong>
                        <p className="text-sm text-slate-300">Your programmes, fees, curriculum, and scholarship terms described to prospective students exactly as you publish them.</p>
                      </div>
                    </li>

                    <li className="flex items-start gap-4">
                      <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center flex-shrink-0 mt-0.5 font-bold text-xs">
                        ✓
                      </div>
                      <div>
                        <strong className="block text-white text-base mb-1 font-bold">No Misrepresentation of Outcomes</strong>
                        <p className="text-sm text-slate-300">We never promise admission, scholarship awards, or visa approval to any student.</p>
                      </div>
                    </li>

                    <li className="flex items-start gap-4">
                      <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center flex-shrink-0 mt-0.5 font-bold text-xs">
                        ✓
                      </div>
                      <div>
                        <strong className="block text-white text-base mb-1 font-bold">Post-Arrival Support</strong>
                        <p className="text-sm text-slate-300">We stay in contact with students after enrolment so your office is not overwhelmed with routine settling-in questions.</p>
                      </div>
                    </li>

                    <li className="flex items-start gap-4">
                      <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center flex-shrink-0 mt-0.5 font-bold text-xs">
                        ✓
                      </div>
                      <div>
                        <strong className="block text-white text-base mb-1 font-bold">A Long-Term Relationship</strong>
                        <p className="text-sm text-slate-300">We prioritize building a small number of deep university cooperation channels rather than a superficial directory.</p>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="relative z-10 mt-8 pt-6 border-t border-white/15 text-xs font-semibold text-emerald-300 flex items-center gap-2">
                  <CheckCircle2 size={16} /> Mutual accountability and contractual compliance
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* START A CONVERSATION & WECHAT QR CODE SECTION */}
        <section id="contact" className="py-10 sm:py-20 bg-white sm:bg-bera-cream relative">
          <div className="max-w-7xl mx-auto px-0 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16 px-4 sm:px-0">
              <div className="inline-flex items-center gap-2 mb-2.5 text-bera-terracotta text-[11px] font-bold uppercase tracking-widest">
                <MessageSquare size={14} />
                <span>Direct Dialogue</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-dark tracking-tight mb-4 sm:mb-5">
                Start a Conversation
              </h2>
              <p className="text-sm sm:text-lg text-slate-600 font-medium">
                We would welcome the opportunity to discuss cooperation with your international office — by WeChat, video conference, or in person on campus.
              </p>
            </div>

            <div className="grid lg:grid-cols-12 gap-6 sm:gap-10 items-stretch">
              
              {/* Liaison Card (Full-Width Mobile, Rounded White Card Desktop) */}
              <div className="lg:col-span-7 bg-white rounded-none sm:rounded-3xl px-4 py-8 sm:p-10 lg:p-12 border-y sm:border border-slate-200 sm:shadow-soft flex flex-col justify-between">
                <div>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 sm:mb-8 pb-6 border-b border-slate-200">
                    <div>
                      <span className="text-xs font-bold uppercase text-bera-pine tracking-wider block mb-1">
                        Institutional Relations &amp; Collaborations
                      </span>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-brand-dark">
                        Weltudy Institutional Desk
                      </h3>
                      <p className="text-slate-600 font-semibold text-sm">
                        University Relations &amp; Africa Admissions
                      </p>
                    </div>
                    <div className="px-3 py-1.5 rounded-md bg-bera-sageSoft text-bera-pine text-xs font-bold flex items-center gap-1.5 flex-shrink-0">
                      <CheckCircle2 size={14} /> Direct Liaison Channel
                    </div>
                  </div>

                  <div className="space-y-5 sm:space-y-6">
                    <div className="flex items-start gap-3.5 sm:gap-4">
                      <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#FDF1ED] border border-[#CA522F]/25 shadow-xs flex items-center justify-center text-[#CA522F] flex-shrink-0">
                        <Mail size={20} className="sm:w-[22px] sm:h-[22px]" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="text-xs font-bold uppercase text-slate-400 block">Direct Institutional Email</span>
                        <a
                          href="mailto:info@weltudy.com"
                          className="text-sm sm:text-lg font-bold text-brand-dark hover:text-brand-pink transition-colors break-all sm:break-normal"
                        >
                          info@weltudy.com
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 sm:gap-4">
                      <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#EBF1FA] border border-[#102A5C]/25 shadow-xs flex items-center justify-center text-[#102A5C] flex-shrink-0">
                        <Phone size={20} className="sm:w-[22px] sm:h-[22px]" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="text-xs font-bold uppercase text-slate-400 block">Nigeria Phone &amp; WhatsApp Desk</span>
                        <p className="text-sm sm:text-base font-bold text-brand-dark flex flex-wrap items-center gap-x-2 gap-y-0.5">
                          <a href="tel:+2348164922655" className="hover:text-brand-pink transition-colors">+234 0816 492 2655</a>
                          <span className="text-slate-300 hidden sm:inline">|</span>
                          <a href="https://wa.me/2348164922655" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-700 transition-colors">WhatsApp</a>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 sm:gap-4">
                      <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-slate-50 border border-slate-200 shadow-xs flex items-center justify-center text-bera-pineDark flex-shrink-0">
                        <MessageSquare size={20} className="sm:w-[22px] sm:h-[22px]" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="text-xs font-bold uppercase text-slate-400 block">China Desk (WhatsApp &amp; WeChat)</span>
                        <a 
                          href="https://wa.me/8613060850167"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm sm:text-base font-bold text-brand-dark hover:text-emerald-700 transition-colors"
                        >
                          +86 130 6085 0167
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5 sm:gap-4">
                      <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-slate-50 border border-slate-200 shadow-xs flex items-center justify-center text-bera-pineDark flex-shrink-0">
                        <MapPin size={20} className="sm:w-[22px] sm:h-[22px]" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="text-xs font-bold uppercase text-slate-400 block">Student Recruitment Coverage</span>
                        <p className="text-xs sm:text-sm font-semibold text-slate-700 leading-relaxed">
                          Nigeria (Primary Hub) &bull; Anglophone &amp; Francophone Africa &bull; China Admissions Coordination
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 items-stretch sm:items-center">
                  <a
                    href="mailto:info@weltudy.com?subject=Cooperation%20Agreement%20Inquiry%20-%20Weltudy"
                    className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-brand-dark text-white font-bold text-sm hover:bg-brand-pink transition-all flex items-center justify-center gap-2"
                  >
                    Send Email Proposal <ArrowUpRight size={16} />
                  </a>
                  <Link
                    href="/contact"
                    className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-white text-brand-dark font-bold text-sm border border-slate-300 hover:border-brand-green transition-all text-center"
                  >
                    Online Inquiry Form
                  </Link>
                </div>
              </div>

              {/* Direct WeChat & WhatsApp China Desk Card (Inset Rounded Card Mobile & Desktop) */}
              <div className="mx-4 sm:mx-0 lg:col-span-5 bg-bera-pine text-white rounded-3xl sm:rounded-[36px] p-6 sm:p-10 shadow-2xl flex flex-col items-center justify-center text-center relative overflow-hidden">
                <div aria-hidden="true" className="absolute inset-0 bg-pattern-banner-contour pointer-events-none opacity-75" />
                
                <div className="relative z-10 flex flex-col items-center w-full">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center mb-4">
                    <QrCode size={26} />
                  </div>

                  <h4 className="text-lg sm:text-2xl font-extrabold mb-2">Direct China Desk (WeChat &amp; WA)</h4>
                  <p className="text-xs text-white/80 max-w-xs mb-6">
                    Add our international admissions desk on WeChat or WhatsApp using the official number below for fast responses on files and institutional MoUs.
                  </p>

                  {/* Clean Copyable WeChat / International Contact Badge */}
                  <div className="w-full max-w-xs bg-white text-bera-pineDark rounded-3xl p-6 shadow-2xl border-4 border-emerald-400/35 flex flex-col items-center justify-center gap-3">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-bera-pine">
                      Official WeChat &amp; WhatsApp
                    </span>
                    <span className="text-2xl font-extrabold font-mono tracking-tight text-bera-pineDark">
                      +86 130 6085 0167
                    </span>
                    <span className="text-xs text-slate-600 leading-relaxed">
                      Search phone number <strong className="font-mono">+8613060850167</strong> inside WeChat or click below for WhatsApp.
                    </span>
                    <a
                      href="https://wa.me/8613060850167?text=Hello%20Weltudy%2C%20our%20university%20international%20office%20would%20like%20to%20connect."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 w-full py-2.5 px-4 rounded-full bg-bera-terracotta hover:bg-bera-terracottaDark text-white text-xs font-bold transition-colors"
                    >
                      Open WhatsApp Chat &rarr;
                    </a>
                  </div>

                  <div className="mt-6 text-xs text-white/80 font-medium">
                    Nigeria Coordination Line:&nbsp;
                    <span className="text-emerald-300 font-bold text-sm block sm:inline mt-0.5 sm:mt-0">+234 0816 492 2655</span>
                  </div>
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
