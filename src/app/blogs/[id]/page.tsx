import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound, redirect } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import {
  Calendar,
  Clock,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { studentGuides } from '@/data/studentGuides';

interface PageProps {
  params: Promise<{ id: string }>;
}

const LEGACY_BLOG_REDIRECTS: Record<string, string> = {
  'csca-exam-preparation-and-syllabus-in-china': 'csca-for-nigerian-and-african-students',
  'csca-for-bangladeshi-students': 'csca-for-nigerian-and-african-students',
  'student-visa-china-from-bangladesh-x1-x2': 'china-student-visa-from-nigeria',
  'after-admission-to-visa-in-china-timeline': 'china-student-visa-from-nigeria',
  'china-student-visa-from-bangladesh': 'china-student-visa-from-nigeria',
  'foundation-in-china-after-ssc-or-o-levels': 'foundation-in-china-after-waec-or-o-levels',
  'csc-scholarship-for-bangladesh-students': 'csc-scholarship-for-nigerian-students',
  'masters-in-china-from-bangladesh': 'masters-in-china-from-nigeria',
  'mbbs-in-china-for-bangladesh-students': 'mbbs-in-china-for-nigerian-students',
  'study-in-china-after-hsc': 'study-in-china-after-waec-and-neco',
  'study-in-china-cost-from-bangladesh': 'study-in-china-cost-from-nigeria',
  'study-in-china-from-bangladesh-roadmap': 'study-in-china-from-nigeria-roadmap',
};

export async function generateStaticParams() {
  const params: { id: string }[] = [];
  studentGuides.forEach((guide) => {
    params.push({ id: guide.id });
    if (guide.numericId) {
      params.push({ id: guide.numericId });
    }
  });
  return params;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const resolvedId = LEGACY_BLOG_REDIRECTS[id] || id;
  const guide = studentGuides.find((g) => g.id === resolvedId || g.numericId === resolvedId);

  if (!guide) {
    return {
      title: 'Guide Not Found | Weltudy',
      description: 'The requested study in China guide could not be found on weltudy.com.',
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  return {
    title: guide.pageTitle,
    description: guide.searchDescription,
    keywords: [
      guide.title,
      guide.category,
      'study in China from Nigeria',
      'study in China from Africa',
      'Weltudy China admissions',
      'CSC scholarship Nigeria Africa',
    ],
    alternates: {
      canonical: `/blogs/${guide.id}`,
    },
    openGraph: {
      title: guide.pageTitle,
      description: guide.searchDescription,
      url: `https://weltudy.com/blogs/${guide.id}`,
      siteName: 'Weltudy',
      locale: 'en_US',
      alternateLocale: ['en_NG', 'fr_FR'],
      type: 'article',
      publishedTime: '2026-10-01T08:00:00Z',
      images: [{ url: guide.image, width: 1200, height: 630, alt: guide.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: guide.pageTitle,
      description: guide.searchDescription,
      images: [guide.image],
    },
  };
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { id } = await params;
  const canonicalLegacy = LEGACY_BLOG_REDIRECTS[id];
  if (canonicalLegacy) {
    redirect(`/blogs/${canonicalLegacy}`);
  }

  const guide = studentGuides.find((g) => g.id === id || g.numericId === id);

  if (!guide) {
    notFound();
  }

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.title,
    description: guide.searchDescription,
    image: `https://weltudy.com${guide.image}`,
    datePublished: '2026-10-01T08:00:00Z',
    dateModified: '2026-11-08T12:00:00Z',
    author: {
      '@type': 'Organization',
      name: 'Weltudy Admissions Advisory Desk',
      url: 'https://weltudy.com',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Weltudy',
      logo: {
        '@type': 'ImageObject',
        url: 'https://weltudy.com/images/ilp-logo.png',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://weltudy.com/blogs/${guide.id}`,
    },
  };

  return (
    <>
      <JsonLd data={articleSchema} />
      <Header />
      <main className="min-h-screen bg-bera-cream">
        {/* Standardized Deep Midnight Navy Article Header */}
        <section className="relative pt-32 sm:pt-36 pb-10 sm:pb-12 bg-gradient-to-br from-bera-pineDark via-[#0D2148] to-bera-pine text-white overflow-hidden">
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
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <nav aria-label="Breadcrumb" className="mb-4">
              <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-300">
                <li className="inline-flex items-center gap-1.5">
                  <Link href="/" className="hover:text-white transition-colors">
                    Home
                  </Link>
                  <ChevronRight size={12} className="text-white/40" />
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <Link href="/blogs" className="hover:text-white transition-colors">
                    Blog &amp; Guides
                  </Link>
                  <ChevronRight size={12} className="text-white/40" />
                </li>
                <li className="text-amber-300 font-semibold truncate max-w-[200px] sm:max-w-none">
                  {guide.category}
                </li>
              </ol>
            </nav>

            <div className="max-w-4xl">
              <div className="flex flex-wrap items-center gap-3 mb-4 text-xs">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white/95 text-[11px] font-semibold tracking-wide">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-300 shrink-0" />
                  <span>{guide.badge}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-slate-300 font-medium">
                  <Calendar size={13} className="text-amber-300" />
                  {guide.reviewedDate}
                </span>
                <span className="inline-flex items-center gap-1.5 text-slate-300 font-medium">
                  <Clock size={13} className="text-amber-300" />
                  {guide.readTime}
                </span>
              </div>

              <h1 className="text-[28px] sm:text-[36px] lg:text-[44px] font-extrabold text-white leading-[1.12] tracking-tight mb-4">
                {guide.title}
              </h1>

              <p className="text-sm sm:text-base lg:text-lg text-slate-200/90 leading-relaxed max-w-3xl">
                {guide.excerpt}
              </p>
            </div>
          </div>
        </section>

        {/* Article Container */}
        <article className="py-8 sm:py-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
          <div className="bg-bera-ivory rounded-3xl px-5 py-7 sm:p-10 md:p-12 border border-bera-sand shadow-card space-y-6 sm:space-y-8">
            {/* Lead Callout */}
            {guide.leadParagraph && (
              <div className="p-5 sm:p-6 rounded-2xl bg-bera-cream border-l-4 border-bera-terracotta text-sm sm:text-base text-bera-pineDark font-semibold leading-relaxed">
                {guide.leadParagraph}
              </div>
            )}

            {/* Hero Image */}
            <div className="relative h-60 sm:h-80 rounded-2xl sm:rounded-3xl overflow-hidden shadow-soft bg-bera-cream">
              <Image
                src={guide.image}
                alt={guide.title}
                fill
                priority
                sizes="(max-width: 1200px) 100vw, 800px"
                className="object-cover"
              />
            </div>

            {/* Article Sections */}
            <div className="space-y-8 pt-2">
              {guide.sections.map((sec, idx) => (
                <div key={idx} className="space-y-3 pt-6 border-t border-bera-sand/80 first:border-0 first:pt-0">
                  <h2 className="text-lg sm:text-2xl font-extrabold text-bera-pineDark flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-bera-terracotta flex-shrink-0" />
                    <span>{sec.heading}</span>
                  </h2>

                  <div className="space-y-3 text-sm sm:text-base text-bera-sage leading-relaxed">
                    {sec.paragraphs.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                  </div>

                  {sec.checklist && sec.checklist.length > 0 && (
                    <div className="mt-4 p-5 rounded-2xl bg-bera-cream/70 border border-bera-sand space-y-2">
                      <strong className="block text-[11px] uppercase tracking-widest text-bera-pine font-bold mb-1">
                        Key Verification Points:
                      </strong>
                      <ul className="space-y-1.5 text-[13px] sm:text-sm text-bera-pineDark/85 font-medium">
                        {sec.checklist.map((item, cIdx) => (
                          <li key={cIdx} className="flex items-start gap-2">
                            <CheckCircle2 size={15} className="text-bera-pine flex-shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Consultation Action Box */}
            <div className="mt-10 p-6 sm:p-8 rounded-3xl bg-bera-pineDark text-white relative overflow-hidden shadow-card-dark">
              <div className="relative z-10 space-y-3">
                <span className="text-[11px] font-bold uppercase tracking-widest text-amber-300 flex items-center gap-1.5">
                  <Sparkles size={14} /> Next Steps for Nigerian &amp; African Students
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                  Discuss Your Study in China Plan
                </h3>
                <p className="text-[13px] sm:text-sm text-slate-300 leading-relaxed max-w-xl">
                  Discuss your completed qualifications (WAEC/NECO/A-Levels/Baccalauréat/Degree), preferred subjects, and Naira/RMB budget with Weltudy admissions advisors.
                </p>
                <div className="pt-2 flex flex-col sm:flex-row flex-wrap gap-3">
                  <Link
                    href="/contact"
                    className="w-full sm:w-auto px-6 py-3 rounded-full bg-bera-terracotta hover:bg-bera-terracottaDark text-white font-bold text-xs sm:text-sm shadow-glow-pink transition-all inline-flex items-center justify-center gap-2"
                  >
                    <span>Book a Free Consultation</span>
                    <ArrowRight size={14} />
                  </Link>
                  <a
                    href="https://wa.me/8613060850167"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm border border-white/20 transition-all inline-flex items-center justify-center gap-2"
                  >
                    Chat on WhatsApp (+86 130 6085 0167)
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Related Guides */}
          {guide.relatedGuides && guide.relatedGuides.length > 0 && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-lg sm:text-xl font-bold text-bera-pineDark">Continue Your Research</h3>
                <Link href="/blogs" className="text-xs sm:text-sm font-bold text-bera-terracotta hover:underline">
                  View All Blog Articles &rarr;
                </Link>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {guide.relatedGuides.map((rel, rIdx) => (
                  <Link
                    key={rIdx}
                    href={`/blogs/${rel.slug}`}
                    className="p-5 rounded-2xl bg-bera-ivory border border-bera-sand hover:border-bera-pine hover:shadow-soft transition-all group flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-[11px] font-bold text-bera-terracotta uppercase tracking-wider block mb-1">
                        {rel.category}
                      </span>
                      <h4 className="font-bold text-sm sm:text-base text-bera-pineDark group-hover:text-bera-pine transition-colors line-clamp-2 mb-2">
                        {rel.title}
                      </h4>
                      <p className="text-xs sm:text-[13px] text-bera-sage line-clamp-2">
                        {rel.description}
                      </p>
                    </div>
                    <span className="mt-4 text-xs sm:text-[13px] font-bold text-bera-pineDark group-hover:text-bera-terracotta flex items-center gap-1">
                      Read Article <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Back button */}
          <div className="pb-12 sm:pb-8 pt-2 flex justify-between items-center text-xs sm:text-sm font-bold text-bera-sage">
            <Link href="/blogs" className="inline-flex items-center gap-1.5 hover:text-bera-terracotta transition-colors">
              <ArrowLeft size={14} /> Back to All Blog Articles
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
