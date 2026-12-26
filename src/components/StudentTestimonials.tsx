"use client";

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { 
  Star, 
  ChevronLeft, 
  ChevronRight, 
  GraduationCap, 
  CheckCircle2, 
  Building2
} from 'lucide-react';

interface Testimonial {
  id: string;
  photoSrc: string;
  photoLabel: string;
  name: string;
  program: string;
  university: string;
  city: string;
  quote: string;
  year: string;
}

export default function StudentTestimonials() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const testimonials: Testimonial[] = [
    {
      id: "01",
      photoSrc: "",
      photoLabel: "Chinedu Okafor - Wuhan, China",
      name: "Chinedu Okafor (Lagos)",
      program: "Chinese Language & HSK Pathway",
      university: "Hankou University of Wuhan",
      city: "Wuhan, Hubei",
      quote: "Weltudy made my China admission from Lagos smooth and transparent. From university shortlisting to notarized WAEC checks and visa filing, every step was clear.",
      year: "Nigeria Cohort"
    },
    {
      id: "02",
      photoSrc: "",
      photoLabel: "Amina Ibrahim - Harbin, China",
      name: "Amina Ibrahim (Abuja)",
      program: "Chinese Language & Engineering Track",
      university: "Harbin Engineering University",
      city: "Harbin, Heilongjiang",
      quote: "From admission matching to campus dormitory reservation in Harbin, Weltudy explained every fee in RMB and Naira with complete honesty.",
      year: "Nigeria Cohort"
    },
    {
      id: "03",
      photoSrc: "",
      photoLabel: "Olumide Adeyemi - Shanghai, China",
      name: "Olumide Adeyemi (Ibadan)",
      program: "Clinical Medicine (MBBS)",
      university: "Shanghai Jiao Tong University",
      city: "Shanghai",
      quote: "Their advisors laid out medical university clinical standards and tuition budgets upfront. Ideal guidance for Nigerian students pursuing MBBS in China.",
      year: "Nigeria Cohort"
    },
    {
      id: "04",
      photoSrc: "",
      photoLabel: "Ngozi Eze - Harbin, China",
      name: "Ngozi Eze (Enugu)",
      program: "Chinese Language & HSK4 Route",
      university: "Harbin Engineering University",
      city: "Harbin, Heilongjiang",
      quote: "Clear breakdown of living costs and winter preparation before flying from Nigeria. The pre-departure checklist gave my parents total peace of mind.",
      year: "Nigeria Cohort"
    },
    {
      id: "05",
      photoSrc: "",
      photoLabel: "Sadiq Danjuma - Shenyang, China",
      name: "Sadiq Danjuma (Kano)",
      program: "Bachelor in Business & Trade",
      university: "Liaoning Communication University",
      city: "Shenyang, Liaoning",
      quote: "Fast replies on WhatsApp and clean tracking inside the official university portal. Weltudy is reliable for serious Nigerian applicants.",
      year: "Nigeria Cohort"
    },
    {
      id: "06",
      photoSrc: "",
      photoLabel: "Tunde Bakare - Ganzhou, China",
      name: "Tunde Bakare (Port Harcourt)",
      program: "Bachelor in International Trade & Economics",
      university: "Jiangxi University of Science and Technology",
      city: "Ganzhou, Jiangxi",
      quote: "They matched my WAEC profile to an English-taught Economics degree that fit our family budget and walked us safely through fee remittance.",
      year: "Nigeria Cohort"
    },
    {
      id: "07",
      photoSrc: "",
      photoLabel: "Fatima Abubakar - Harbin, China",
      name: "Fatima Abubakar (Kaduna)",
      program: "Foundation & Language Track",
      university: "Harbin Engineering University",
      city: "Harbin, Heilongjiang",
      quote: "Their review of my Foreigner Physical Examination and police clearance saved us weeks at the visa center in Abuja.",
      year: "Nigeria Cohort"
    },
    {
      id: "08",
      photoSrc: "",
      photoLabel: "Kofi Mensah - Shenyang, China",
      name: "Kofi Mensah (Accra, Ghana)",
      program: "Chinese Language Program",
      university: "Liaoning Communication University",
      city: "Shenyang, Liaoning",
      quote: "Accurate guidance on university arrival and dormitory registration. Having a direct China liaison desk on +86 WhatsApp helped on day one.",
      year: "West Africa Cohort"
    },
    {
      id: "09",
      photoSrc: "",
      photoLabel: "Amina Kouyaté - Shenyang, China",
      name: "Amina Kouyaté (Abidjan)",
      program: "International Trade & Economics",
      university: "Liaoning Communication University",
      city: "Shenyang, Liaoning",
      quote: "As a Francophone applicant coming from Côte d’Ivoire, Weltudy checked my translated Baccalauréat documents thoroughly before portal submission.",
      year: "Francophone Africa"
    },
    {
      id: "10",
      photoSrc: "",
      photoLabel: "David Kamau - Wuzhou, China",
      name: "David Kamau (Nairobi, Kenya)",
      program: "Bachelor in International Trade & Economics",
      university: "Wuzhou University",
      city: "Wuzhou, Guangxi",
      quote: "No exaggerated promises — scholarship tiers, semester timelines, and hostel rules were explained transparently before any deposit.",
      year: "East Africa Cohort"
    },
    {
      id: "11",
      photoSrc: "",
      photoLabel: "Emeka Nwosu - Hengyang, China",
      name: "Emeka Nwosu (Owerri)",
      program: "Bachelor in Civil Engineering",
      university: "University of South China",
      city: "Hengyang, Hunan",
      quote: "Solid support for engineering candidates. They verified my transcripts and tracked my JW202 issuance straight through to X1 visa stamping.",
      year: "Nigeria Cohort"
    },
    {
      id: "12",
      photoSrc: "",
      photoLabel: "Jean-Marc Ngassa - Wuzhou, China",
      name: "Jean-Marc Ngassa (Douala)",
      program: "Bachelor in Artificial Intelligence",
      university: "Wuzhou University",
      city: "Wuzhou, Guangxi",
      quote: "Applying for AI in China from Cameroon became straightforward with Weltudy’s structured timeline and JW202 preparation notes.",
      year: "Central Africa Cohort"
    },
    {
      id: "13",
      photoSrc: "",
      photoLabel: "Mariam Diallo - Changsha, China",
      name: "Mariam Diallo (Dakar)",
      program: "Modern Logistics Management",
      university: "Hunan Logistic College",
      city: "Changsha, Hunan",
      quote: "Consistent follow-up from document verification through airport arrival guidance in China. Well structured for African students.",
      year: "Francophone Africa"
    },
    {
      id: "14",
      photoSrc: "",
      photoLabel: "Ibrahim Musa - Dongguan, China",
      name: "Ibrahim Musa (Ilorin)",
      program: "Master in Mechanical Engineering",
      university: "Dongguan University of Technology",
      city: "Dongguan, Guangdong",
      quote: "Preparing my Master’s statement of purpose and scholarship file in Dongguan was straightforward thanks to Weltudy’s direct review.",
      year: "Nigeria Cohort"
    },
  ];

  // We duplicate the list to achieve a seamless, continuous infinite loop
  const duplicatedList = [...testimonials, ...testimonials];

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -360, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 360, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-16 sm:py-24 bg-bera-cream bg-pattern-section-dots border-t border-bera-sand relative overflow-hidden" id="testimonials">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 sm:mb-12 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-[11px] font-bold uppercase tracking-widest text-bera-terracotta block mb-2">
              Student Experiences
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-bera-pineDark tracking-tight mb-3 leading-[1.15]">
              Voices of Students in China
            </h2>
            <p className="text-sm sm:text-base text-bera-sage font-normal leading-relaxed">
              See how Nigerian students first — along with scholars across West Africa and wider Africa — navigated admissions and visa steps to China.
            </p>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-3 self-start md:self-end">
            <span className="text-xs text-bera-sage font-medium mr-2 hidden sm:inline-block">
              Hover to pause scroll
            </span>
            <button
              onClick={scrollLeft}
              className="w-11 h-11 rounded-full border border-bera-sand bg-white text-bera-pineDark shadow-soft flex items-center justify-center hover:bg-bera-pine hover:border-bera-pine hover:text-white transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={scrollRight}
              className="w-11 h-11 rounded-full border border-bera-sand bg-white text-bera-pineDark shadow-soft flex items-center justify-center hover:bg-bera-pine hover:border-bera-pine hover:text-white transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Infinite Scroll Marquee Container */}
      <div 
        ref={scrollContainerRef}
        className="w-full overflow-x-auto no-scrollbar py-4 cursor-grab active:cursor-grabbing relative z-10"
      >
        <div className="animate-marquee gap-6 px-4">
          {duplicatedList.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="w-[290px] sm:w-[360px] md:w-[385px] bg-white rounded-2xl p-4 sm:p-5 border border-bera-sand shadow-soft hover:shadow-card hover:-translate-y-1 hover:border-bera-pine transition-all duration-300 flex-shrink-0 flex flex-col justify-between group"
            >
              <div>
                {/* Header: Passport Photo Slot + Student Info */}
                <div className="flex items-center gap-3.5 mb-3 pb-3 border-b border-slate-200">
                  {/* Student Photo Avatar */}
                  <PassportPhotoFrame
                    photoSrc={item.photoSrc}
                    studentName={item.name}
                  />

                  {/* Name and Degree */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <span className="text-xs sm:text-[13px] font-extrabold text-bera-pineDark truncate block">
                        {item.name}
                      </span>
                      <CheckCircle2 size={13} className="text-bera-pine flex-shrink-0" />
                    </div>

                    <p className="text-xs font-semibold text-bera-terracotta leading-tight truncate">
                      {item.program}
                    </p>

                    <p className="text-[11px] text-bera-sage font-medium leading-tight mt-0.5 truncate">
                      {item.university}
                    </p>

                    <div className="flex items-center gap-1 text-[10px] text-slate-500 mt-0.5">
                      <Building2 size={10} className="flex-shrink-0" />
                      <span className="truncate">{item.city}</span>
                    </div>
                  </div>
                </div>

                {/* Star Rating */}
                <div className="flex items-center gap-0.5 mb-2 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} fill="currentColor" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-[13px] sm:text-sm text-slate-700 leading-snug sm:leading-relaxed font-normal italic relative">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              {/* Bottom Card Footer */}
              <div className="mt-3.5 pt-2.5 border-t border-slate-200 flex items-center justify-between text-xs font-semibold text-bera-sage">
                <span className="inline-flex items-center gap-1 text-bera-pine font-bold">
                  <GraduationCap size={13} />
                  <span>{item.year}</span>
                </span>
                <span className="text-slate-400 font-mono text-xs">
                  #{item.id}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * PassportPhotoFrame Component
 * Dedicated 254 x 236 aspect ratio frame for student passport photos
 * Gracefully falls back to a clean placeholder with initials if image not yet uploaded
 */
function PassportPhotoFrame({
  photoSrc,
  studentName,
}: {
  photoSrc: string;
  studentName: string;
}) {
  const [imgError, setImgError] = useState(false);

  // Extract initials
  const initials = studentName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

  return (
    <div className="relative w-14 h-16 sm:w-[60px] sm:h-[68px] flex-shrink-0 rounded-xl overflow-hidden border border-bera-pine/20 bg-bera-cream shadow-sm group-hover:border-bera-terracotta transition-colors">
      {photoSrc && !imgError ? (
        <Image
          src={encodeURI(photoSrc)}
          alt={studentName}
          fill
          sizes="(max-width: 640px) 64px, 70px"
          className="object-cover object-top"
          onError={() => setImgError(true)}
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-bera-pine via-[#0D2148] to-bera-pineDark flex items-center justify-center text-center p-1">
          <span className="text-base font-extrabold text-amber-300 tracking-tight font-serif">
            {initials}
          </span>
        </div>
      )}

      {/* Decorative Border */}
      <div className="absolute inset-0 border border-black/5 rounded-2xl pointer-events-none" />
    </div>
  );
}

