import type { Metadata } from "next";
import { Playfair_Display, Prompt, Inter } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/constants";
import { LanguageProvider } from "@/context/LanguageContext";
import CookieConsent from "@/components/CookieConsent";
import FloatingContact from "@/components/FloatingContact";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const prompt = Prompt({
  subsets: ["thai", "latin"],
  variable: "--font-prompt",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.name} (${SITE_CONFIG.thaiName}) | ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    "KPR ACCOUNTING",
    "เคพีอาร์ แอคเคาน์ติ้ง",
    "บริษัท เคพีอาร์ แอคเคาน์ติ้ง จำกัด",
    "สำนักงานบัญชี",
    "รับทำบัญชี",
    "วางแผนภาษี",
    "จดทะเบียนบริษัท",
    "ตรวจสอบบัญชี",
    "ที่ปรึกษาภาษี",
    "ยื่นภาษี",
    "ทำบัญชี ศรีนครินทร์",
    "ทำบัญชี สวนหลวง พัฒนาการ กรุงเทพ",
  ],
  authors: [{ name: SITE_CONFIG.name }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  metadataBase: new URL(SITE_CONFIG.url),
  openGraph: {
    title: `${SITE_CONFIG.name} | สำนักงานบัญชีและภาษีครบวงจร`,
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    locale: "th_TH",
    type: "website",
    images: [
      {
        url: "/images/hero.png",
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.name} - สำนักงานบัญชีและภาษี`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    images: ["/images/hero.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org/",
    "@type": "AccountingService",
    "name": "KPR ACCOUNTING",
    "alternateName": "บริษัท เคพีอาร์ แอคเคาน์ติ้ง จำกัด",
    "description": "บริการทำบัญชี ยื่นภาษี วางแผนภาษี และจดทะเบียนบริษัท โดยทีมที่มีประสบการณ์บัญชีกว่า 20 ปี",
    "url": "https://kpraccount.com/",
    "logo": "https://kpraccount.com/images/logo.png",
    "image": "https://kpraccount.com/images/hero.png",
    "telephone": "+66-81-915-5644",
    "email": "info@kpraccount.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "735/1 อาคารA ห้องเลขที่ A147-148 ชั้น 1 ถนนศรีนครินทร์ แขวงพัฒนาการ เขตสวนหลวง กรุงเทพมหานคร 10250",
      "addressLocality": "เขตสวนหลวง",
      "addressRegion": "กรุงเทพมหานคร",
      "postalCode": "10250",
      "addressCountry": "TH"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 13.7260743,
      "longitude": 100.6426147
    },
    "hasMap": "https://share.google/gM74JePFpjtn2IG8z",
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "09:00",
      "closes": "18:00"
    },
    "areaServed": "กรุงเทพมหานคร",
    "sameAs": [
      "https://www.facebook.com/kpraccounting",
      "https://lin.ee/wxjYL5X"
    ],
    "priceRange": "$$"
  };

  return (
    <html lang="th" className={`${playfair.variable} ${prompt.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased selection:bg-[#0D2240] selection:text-white bg-[#F8FAFC]">
        <LanguageProvider>
          <FloatingContact />
          <Navbar />
          <main className="min-h-screen overflow-x-clip">
            {children}
          </main>
          <Footer />
          <CookieConsent />
        </LanguageProvider>
      </body>
    </html>
  );
}
