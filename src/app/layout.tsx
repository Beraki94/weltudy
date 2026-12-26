import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import CookieConsent from "@/components/CookieConsent";
import EventPromotionModal from "@/components/layout/EventPromotionModal";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import JsonLd from "@/components/JsonLd";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://weltudy.com"),
  icons: {
    icon: [
      { url: "/images/ilp-study-icon.svg", type: "image/svg+xml" },
      { url: "/images/ilp-study-icon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/images/ilp-study-icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/images/ilp-study-icon.svg",
    apple: [
      { url: "/images/ilp-study-icon-180x180.png", sizes: "180x180", type: "image/png" },
    ],
  },
  title: {
    default: "Study in China from Nigeria 2026-2027 | Weltudy",
    template: "%s | Weltudy",
  },
  description:
    "Official website of weltudy.com. Apply to accredited Chinese universities from Nigeria first — welcoming West African and international applicants too. Expert guidance on CSC Scholarships, English-taught Bachelor's, Master's, MBBS, Harbin language pathways, CSCA prep, and X1/X2 visa filing.",
  keywords: [
    "study in China from Nigeria",
    "China university admission Nigeria 2026",
    "CSC scholarship for Nigerian students",
    "CSCA exam Nigeria WAT",
    "JW202 China student visa Abuja Lagos",
    "MBBS in China for Nigerian students",
    "study in China from West Africa",
    "Weltudy",
    "weltudy.com",
    "Bachelor in China English taught Nigeria",
    "Master in China with scholarship Nigeria",
    "Chinese language program HSK Harbin",
    "China university tuition fees in NGN Naira",
  ],
  authors: [{ name: "Weltudy", url: "https://weltudy.com" }],
  creator: "Weltudy",
  publisher: "Weltudy",
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Study in China from Nigeria & Africa 2026-2027 | Weltudy",
    description:
      "Structured admissions guidance for 130+ Chinese universities, CSC & institutional scholarships, English-taught degrees, MBBS, and student visa processing for Nigerian and African applicants.",
    url: "https://weltudy.com",
    siteName: "Weltudy",
    locale: "en_US",
    alternateLocale: ["en_NG", "fr_FR"],
    type: "website",
    images: [
      {
        url: "/homeImage/weltudy-home-banner.jpg",
        width: 1200,
        height: 630,
        alt: "Weltudy — Study in China Admissions for Nigeria & Africa",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Study in China from Nigeria & Africa 2026-2027 | weltudy.com",
    description:
      "Admissions support for Nigerian and African students studying in China: CSC scholarships, CSCA prep, degree matching, and X1 visa guidance.",
    images: ["/homeImage/weltudy-home-banner.jpg"],
  },
  other: {
    "geo.region": "NG-LA",
    "geo.placename": "Lagos & Abuja, Nigeria",
    "geo.position": "6.5244;3.3792",
    ICBM: "6.5244, 3.3792",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": "https://weltudy.com/#organization",
      "name": "Weltudy",
      "legalName": "Weltudy Admissions Advisory",
      "url": "https://weltudy.com",
      "logo": {
        "@type": "ImageObject",
        "@id": "https://weltudy.com/#logo",
        "url": "https://weltudy.com/images/ilp-logo.png",
        "caption": "Weltudy (weltudy.com) - Study in China Admissions Advisory"
      },
      "image": "https://weltudy.com/images/advert-image/weltudy-2026-2027-admission.jpg",
      "description":
        "Nigeria-first China university admissions advisory (also welcoming West African and broader African applicants) providing university shortlisting, CSC scholarship guidance, CSCA preparation, document checks, and JW202 X-visa support.",
      "telephone": "+23408164922655",
      "email": "info@weltudy.com",
      "areaServed": [
        {
          "@type": "Country",
          "name": "Nigeria"
        },
        {
          "@type": "Continent",
          "name": "Africa"
        }
      ],
      "knowsLanguage": ["English", "French"],
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Lagos & Abuja",
        "addressCountry": "NG"
      },
      "priceRange": "$$",
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday"
          ],
          "opens": "09:00",
          "closes": "18:00"
        }
      ],
      "sameAs": [
        "https://wa.me/8613060850167",
        "https://www.facebook.com/weltudy",
        "https://www.instagram.com/weltudy"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://weltudy.com/#website",
      "url": "https://weltudy.com",
      "name": "Weltudy",
      "description":
        "Study in China from Nigeria & Africa — Chinese University Admissions, Scholarships, and Student Visa Advisory",
      "publisher": {
        "@id": "https://weltudy.com/#organization"
      },
      "potentialAction": {
        "@type": "SearchAction",
        "target": "https://weltudy.com/blogs?q={search_term_string}",
        "query-input": "required name=search_term_string"
      }
    }
  ]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${fraunces.variable} ${plusJakarta.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>
        <JsonLd data={organizationSchema} />
      </head>
      <body className="min-h-screen flex flex-col font-sans bg-bera-cream text-bera-pineDark" suppressHydrationWarning>
        {children}
        <CookieConsent />
        <EventPromotionModal />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
