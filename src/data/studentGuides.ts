export interface StudentGuide {
  id: string;
  numericId?: string;
  title: string;
  pageTitle: string;
  searchDescription: string;
  category: string;
  badge: string;
  readTime: string;
  reviewedDate: string;
  image: string;
  excerpt: string;
  leadParagraph: string;
  sections: {
    heading: string;
    paragraphs: string[];
    checklist?: string[];
  }[];
  relatedGuides: {
    category: string;
    title: string;
    description: string;
    slug: string;
  }[];
}

export const studentGuides: StudentGuide[] = [
  {
    id: "foundation-in-china-after-waec-or-o-levels",
    numericId: "1",
    title: "Foundation in China After WAEC, NECO, or O-Levels: What to Check",
    pageTitle: "Foundation in China After WAEC, NECO, or O-Levels | Weltudy",
    searchDescription: "Check entry rules, bridge curricula, and degree progression guarantees before choosing a pre-university foundation year in China from Nigeria.",
    category: "Foundation",
    badge: "Student Journal / Foundation",
    readTime: "3 min read",
    reviewedDate: "12 October 2026",
    image: "/blogImage/04-foundation-in-china-after-waec-or-o-levels.jpg",
    excerpt: "Verify school credential recognition, age rules, and written degree progression criteria before enrolling in a foundation track in China.",
    leadParagraph: "Completing WAEC, NECO, NABTEB, or IGCSE O-Levels opens two distinct possibilities in China: direct undergraduate consideration where five strong credits satisfy faculty benchmarks, or a one-year foundation bridge designed to raise Mandarin fluency and science readiness. Never pay a tuition deposit for a preparatory seat without confirming in writing how that year translates into full degree enrolment.",
    sections: [
      {
        heading: "Separate direct degree entry from bridge programmes",
        paragraphs: [
          "Nigerian SSCE candidates with strong credits in Mathematics, English, Physics, and Chemistry can apply straight to many English-taught engineering and business bachelor programmes. By contrast, applicants transitioning to Chinese-taught faculties, recovering missed subject prerequisites, or entering earlier after O-Levels often consider an official International Foundation Certificate.",
          "Always confirm whether a programme sits under a university international college or a standalone training centre. Official university-run foundation tracks issue their own academic transcript upon completion."
        ]
      },
      {
        heading: "Inspect progression terms before paying fees",
        paragraphs: [
          "Ask three concrete questions: Does completing this foundation certificate qualify you for your chosen major at the same university? What minimum pass mark and attendance rate apply? And do degree seats require sitting CSCA exams or HSK Level 4 before September enrolment?",
          "Avoid vague promises that completing a foundation term automatically awards a full degree scholarship. Treat preparatory study and degree funding as separate decisions assessed on documented performance."
        ]
      },
      {
        heading: "Check passport age rules for Nigerian school leavers",
        paragraphs: [
          "Chinese visa and dormitory rules treat applicants under 18 carefully. Most universities require legal guardianship notarisation in China if a student has not yet turned 18 by registration day, while standard adult dorms begin at 18+. Verify your birth date against the autumn or spring reporting calendar early."
        ]
      },
      {
        heading: "Plan the extra year inside your Naira budget",
        paragraphs: [
          "Adding a one-year bridge adds tuition, campus room rent, residence permit renewal, and 10 to 12 months of living expenses before your four-year bachelor begins. Build both the bridge year and the full degree budget in RMB and Naira so your family sponsor knows the complete commitment upfront.",
          "Bring your WAEC/NECO result slip or statement of result to a Weltudy advisory session so an advisor can check whether direct Bachelor entry or a foundation route fits your grades more efficiently."
        ]
      }
    ],
    relatedGuides: [
      {
        category: "Eligibility",
        title: "Study in China After WAEC & NECO: Eligibility for Nigerian Students",
        description: "See how SSCE credits, subject mixes, MOI letters, and CSCA apply to direct bachelor entry.",
        slug: "study-in-china-after-waec-and-neco"
      },
      {
        category: "Intakes",
        title: "March or September Intake in China: Plan the Right Sequence",
        description: "Align spring preparation timing with September undergraduate application deadlines.",
        slug: "march-or-september-intake-in-china"
      },
      {
        category: "Costs",
        title: "Cost of Studying in China from Nigeria: Build a Complete RMB & NGN Budget",
        description: "Combine university fees, campus housing, meals, and pre-departure costs transparently.",
        slug: "study-in-china-cost-from-nigeria"
      }
    ]
  },
  {
    id: "full-scholarship-or-tuition-waiver",
    numericId: "2",
    title: "Full Scholarship or Tuition Waiver? Reading a China Offer Properly",
    pageTitle: "Full Scholarship or Tuition Waiver? Reading a China Offer | Weltudy",
    searchDescription: "Learn what Chinese scholarship tiers actually pay for—and how Nigerian families should model remaining housing, food, and travel bills.",
    category: "Scholarships",
    badge: "Student Journal / Scholarships",
    readTime: "3 min read",
    reviewedDate: "12 October 2026",
    image: "/blogImage/14-full-scholarship-or-tuition-waiver.jpg",
    excerpt: "Separate tuition waivers from full-ride awards covering dormitories and monthly stipends before committing to a Chinese university offer.",
    leadParagraph: "Admission banners often blur phrases like 'full scholarship', 'Type A/B award', and '100% tuition waiver'. For Nigerian and African students budgeting across currencies, that wording difference matters enormously. A 100% tuition waiver cancels lecture fees only—you may still owe campus dormitory fees, comprehensive medical insurance, flights from Lagos or Abuja, and monthly living allowances.",
    sections: [
      {
        heading: "Break every scholarship offer into five cost lines",
        paragraphs: [
          "Audit your official Admission Notice and Award Certificate line by line: Tuition fee, On-campus hostel accommodation, Comprehensive medical insurance (usually RMB 800/year), Monthly living stipend, and One-time visa or flight costs. Mark each item strictly as Covered, Partial, or Self-Paid rather than guessing."
        ]
      },
      {
        heading: "Verify annual renewal and GPA rules",
        paragraphs: [
          "Some provincial and institutional scholarships apply exclusively to your first academic year, after which continued funding depends on annual GPA and attendance reviews. Others lock full duration provided you maintain good academic standing and zero disciplinary infractions.",
          "Check also when monthly stipends are paid onto a Chinese bank card: disbursements frequently start one to two months after campus registration, so arriving students still need initial cash or card access."
        ]
      },
      {
        heading: "Compare net Naira cost with and without the award",
        paragraphs: [
          "Calculate a fallback budget where only confirmed coverage is deducted. If accommodation (RMB 3,000–8,000/yr) and monthly food/transport (RMB 1,200–2,000/mo) remain out of pocket, price those items in Naira alongside your sponsor's steady income capacity."
        ]
      },
      {
        heading: "Keep official letters cleanly archived",
        paragraphs: [
          "Rely solely on the written award document carrying the university international office or China Scholarship Council stamp. Never pay third-party fees claiming guaranteed scholarship upgrades. Weltudy reviews scholarship wording alongside families so every figure is clear before deposit payment."
        ]
      }
    ],
    relatedGuides: [
      {
        category: "Costs",
        title: "Cost of Studying in China from Nigeria: Build a Complete RMB & NGN Budget",
        description: "Combine university fees, campus housing, meals, and pre-departure costs transparently.",
        slug: "study-in-china-cost-from-nigeria"
      },
      {
        category: "Scholarships",
        title: "CSC Scholarship for Nigerian Students: Channels, Agencies & Deadlines",
        description: "Compare Type A bilateral channels and Type B university portals accurately.",
        slug: "csc-scholarship-for-nigerian-students"
      },
      {
        category: "Intakes",
        title: "March or September Intake in China: Plan the Right Sequence",
        description: "Coordinate preparation intakes with main scholarship application deadlines.",
        slug: "march-or-september-intake-in-china"
      }
    ]
  },
  {
    id: "china-student-visa-from-nigeria",
    numericId: "3",
    title: "China Student Visa from Nigeria: X1/X2 Rules & Abuja/Lagos Prep",
    pageTitle: "China Student Visa from Nigeria: X1/X2 Rules & Prep | Weltudy",
    searchDescription: "Understand X1 vs X2 Chinese study visas, JW201/JW202/DQ forms, police character clearance, and embassy submission steps in Abuja and Lagos.",
    category: "Visa and Arrival",
    badge: "Student Journal / Visa and Arrival",
    readTime: "3 min read",
    reviewedDate: "12 October 2026",
    image: "/blogImage/18-china-student-visa-from-nigeria.jpg",
    excerpt: "Organize your JW202/DQ study authorization, medical record, police clearance, and Abuja or Lagos submission pack smoothly.",
    leadParagraph: "Receiving a Chinese university Admission Notice is step one; securing visa entry clearance in Nigeria is a distinct stage governed by diplomatic mission procedures. Whether submitting through the Chinese Embassy in Abuja, the Consulate-General in Lagos, or an authorized African visa centre, verify category rules and document authentication early so you do not miss campus reporting.",
    sections: [
      {
        heading: "Choose correctly between X1 and X2 categories",
        paragraphs: [
          "Standard immigration guidance separates X1 visas for study periods exceeding 180 days (full degree tracks and one-year language programmes) from X2 visas for short-term courses of 180 days or fewer. Your original JW201, JW202, or short-term DQ form indicates your authorized duration."
        ]
      },
      {
        heading: "Assemble your Nigeria embassy checklist cleanly",
        paragraphs: [
          "Confirm current requirements directly before booking flights: international passport valid for 12+ months (minimum 6 months with blank visa pages), original Admission Notice, printed digital or original JW201/JW202 form, properly signed Foreigner Physical Examination Record (for X1 applicants), and authentic Nigeria Police Force Character Clearance Certificate where requested.",
          "Check whether supporting academic certificates or sponsor bank statements require notarisation and Ministry of Foreign Affairs authentication ahead of submission."
        ]
      },
      {
        heading: "Prepare for campus arrival and the 30-day residence permit",
        paragraphs: [
          "X1 visa holders enter China for initial registration and must convert their entry visa into a Foreigner Residence Permit at the local Exit-Entry Administration within 30 days of landing. Universities coordinate campus health re-checks and registration letters—keep buffer funds in RMB or accessible cards for permit fees (typically RMB 400–800) and dorm deposits."
        ]
      },
      {
        heading: "Work from official confirmations before buying tickets",
        paragraphs: [
          "Double-check passport name spelling against your Admission Notice and JW202 before dispatch—request corrections from the university immediately if any digit differs. Only lock non-refundable flights departing Lagos or Abuja once your visa sticker is physically stamped in your passport."
        ]
      }
    ],
    relatedGuides: [
      {
        category: "Applications",
        title: "China University Application Documents: Nigeria & Africa Checklist",
        description: "Organize readable transcripts, notarizations, and portal scans without errors.",
        slug: "china-university-application-documents"
      },
      {
        category: "Costs",
        title: "Cost of Studying in China from Nigeria: Build a Complete RMB & NGN Budget",
        description: "Model tuition, accommodation, flights, and settling-in cash cleanly.",
        slug: "study-in-china-cost-from-nigeria"
      },
      {
        category: "University Choice",
        title: "How to Choose a City in China for Your Studies",
        description: "Match academic curriculum, climate, halal/international dining, and living costs.",
        slug: "how-to-choose-a-city-in-china"
      }
    ]
  },
  {
    id: "china-university-application-documents",
    numericId: "4",
    title: "China University Application Documents: Nigeria & Africa Checklist",
    pageTitle: "China University Application Documents: Nigeria Checklist | Weltudy",
    searchDescription: "Prepare compliant passport scans, WAEC/NECO/Baccalauréat transcripts, MOI letters, physical forms, and police clearance without delays.",
    category: "Applications",
    badge: "Student Journal / Applications",
    readTime: "3 min read",
    reviewedDate: "12 October 2026",
    image: "/blogImage/17-china-university-application-documents.jpg",
    excerpt: "Organize clean scans, notarized certificates, medical forms, and non-criminal clearance before filing into Chinese university portals.",
    leadParagraph: "Most admission delays happen not because grades are weak, but because uploaded PDFs are cropped, blurred, expired, or inconsistent across forms. Every Chinese university portal follows its own international notice—use the official checklist for your specific intake and prepare high-resolution colour scans from day one.",
    sections: [
      {
        heading: "Core identity and academic records",
        paragraphs: [
          "Start with your clear international passport bio page showing at least 12 months of remaining validity. Pair it with complete academic certificates and full subject transcripts: WAEC, NECO, NABTEB, IJMB, or A-Levels for Nigerian undergraduates; Baccalauréat and official French-to-English translations for Francophone African applicants; or Bachelor degree certificates and full transcripts for Master's candidates."
        ]
      },
      {
        heading: "Keep names identical across every document",
        paragraphs: [
          "Ensure surname, middle name, and date of birth match across your Nigerian National ID/NIN records, passport, WAEC/NECO certificate, and university transcripts. Where an affidavit of name order or minor correction is legitimately required, obtain proper legal documentation rather than editing any scan."
        ]
      },
      {
        heading: "Health, character clearance, and financial proof",
        paragraphs: [
          "Complete the official Foreigner Physical Examination Form at a recognized hospital with stamped blood test, X-ray, and ECG attachments dated within the last six months. Obtain an authentic Police Character Certificate when required, and prepare sponsor bank statements demonstrating capacity in Naira or USD for non-scholarship tracks."
        ]
      },
      {
        heading: "Clean naming and portal tracking",
        paragraphs: [
          "Save files as readable colour PDFs labelled clearly (for example, Passport_Chinedu_Okafor.pdf or WAEC_Statement_Okafor.pdf) within portal file-size limits. Keep your own verified email active so admissions officers' supplementary requests reach you immediately."
        ]
      }
    ],
    relatedGuides: [
      {
        category: "Getting Started",
        title: "Study in China from Nigeria: Your Complete Admissions Roadmap",
        description: "Move systematically from qualification check to portal submission and departure.",
        slug: "study-in-china-from-nigeria-roadmap"
      },
      {
        category: "Postgraduate",
        title: "Master’s in China from Nigeria: Focused Application Guide",
        description: "Align BSc/HND top-up credentials, study proposals, and CSC deadlines.",
        slug: "masters-in-china-from-nigeria"
      },
      {
        category: "Visa and Arrival",
        title: "China Student Visa from Nigeria: X1/X2 Rules & Abuja/Lagos Prep",
        description: "Navigate JW202 issuance, physical checks, and Nigerian visa submission.",
        slug: "china-student-visa-from-nigeria"
      }
    ]
  },
  {
    id: "how-to-choose-a-city-in-china",
    numericId: "5",
    title: "How to Choose a City in China for Your Studies",
    pageTitle: "How to Choose a City in China for Your Studies | Weltudy",
    searchDescription: "Weigh campus location, tuition affordability, climate, halal and African groceries, and transport links before shortlisting cities in China.",
    category: "University Choice",
    badge: "Student Journal / University Choice",
    readTime: "3 min read",
    reviewedDate: "12 October 2026",
    image: "/blogImage/10-how-to-choose-a-city-in-china.jpg",
    excerpt: "Look beyond skyline photos—evaluate curriculum quality, monthly living expenses, weather, and campus community support across Chinese cities.",
    leadParagraph: "Mega-cities like Beijing, Shanghai, and Guangzhou dominate attention, yet second-tier university hubs such as Nanjing, Wuhan, Harbin, Jinan, and Wenzhou often deliver strong engineering or medical labs alongside substantially lower living and dormitory expenses. Let the accredited programme fit lead your shortlist, then evaluate everyday city logistics.",
    sections: [
      {
        heading: "Compare living costs realistically across tiers",
        paragraphs: [
          "Tier-1 metropolises offer dense African and international communities plus major transit hubs, but dorms and off-campus groceries cost more monthly. Tier-2 university cities frequently charge RMB 3,000–5,500 per year for clean double dormitories and allow comfortable student food budgets around RMB 1,000–1,500 per month."
        ]
      },
      {
        heading: "Verify which campus hosts your exact major",
        paragraphs: [
          "Many Chinese universities operate suburban science or medical campuses 40–60 minutes from the main administrative address. Check the international admissions page for your exact major campus, dormitory type, kitchen facilities, and proximity to halal canteens or African/international food suppliers."
        ]
      },
      {
        heading: "Account for northern winters vs southern humidity",
        paragraphs: [
          "Northern hubs like Harbin, Shenyang, and Beijing experience freezing, snowy winters (though campuses feature full indoor central heating) requiring proper thermal coats upon arrival. Southern cities like Guangzhou, Fuzhou, and Wuzhou stay warm and humid closer to West African temperatures for much of the year."
        ]
      },
      {
        heading: "Score 3–4 realistic choices side by side",
        paragraphs: [
          "Rank each shortlisted city across academic strength, total RMB + Naira first-year cost, international student office responsiveness, and flight access from Lagos or Abuja. Weltudy helps Nigerian and African families compare these trade-offs honestly before submitting."
        ]
      }
    ],
    relatedGuides: [
      {
        category: "University Choice",
        title: "Universities in Guangzhou: Planning Guide for African & Nigerian Students",
        description: "Explore southern China's major trade hub, English degrees, and campus living logistics.",
        slug: "universities-in-guangzhou"
      },
      {
        category: "Costs",
        title: "Cost of Studying in China from Nigeria: Build a Complete RMB & NGN Budget",
        description: "Compare tuition, hostel fees, and living stipends accurately across Chinese cities.",
        slug: "study-in-china-cost-from-nigeria"
      },
      {
        category: "Programs",
        title: "English-Taught Programs in China: Checking Degree Quality",
        description: "Verify curriculum structure, clinical medium, and admissions tables properly.",
        slug: "english-taught-programs-in-china"
      }
    ]
  },
  {
    id: "csc-scholarship-for-nigerian-students",
    numericId: "6",
    title: "CSC Scholarship for Nigerian Students: Channels, Agencies & Deadlines",
    pageTitle: "CSC Scholarship for Nigerian Students: Channels & Tips | Weltudy",
    searchDescription: "Understand Chinese Government Scholarship Type A vs Type B, Nigeria bilateral channels, agency numbers, and competitive study-plan structure.",
    category: "Scholarships",
    badge: "Student Journal / Scholarships",
    readTime: "3 min read",
    reviewedDate: "12 October 2026",
    image: "/blogImage/13-csc-scholarship-for-nigerian-students.jpg",
    excerpt: "Separate Nigeria bilateral Type A nominations from direct Type B university applications so you never miss the right CSC window.",
    leadParagraph: "The Chinese Government Scholarship (CSC) draws intense interest from Nigerian, Ghanaian, Kenyan, and Francophone African scholars each intake—yet confusion between Type A (bilateral dispatching agencies such as the Federal Scholarship Board / embassy route) and Type B (direct designated university portal awards) costs candidates entire cycles. Always verify the exact active call for your nationality and year.",
    sections: [
      {
        heading: "Understand Type A vs Type B application routes",
        paragraphs: [
          "Type A is coordinated through designated national dispatching authorities or the Chinese Embassy under bilateral quotas—covering undergraduate and postgraduate tracks depending on the annual call, usually closing early between December and February.",
          "Type B focuses predominantly on Master's and PhD high-level postgraduate applicants applying directly into designated Chinese universities' CSC agency portals, often closing between February and April."
        ]
      },
      {
        heading: "Keep scholarship and university portals aligned",
        paragraphs: [
          "Most universities require you to submit both a university online application AND the official CSC system form using their unique Agency Number. Confirm whether a pre-admission letter or prospective Chinese supervisor's acceptance letter is mandatory or strengthens your file before submission."
        ]
      },
      {
        heading: "Build a persuasive academic study plan",
        paragraphs: [
          "Avoid recycled generic essays praising China's economy. Postgraduate reviewers look for specific research focus, methodological readiness, and a clear link to faculty expertise. Nigerian Master's and PhD applicants should back their claims with transcripts, final-year thesis abstracts, and two genuine academic reference letters."
        ]
      },
      {
        heading: "Pair ambitious CSC targets with backup funding tiers",
        paragraphs: [
          "Because full CSC funding is highly competitive nationwide, build a two-tier application plan combining Type B or provincial government scholarships alongside strong university merit tuition waivers. Weltudy helps review your profile early so your file enters competitive portals on schedule."
        ]
      }
    ],
    relatedGuides: [
      {
        category: "Scholarships",
        title: "Full Scholarship or Tuition Waiver? Reading a China Offer Properly",
        description: "Verify coverage, dorm rules, and renewal terms before accepting any award.",
        slug: "full-scholarship-or-tuition-waiver"
      },
      {
        category: "Postgraduate",
        title: "Master’s in China from Nigeria: Focused Application Guide",
        description: "Prepare competitive transcripts, supervisor outreach, and research proposals.",
        slug: "masters-in-china-from-nigeria"
      },
      {
        category: "Applications",
        title: "China University Application Documents: Nigeria & Africa Checklist",
        description: "Ensure transcripts, medical forms, and notarizations meet CSC standards.",
        slug: "china-university-application-documents"
      }
    ]
  },
  {
    id: "csca-for-nigerian-and-african-students",
    numericId: "7",
    title: "CSCA for Nigerian & African Students: What to Check Before Testing",
    pageTitle: "CSCA Exam Guide for Nigerian & African Students | Weltudy",
    searchDescription: "Check required CSCA subjects (Maths, Physics, Chemistry), West Africa Time (WAT) conversion from Beijing time, and registration prep.",
    category: "CSCA",
    badge: "Student Journal / CSCA",
    readTime: "3 min read",
    reviewedDate: "12 October 2026",
    image: "/blogImage/15-csca-for-nigerian-and-african-students.jpg",
    excerpt: "Confirm which CSCA subjects your Chinese bachelor degree requires and convert Beijing exam schedules accurately to Nigeria WAT.",
    leadParagraph: "The China Scholastic Competency Assessment (CSCA) plays a growing role in international undergraduate admissions and scholarship evaluations across Chinese universities. For Nigerian SSCE/JAMB candidates and wider African school leavers, checking exact faculty requirements and time zones before registering avoids costly scheduling errors.",
    sections: [
      {
        heading: "Check faculty requirements before choosing papers",
        paragraphs: [
          "CSCA evaluates readiness across Mathematics, Physics, Chemistry, and Professional Chinese (Humanities or STEM). Engineering, Computer Science, and Clinical Medicine faculties typically emphasize Mathematics plus Physics or Chemistry depending on the university's published table. Do not assume an English-medium degree skips CSCA unless written policy confirms it."
        ]
      },
      {
        heading: "Keep CSCA separate from IELTS or MOI proof",
        paragraphs: [
          "CSCA tests subject aptitude, not general English fluency. Having an English Medium of Instruction certificate from a Nigerian secondary school or an IELTS score does not replace a mandatory Mathematics or Science CSCA requirement."
        ]
      },
      {
        heading: "Convert Beijing test windows to Nigeria time (WAT)",
        paragraphs: [
          "Official CSCA announcements publish timings in Beijing Time (UTC+8). Nigerian West Africa Time (WAT, UTC+1) sits seven hours behind Beijing, meaning morning China sessions can land very early morning in Nigeria, and afternoon sessions land around mid-morning WAT. Always confirm your converted exam slot and remote proctoring setup several days prior."
        ]
      },
      {
        heading: "Prepare passport identity details beforehand",
        paragraphs: [
          "Your CSCA registration profile must match your international passport name and number accurately. Bring your intended university shortlist to a Weltudy session to check which test window aligns with your March or September target intake."
        ]
      }
    ],
    relatedGuides: [
      {
        category: "CSCA",
        title: "Four-Week CSCA Revision Schedule for WAEC & A-Level Applicants",
        description: "Turn existing SSCE science and maths strengths into structured CSCA test readiness.",
        slug: "four-week-csca-study-plan"
      },
      {
        category: "Eligibility",
        title: "Study in China After WAEC & NECO: Eligibility for Nigerian Students",
        description: "Combine strong SSCE credits with CSCA and English proof cleanly.",
        slug: "study-in-china-after-waec-and-neco"
      },
      {
        category: "Programs",
        title: "English-Taught Programs in China: Checking Degree Quality",
        description: "Verify international degree tables before selecting target majors.",
        slug: "english-taught-programs-in-china"
      }
    ]
  },
  {
    id: "four-week-csca-study-plan",
    numericId: "8",
    title: "Four-Week CSCA Revision Schedule for WAEC & A-Level Applicants",
    pageTitle: "Four-Week CSCA Study Plan for Nigerian Students | Weltudy",
    searchDescription: "An adaptable four-week study sequence helping Nigerian WAEC, NECO, and A-Level graduates bridge into CSCA Mathematics, Physics, and Chemistry.",
    category: "CSCA",
    badge: "Student Journal / CSCA",
    readTime: "3 min read",
    reviewedDate: "12 October 2026",
    image: "/blogImage/16-four-week-csca-study-plan.jpg",
    excerpt: "Bridge your Nigerian WAEC/NECO or JAMB STEM foundation into the CSCA format using an organized four-week diagnostic schedule.",
    leadParagraph: "Strong Nigerian science and further-mathematics students already cover much of the quantitative foundation tested on undergraduate entrance papers, yet terminology differences and strict time pacing trip up unprepared candidates. Use this illustrative four-week blueprint alongside the official CSCA syllabus—expanding to six or eight weeks if core topics feel rusty.",
    sections: [
      {
        heading: "Week 1: Audit your WAEC vs CSCA syllabus gaps",
        paragraphs: [
          "Download the current CSCA syllabus for your required papers and compare each topic against your SSCE/JAMB notes. Label topics cleanly as Confident, Needs Refresh, or Unfamiliar so you focus energy on genuine blind spots rather than re-reading chapters you already score highly on."
        ]
      },
      {
        heading: "Week 2: Rebuild core formulas and problem wording",
        paragraphs: [
          "Dedicate focused 60- to 90-minute daily sessions to rebuilding weak algebra, calculus, mechanics, electrostatics, or stoichiometry concepts. Pay close attention to international notation and English/Chinese problem phrasing differences used in CSCA questions."
        ]
      },
      {
        heading: "Week 3: Practise timed multiple-choice error logs",
        paragraphs: [
          "Work through legitimate practice sets under realistic timer limits. Track every missed question in a small error log noting whether the slip came from a conceptual gap, formula recall, or rushed arithmetic—and re-solve missed problems 48 hours later."
        ]
      },
      {
        heading: "Week 4: Tech check, passport audit, and WAT test readiness",
        paragraphs: [
          "Test your laptop webcam, stable Nigerian fibre/4G backup internet, quiet desk lighting, and browser setup ahead of online sessions, or verify test-centre instructions early. Double-check converted WAT start times and keep your valid passport ready beside you."
        ]
      }
    ],
    relatedGuides: [
      {
        category: "CSCA",
        title: "CSCA for Nigerian & African Students: What to Check Before Testing",
        description: "Confirm required subject papers and Beijing-to-WAT timing differences.",
        slug: "csca-for-nigerian-and-african-students"
      },
      {
        category: "Applications",
        title: "China University Application Documents: Nigeria & Africa Checklist",
        description: "Prepare clean transcripts, notarizations, and portal scans without delays.",
        slug: "china-university-application-documents"
      },
      {
        category: "Eligibility",
        title: "Study in China After WAEC & NECO: Eligibility for Nigerian Students",
        description: "Verify how WAEC/NECO grades combine with CSCA test windows.",
        slug: "study-in-china-after-waec-and-neco"
      }
    ]
  },
  {
    id: "english-taught-programs-in-china",
    numericId: "9",
    title: "English-Taught Programs in China: Checking Degree Quality",
    pageTitle: "English-Taught Programs in China: Quality & Rules | Weltudy",
    searchDescription: "How Nigerian and African applicants confirm genuine English-medium instruction, lab facilities, and accreditation across Chinese faculties.",
    category: "Programs",
    badge: "Student Journal / Programs",
    readTime: "3 min read",
    reviewedDate: "12 October 2026",
    image: "/blogImage/05-english-taught-programs-in-china.jpg",
    excerpt: "Verify teaching language, faculty accreditation, and clinical or engineering curricula before selecting an English-medium Chinese degree.",
    leadParagraph: "Having an English-language admissions website does not guarantee every degree inside a Chinese university is taught in English. Some faculties teach purely in English throughout, some blend Chinese foundation courses during hospital placements, and others list Chinese-only majors next to English cohorts. Checking the international programme table upfront prevents costly surprises.",
    sections: [
      {
        heading: "Verify exact degree title and medium code",
        paragraphs: [
          "Write down the precise programme code, award type (Bachelor of Engineering, BSc, MBBS, MBA, MSc), teaching language, and campus listed inside the current year's International Admissions Prospectus rather than trusting generic third-party lists."
        ]
      },
      {
        heading: "Confirm mandatory Mandarin modules inside English degrees",
        paragraphs: [
          "Even inside 100% English-taught degrees, China's Ministry of Education normally includes introductory Chinese language and culture courses so graduates can handle daily campus life or clinical communication in upper years. For MBBS, check the required HSK level before clinical rotations begin."
        ]
      },
      {
        heading: "Review global career and NYSC / licensing alignment",
        paragraphs: [
          "Nigerian undergraduates returning for NYSC, postgraduate study abroad, or regulated professions (medicine, pharmacy, civil engineering) should confirm university public accreditation and minimum credit duration cleanly before enrolment."
        ]
      },
      {
        heading: "Compare 2–3 accredited programmes objectively",
        paragraphs: [
          "Place tuition, hostel rates, entry test requirements, and city logistics side by side in one sheet. Weltudy helps Nigerian and African candidates filter accredited English-medium programmes across Beijing, Shanghai, Nanjing, Wuhan, Guangzhou, and Harbin."
        ]
      }
    ],
    relatedGuides: [
      {
        category: "Language",
        title: "Study in China Without IELTS? MOI Letters & Interview Rules",
        description: "Understand when Nigerian school proficiency letters replace IELTS or TOEFL.",
        slug: "study-in-china-without-ielts"
      },
      {
        category: "Eligibility",
        title: "Study in China After WAEC & NECO: Eligibility for Nigerian Students",
        description: "Review subject requirements for engineering, business, and health tracks.",
        slug: "study-in-china-after-waec-and-neco"
      },
      {
        category: "University Choice",
        title: "How to Choose a City in China for Your Studies",
        description: "Balance campus cost, community, and academic strength.",
        slug: "how-to-choose-a-city-in-china"
      }
    ]
  },
  {
    id: "study-in-china-without-ielts",
    numericId: "10",
    title: "Study in China Without IELTS? MOI Letters & Interview Rules",
    pageTitle: "Study in China Without IELTS for Nigerians | Weltudy",
    searchDescription: "How Medium of Instruction (MOI) certificates, WAEC English grades, and university interviews work for Nigerian and African students in China.",
    category: "Language",
    badge: "Student Journal / Language",
    readTime: "3 min read",
    reviewedDate: "12 October 2026",
    image: "/blogImage/07-study-in-china-without-ielts.jpg",
    excerpt: "Learn which Chinese universities accept Nigerian English Proficiency / MOI letters or admissions interviews instead of IELTS.",
    leadParagraph: "Because English is Nigeria's official language of instruction across secondary schools and universities, many Chinese institutions accept an official Medium of Instruction (MOI) letter—alongside solid WAEC/NECO English grades—in place of IELTS or TOEFL. However, acceptance rules vary by university and especially by scholarship tier, and Francophone African applicants face different criteria.",
    sections: [
      {
        heading: "Understand what makes an MOI letter valid",
        paragraphs: [
          "A genuine MOI or English Proficiency Certificate must be printed on official school or university letterhead, stamped and signed by your principal or registrar, confirming that your completed qualification was instructed and examined in English. Self-funded undergraduate portals frequently accept this document smoothly alongside your WAEC/NECO certificate."
        ]
      },
      {
        heading: "Notice when IELTS, TOEFL, or an interview is still required",
        paragraphs: [
          "Top C9 League research faculties, national CSC scholarship tracks, and applicants coming from French-medium high schools in Côte d'Ivoire, Senegal, or Togo may still be asked for valid IELTS/TOEFL scores or an online admissions video interview to confirm spoken English readiness."
        ]
      },
      {
        heading: "Prepare for campus interview assessments",
        paragraphs: [
          "Several Chinese admissions offices run brief 10- to 15-minute video interviews covering your motivation, chosen major fundamentals, and self-funded or scholarship budget clarity. Practising crisp spoken answers before scheduling your interview raises approval confidence noticeably."
        ]
      },
      {
        heading: "Confirm the exact rule per university in advance",
        paragraphs: [
          "Never treat 'no IELTS needed' as a blanket rule for all 130+ institutions. Check the current admission guide or ask a Weltudy advisor to confirm whether your exact degree route requires a test score, an MOI letter, or an internal assessment."
        ]
      }
    ],
    relatedGuides: [
      {
        category: "Programs",
        title: "English-Taught Programs in China: Checking Degree Quality",
        description: "Verify international programme catalogues and English teaching standards.",
        slug: "english-taught-programs-in-china"
      },
      {
        category: "Scholarships",
        title: "CSC Scholarship for Nigerian Students: Channels, Agencies & Deadlines",
        description: "Check whether CSC Type A/B calls specify IELTS or university waivers.",
        slug: "csc-scholarship-for-nigerian-students"
      },
      {
        category: "Postgraduate",
        title: "Master’s in China from Nigeria: Focused Application Guide",
        description: "Prepare university-issued MOI certificates and postgraduate files cleanly.",
        slug: "masters-in-china-from-nigeria"
      }
    ]
  },
  {
    id: "chinese-language-course-or-foundation",
    numericId: "11",
    title: "Chinese Language Course or Foundation in China: Picking Your Track",
    pageTitle: "Chinese Language vs Foundation in China | Weltudy",
    searchDescription: "Compare non-degree Mandarin language study (HSK) with academic foundation years for Nigerian, Anglophone, and Francophone African applicants.",
    category: "Foundation",
    badge: "Student Journal / Foundation",
    readTime: "3 min read",
    reviewedDate: "12 October 2026",
    image: "/blogImage/06-chinese-language-course-or-foundation.jpg",
    excerpt: "Decide between a one-semester or one-year Mandarin immersion course and an academic foundation year based on your degree goal.",
    leadParagraph: "If your chosen Chinese degree runs in Mandarin, if you are applying from a Francophone high school building language skills first, or if you want intensive immersion via a Spring-to-September pathway, preparatory study in China comes in two distinct forms: Chinese Language Programmes (HSK) and Academic Foundation Years.",
    sections: [
      {
        heading: "Mandarin Language & HSK immersion programmes",
        paragraphs: [
          "Non-degree Chinese language courses focus 100% on listening, speaking, reading, character writing, and HSK exam prep (targeting HSK 4 or HSK 5 within 1–2 semesters). They suit students planning Chinese-taught degrees, professionals adding Mandarin for West Africa–China trade, or March intake scholars warming up for September campus life."
        ]
      },
      {
        heading: "Academic Foundation & STEM bridge tracks",
        paragraphs: [
          "Academic foundations teach core college Mathematics, Physics, Chemistry, Computer Literacy, or Medical terminology alongside starter Mandarin. They serve O-Level / post-SSCE students needing an accredited bridge or technical transition into competitive Bachelor faculties."
        ]
      },
      {
        heading: "Verify degree progression before booking",
        paragraphs: [
          "Confirm whether completing your preparatory semester grants streamlined admission into September Bachelor degrees or requires fresh CSCA scores and separate scholarship evaluations. Separate language completion from degree funding cleanly."
        ]
      }
    ],
    relatedGuides: [
      {
        category: "Foundation",
        title: "Foundation in China After WAEC, NECO, or O-Levels: What to Check",
        description: "Verify qualification recognition and progression guarantees cleanly.",
        slug: "foundation-in-china-after-waec-or-o-levels"
      },
      {
        category: "Intakes",
        title: "March or September Intake in China: Plan the Right Sequence",
        description: "Compare direct September enrolment vs Spring language pathways.",
        slug: "march-or-september-intake-in-china"
      },
      {
        category: "CSCA",
        title: "Four-Week CSCA Revision Schedule for WAEC & A-Level Applicants",
        description: "Build structured preparation ahead of undergraduate assessment.",
        slug: "four-week-csca-study-plan"
      }
    ]
  },
  {
    id: "march-or-september-intake-in-china",
    numericId: "12",
    title: "March or September Intake in China: Plan the Right Sequence",
    pageTitle: "March vs September Intake in China for Nigeria | Weltudy",
    searchDescription: "Understand the difference between China’s March Spring intake and September Autumn main degree intake for Nigerian and African students.",
    category: "Intakes",
    badge: "Student Journal / Intakes",
    readTime: "3 min read",
    reviewedDate: "12 October 2026",
    image: "/blogImage/03-march-or-september-intake-in-china.jpg",
    excerpt: "Choose between direct September degree entry and March Spring Mandarin pathways without missing scholarship or visa timelines.",
    leadParagraph: "China operates two major admission windows each year: the main Autumn intake in September—when virtually all degree majors and government scholarships open—and the Spring intake in March, focused predominantly on Chinese language courses and select undergraduate tracks. Knowing how these calendars fit Nigerian academic timelines keeps your year on track.",
    sections: [
      {
        heading: "September Intake: Full degrees & major scholarships",
        paragraphs: [
          "September represents China's primary academic year start. English-taught Bachelor's, MBBS, Master's, and PhD programmes—plus CSC and provincial scholarships—cluster around September entry, with portals typically opening between November and May."
        ]
      },
      {
        heading: "March Intake: Language pathways & immediate departure",
        paragraphs: [
          "Nigerian WAEC/NECO graduates finishing results mid-year often use March to start an intensive one-semester Mandarin course (such as Spring pathway routes), settle into Chinese student life early, build HSK foundations, and submit September degree applications directly while already on campus."
        ]
      },
      {
        heading: "Align deadlines backward by at least 4 months",
        paragraphs: [
          "Allow realistic time for notarising documents, medical exams, JW202 generation (often 3–6 weeks after acceptance), and Abuja/Lagos X1 visa stamping before flight dates. Submitting early inside portal windows leaves zero panic ahead of orientation week."
        ]
      }
    ],
    relatedGuides: [
      {
        category: "Foundation",
        title: "Chinese Language Course or Foundation in China: Picking Your Track",
        description: "Match your Spring or Autumn preparation choice to clear academic goals.",
        slug: "chinese-language-course-or-foundation"
      },
      {
        category: "Foundation",
        title: "Foundation in China After WAEC, NECO, or O-Levels: What to Check",
        description: "Verify entry qualifications and progression criteria ahead of enrolment.",
        slug: "foundation-in-china-after-waec-or-o-levels"
      },
      {
        category: "Scholarships",
        title: "Full Scholarship or Tuition Waiver? Reading a China Offer Properly",
        description: "Understand how September award notices and cash flow work.",
        slug: "full-scholarship-or-tuition-waiver"
      }
    ]
  },
  {
    id: "masters-in-china-from-nigeria",
    numericId: "13",
    title: "Master’s in China from Nigeria: Focused Application Guide",
    pageTitle: "Master’s in China from Nigeria: Admissions & CSC | Weltudy",
    searchDescription: "Prepare BSc/HND academic records, recommendation letters, supervisor outreach, and scholarship files for Master’s degrees in China.",
    category: "Postgraduate",
    badge: "Student Journal / Postgraduate",
    readTime: "3 min read",
    reviewedDate: "12 October 2026",
    image: "/blogImage/09-masters-in-china-from-nigeria.jpg",
    excerpt: "Match your Nigerian Bachelor’s or HND+PGD academic record, study plan, and supervisor strategy to top Chinese postgraduate programmes.",
    leadParagraph: "Nigerian Bachelor's graduates aiming for Master's or PhD programmes in China enjoy strong scholarship prospects—from Type B university nominations to provincial tuition waivers—provided their transcripts, academic recommendation letters, and research study plans align clearly with faculty requirements.",
    sections: [
      {
        heading: "Academic qualification & grade clarity",
        paragraphs: [
          "Chinese graduate schools typically seek a recognized four- or five-year Bachelor's degree (First Class or Second Class Upper/strong Lower depending on the programme) accompanied by an official university transcript showing full credit grades. HND holders should confirm upfront whether a specific university accepts HND directly or requires a Nigerian PGD/top-up degree for Master's admission."
        ]
      },
      {
        heading: "Prepare strong referee letters & study proposals",
        paragraphs: [
          "Most Master's and CSC portals require two recommendation letters from Associate Professors or Professors who taught your undergraduate courses, signed on official departmental letterhead. Pair these with an 800- to 1,500-word Study Plan connecting your past project or NYSC/industry experience to specific Chinese faculty labs."
        ]
      },
      {
        heading: "When supervisor pre-acceptance helps",
        paragraphs: [
          "For research-heavy STEM Master's and PhD slots, contacting professors with a concise academic email + CV to obtain a Supervisor Acceptance Letter strengthens institutional CSC Type B competitiveness considerably. Keep scholarship and self-funded options mapped clearly before deadlines close."
        ]
      }
    ],
    relatedGuides: [
      {
        category: "Scholarships",
        title: "CSC Scholarship for Nigerian Students: Channels, Agencies & Deadlines",
        description: "Compare Type A and Type B Master's/PhD scholarship pathways.",
        slug: "csc-scholarship-for-nigerian-students"
      },
      {
        category: "Language",
        title: "Study in China Without IELTS? MOI Letters & Interview Rules",
        description: "Check whether your Nigerian university MOI certificate meets postgraduate rules.",
        slug: "study-in-china-without-ielts"
      },
      {
        category: "Applications",
        title: "China University Application Documents: Nigeria & Africa Checklist",
        description: "Organize verified degree transcripts, references, and police checks.",
        slug: "china-university-application-documents"
      }
    ]
  },
  {
    id: "mbbs-in-china-for-nigerian-students",
    numericId: "14",
    title: "MBBS in China for Nigerian Students: Clinical & MDCN Guide",
    pageTitle: "MBBS in China for Nigerian Students: MDCN & Entry Guide | Weltudy",
    searchDescription: "Evaluate MOE-listed English-medium Clinical Medicine (MBBS) universities in China, clinical training, and MDCN/WDOMS verification steps.",
    category: "Medicine",
    badge: "Student Journal / Medicine",
    readTime: "3 min read",
    reviewedDate: "12 October 2026",
    image: "/blogImage/08-mbbs-in-china-for-nigerian-students.jpg",
    excerpt: "Verify MOE-approved English MBBS lists, WAEC science credits, clinical Mandarin modules, and MDCN licensing steps before applying.",
    leadParagraph: "Studying English-taught Clinical Medicine (MBBS) in China offers Nigerian science graduates modern teaching hospitals and structured 5+1 year curricula at substantially lower tuition than private domestic or Western options. However, medical education carries strict regulatory oversight—verifying institutional accreditation and MDCN examination requirements is essential before paying any fee.",
    sections: [
      {
        heading: "Verify MOE English-MBBS recognition & WDOMS listing",
        paragraphs: [
          "Focus strictly on Chinese medical universities listed by China's Ministry of Education (MOE) to deliver English-taught MBBS and appearing in the World Directory of Medical Schools (WDOMS). Confirm current Medical and Dental Council of Nigeria (MDCN) guidance regarding foreign medical graduates' licensing assessment rules."
        ]
      },
      {
        heading: "Check WAEC/NECO science credits & age rules",
        paragraphs: [
          "Medical schools scrutinize grades in Biology, Chemistry, Physics, Mathematics, and English closely—expect competitive credits or A-Level/IJMB passes rather than borderline marks. Confirm minimum age rules (typically 18+ or guardian support if turning 18 shortly after enrolment)."
        ]
      },
      {
        heading: "Factor clinical year Mandarin & 6-year total costs",
        paragraphs: [
          "Although core medical lectures run in English, students interact with patients in affiliated Chinese hospitals during final-year clinical rotations—meaning passing HSK Level 4/5 before internship is normally mandatory. Budget all six years (including internship housing and return flights) in RMB and Naira from day one."
        ]
      }
    ],
    relatedGuides: [
      {
        category: "Eligibility",
        title: "Study in China After WAEC & NECO: Eligibility for Nigerian Students",
        description: "Verify science subject credits and CSCA requirements before applying.",
        slug: "study-in-china-after-waec-and-neco"
      },
      {
        category: "Costs",
        title: "Cost of Studying in China from Nigeria: Build a Complete RMB & NGN Budget",
        description: "Estimate annual MBBS tuition ranges alongside campus hostel and food budgets.",
        slug: "study-in-china-cost-from-nigeria"
      },
      {
        category: "Scholarships",
        title: "Full Scholarship or Tuition Waiver? Reading a China Offer Properly",
        description: "Check whether merit tuition discounts apply to English-medium MBBS seats.",
        slug: "full-scholarship-or-tuition-waiver"
      }
    ]
  },
  {
    id: "study-in-china-after-waec-and-neco",
    numericId: "15",
    title: "Study in China After WAEC & NECO: Eligibility for Nigerian Students",
    pageTitle: "Study in China After WAEC & NECO for Nigerians | Weltudy",
    searchDescription: "How Nigerian WAEC, NECO, NABTEB, JAMB, and A-Level results map to Chinese Bachelor admissions, CSCA tests, and MOI proof.",
    category: "Eligibility",
    badge: "Student Journal / Eligibility",
    readTime: "3 min read",
    reviewedDate: "12 October 2026",
    image: "/blogImage/02-study-in-china-after-waec-and-neco.jpg",
    excerpt: "Map your WAEC/NECO subject grades, IJMB/A-Level points, MOI letters, and CSCA readiness directly to Chinese university criteria.",
    leadParagraph: "Nigerian secondary school leavers hold strong international recognition across Chinese universities using WAEC WASSCE, NECO SSCE, NABTEB, or Cambridge A-Levels—often without needing JAMB UTME cutoff delays. Because Chinese institutions set independent faculty entry standards rather than a single national score, matching your exact subject grades to the right portals makes all the difference.",
    sections: [
      {
        heading: "How WAEC, NECO & A-Levels are evaluated",
        paragraphs: [
          "Chinese admissions officers inspect individual credit grades (A1–C6) across English, Mathematics, and major-relevant subjects (Physics/Chemistry for Engineering; Biology/Chemistry/Physics for MBBS; Mathematics/Economics/Accounting for Business). Using an official original WAEC/NECO certificate or verifiable digital statement strengthens screening speed—and where combining two sittings is questioned, check each university's policy."
        ]
      },
      {
        heading: "Separate MOI English evidence from CSCA testing",
        paragraphs: [
          "Most English-medium Bachelor tracks accept an authenticated Medium of Instruction certificate from your secondary school plus WAEC English credit (C4–A1). Independently, confirm whether your target faculty requires CSCA subject scores (Mathematics + Physics or Chemistry) prior to final acceptance."
        ]
      },
      {
        heading: "When direct Bachelor fits vs a preparatory bridge",
        paragraphs: [
          "Candidates with clean five-plus science or commercial credits and passport validity at least 18 years old can pursue direct September Bachelor admission immediately. Applicants planning Chinese-taught degrees or strengthening technical maths often pair March Mandarin study before transitioning into September degrees."
        ]
      }
    ],
    relatedGuides: [
      {
        category: "Programs",
        title: "English-Taught Programs in China: Checking Degree Quality",
        description: "Verify international degree catalogues before submitting.",
        slug: "english-taught-programs-in-china"
      },
      {
        category: "CSCA",
        title: "CSCA for Nigerian & African Students: What to Check Before Testing",
        description: "Confirm required subject papers and Beijing-to-WAT timing.",
        slug: "csca-for-nigerian-and-african-students"
      },
      {
        category: "Foundation",
        title: "Chinese Language Course or Foundation in China: Picking Your Track",
        description: "Compare language immersion vs academic bridge years carefully.",
        slug: "chinese-language-course-or-foundation"
      }
    ]
  },
  {
    id: "study-in-china-cost-from-nigeria",
    numericId: "16",
    title: "Cost of Studying in China from Nigeria: Build a Complete RMB & NGN Budget",
    pageTitle: "Cost of Studying in China from Nigeria (RMB & NGN) | Weltudy",
    searchDescription: "Calculate realistic tuition, campus hostel fees, living allowances, insurance, and Lagos/Abuja flight costs in RMB and Nigerian Naira.",
    category: "Costs",
    badge: "Student Journal / Costs",
    readTime: "3 min read",
    reviewedDate: "12 October 2026",
    image: "/blogImage/12-study-in-china-cost-from-nigeria.jpg",
    excerpt: "Price Chinese university tuition, dormitories, meals, insurance, and flights accurately in both RMB and Nigerian Naira (NGN).",
    leadParagraph: "A sound China study plan begins by pricing every commitment in Chinese Renminbi (RMB / CNY) first, then converting cleanly into Nigerian Naira (NGN) at realistic bank and transfer rates—rather than judging affordability from tuition alone. Even with partial scholarships, campus accommodation, health insurance, visa stamping, and flights add meaningful first-year outlays.",
    sections: [
      {
        heading: "Model your four core RMB cost buckets",
        paragraphs: [
          "Typical self-funded Bachelor engineering or business tuition runs RMB 16,000–30,000/year (higher RMB 30,000–52,000/year for English MBBS). On-campus international student dorms range around RMB 3,000–8,000/year, comprehensive annual medical insurance is ~RMB 800/year, and comfortable monthly student food + local transit costs RMB 1,200–2,000/month depending on city tier."
        ]
      },
      {
        heading: "Include one-time Nigeria departure & China arrival fees",
        paragraphs: [
          "Factor in international passport issuance/renewal, hospital physical exam fees, notarisation/authentication, Abuja or Lagos X1 visa stamping fees, return/one-way airfare from Nigeria to China, dorm deposits, and first-month Residence Permit processing (RMB 400–800) upon landing."
        ]
      },
      {
        heading: "Worked RMB + indicative Naira planning example",
        paragraphs: [
          "Consider an example Bachelor seat: RMB 20,000 tuition + RMB 4,000 campus dorm + RMB 1,500 × 10 months living (RMB 15,000) + RMB 3,500 insurance/permit/setup = RMB 42,500/year excluding international flights. At an indicative planning benchmark of 1 RMB ≈ ₦215 NGN, that represents roughly ₦9,137,500—or around ₦4,837,500 if a verified 100% tuition waiver cancels the RMB 20,000 tuition charge. Confirm prevailing payment-day bank/FX rates before remitting."
        ]
      }
    ],
    relatedGuides: [
      {
        category: "Scholarships",
        title: "Full Scholarship or Tuition Waiver? Reading a China Offer Properly",
        description: "See exactly which costs remain when a tuition waiver applies.",
        slug: "full-scholarship-or-tuition-waiver"
      },
      {
        category: "Getting Started",
        title: "Study in China from Nigeria: Your Complete Admissions Roadmap",
        description: "Combine budget reality with intake selection and document steps.",
        slug: "study-in-china-from-nigeria-roadmap"
      },
      {
        category: "Visa and Arrival",
        title: "China Student Visa from Nigeria: X1/X2 Rules & Abuja/Lagos Prep",
        description: "Organize visa fees, travel bookings, and initial arrival RMB cleanly.",
        slug: "china-student-visa-from-nigeria"
      }
    ]
  },
  {
    id: "study-in-china-from-nigeria-roadmap",
    numericId: "17",
    title: "Study in China from Nigeria: Your Complete Admissions Roadmap",
    pageTitle: "Study in China from Nigeria: Admissions Roadmap | Weltudy",
    searchDescription: "Step-by-step admissions timeline for Nigerian and African students: qualification checks, university shortlisting, scholarships, CSCA, and X1 visa.",
    category: "Getting Started",
    badge: "Student Journal / Getting Started",
    readTime: "3 min read",
    reviewedDate: "12 October 2026",
    image: "/blogImage/01-study-in-china-from-nigeria-roadmap.jpg",
    excerpt: "Follow a clear six-stage roadmap from Nigerian secondary or university grades through university acceptance and X1 visa clearance.",
    leadParagraph: "Studying in China from Nigeria—or anywhere across Anglophone and Francophone Africa—succeeds fastest when treated as a structured four-step project: academic qualification mapping, realistic city and major selection, complete source documentation, and disciplined visa timing. Start five to six months ahead of your desired September or March start date.",
    sections: [
      {
        heading: "Stage 1: Audit grades, passport validity & family budget",
        paragraphs: [
          "Gather your WAEC/NECO/A-Levels/Baccalauréat or Bachelor transcript, ensure your international passport has at least 18 months left before expiry, and agree on an annual Naira/RMB budget ceiling with your family sponsor before filtering universities."
        ]
      },
      {
        heading: "Stage 2: Shortlist 3–5 matching universities & scholarship tiers",
        paragraphs: [
          "Focus on three to five accredited Chinese institutions matching your field and fee bracket—mixing competitive scholarship seats (CSC or provincial waivers) with realistic self-funded backup options so a delayed award never derails your academic year."
        ]
      },
      {
        heading: "Stage 3: Complete notarisation, medicals & CSCA requirements",
        paragraphs: [
          "Scan full-colour academic transcripts, obtain stamped MOI certificates where accepted, complete Foreigner Physical Examination forms and Police Character Certificates accurately, and sit any required CSCA exams in converted West Africa Time (WAT)."
        ]
      },
      {
        heading: "Stage 4: Admission letter, JW202, Abuja/Lagos X1 visa & landing",
        paragraphs: [
          "Track official university portal updates, verify Admission Notice and JW202 spelling before visa dispatch, complete your embassy/consulate X1 submission in Abuja or Lagos, attend pre-departure orientation with Weltudy, and settle smoothly into your campus dormitory."
        ]
      }
    ],
    relatedGuides: [
      {
        category: "Eligibility",
        title: "Study in China After WAEC & NECO: Eligibility for Nigerian Students",
        description: "Verify how Nigerian grades align with bachelor admission criteria.",
        slug: "study-in-china-after-waec-and-neco"
      },
      {
        category: "Costs",
        title: "Cost of Studying in China from Nigeria: Build a Complete RMB & NGN Budget",
        description: "Calculate tuition, housing, and flights accurately in RMB & Naira.",
        slug: "study-in-china-cost-from-nigeria"
      },
      {
        category: "Applications",
        title: "China University Application Documents: Nigeria & Africa Checklist",
        description: "Prepare clean transcripts, notarizations, and portal files without errors.",
        slug: "china-university-application-documents"
      }
    ]
  },
  {
    id: "universities-in-guangzhou",
    numericId: "18",
    title: "Universities in Guangzhou: Planning Guide for African & Nigerian Students",
    pageTitle: "Universities in Guangzhou for African Students | Weltudy",
    searchDescription: "Why Nigerian, West African, and Francophone students target Guangzhou universities: top campuses, trade proximity, halal/African dining, and costs.",
    category: "University Choice",
    badge: "Student Journal / University Choice",
    readTime: "3 min read",
    reviewedDate: "12 October 2026",
    image: "/blogImage/11-universities-in-guangzhou.jpg",
    excerpt: "Evaluate Guangzhou’s leading engineering, medical, and business universities alongside daily campus costs and international student life.",
    leadParagraph: "Guangzhou—capital of Guangdong Province in southern China—holds deep familiarity for Nigerian and African families due to international trade ties, direct aviation connections, warm climate, and strong engineering, medicine, foreign trade, and business faculties such as Sun Yat-sen University, South China University of Technology, Jinan University, and Southern Medical University.",
    sections: [
      {
        heading: "Separate research giants from applied trade universities",
        paragraphs: [
          "Guangzhou hosts elite Double First-Class institutions alongside applied technology and business-focused colleges. Review whether a programme runs on Guangzhou Higher Education Mega Center (Pazhou/Xiaoguwei Island), older city-centre campuses, or satellite campuses in neighbouring Guangdong districts."
        ]
      },
      {
        heading: "Familiar community, African groceries & humid climate",
        paragraphs: [
          "Many Nigerian, Ghanaian, and Francophone African students find Guangzhou easy to adapt to quickly thanks to abundant halal restaurants, international and African food suppliers, English signage across metro lines, and milder sub-tropical temperatures compared with northern China."
        ]
      },
      {
        heading: "Confirm exact intake medium and dormitory pricing",
        paragraphs: [
          "Because international dorm demand in Guangzhou can be brisk, check room reservation rules and annual RMB fees early—some institutions charge higher living costs in central Guangzhou than inland cities. Ask Weltudy to compare Guangzhou options against peer universities in Nanjing, Wuhan, or Jinan."
        ]
      }
    ],
    relatedGuides: [
      {
        category: "University Choice",
        title: "How to Choose a City in China for Your Studies",
        description: "Weigh campus cost, weather, community, and major quality objectively.",
        slug: "how-to-choose-a-city-in-china"
      },
      {
        category: "Programs",
        title: "English-Taught Programs in China: Checking Degree Quality",
        description: "Inspect teaching language tables and faculty curricula cleanly.",
        slug: "english-taught-programs-in-china"
      },
      {
        category: "Foundation",
        title: "Chinese Language Course or Foundation in China: Picking Your Track",
        description: "Compare language courses and bridge foundations for southern China.",
        slug: "chinese-language-course-or-foundation"
      }
    ]
  }
];

export function getGuideByIdOrSlug(identifier: string): StudentGuide | undefined {
  return studentGuides.find(
    (g) => g.id === identifier || g.numericId === identifier
  );
}
