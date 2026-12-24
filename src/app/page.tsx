import React from "react";
import type { Metadata } from "next";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import About from "@/components/About";
import Services from "@/components/Services";
import Pricing from "@/components/Pricing";
import Workflow from "@/components/Workflow";
import Contact from "@/components/Contact";
import RelatedArticles from "@/components/RelatedArticles";
import { getArticleLinks } from "@/lib/articles";

export const revalidate = 3600;

const FEATURED_ARTICLES = [
  "payroll-deductions-2570",
  "change-accounting-firm",
  "after-company-registration",
];

export const metadata: Metadata = {
  title: "รับทำบัญชี จดทะเบียนบริษัท ยื่นภาษี ศรีนครินทร์ | KPR ACCOUNTING",
  description:
    "สำนักงานบัญชีโดยผู้สอบบัญชีรับอนุญาต (CPA) รับทำบัญชี ยื่นภาษี ตรวจสอบบัญชี จดบริษัทครบวงจร ใกล้สวนหลวง-ศรีนครินทร์ ทำบัญชีเริ่มต้น 3,000 บาท/เดือน ปรึกษาฟรี",
  alternates: { canonical: "/" },
  openGraph: {
    title: "รับทำบัญชี จดทะเบียนบริษัท ยื่นภาษี ศรีนครินทร์ | KPR ACCOUNTING",
    description:
      "สำนักงานบัญชีโดยผู้สอบบัญชีรับอนุญาต (CPA) รับทำบัญชี ยื่นภาษี ตรวจสอบบัญชี จดบริษัทครบวงจร ใกล้สวนหลวง-ศรีนครินทร์ ทำบัญชีเริ่มต้น 3,000 บาท/เดือน ปรึกษาฟรี",
    url: "https://kpraccount.com/",
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <About />
      <Services />
      <Pricing />
      <Workflow />
      <RelatedArticles articles={getArticleLinks(FEATURED_ARTICLES)} />
      <Contact />
    </>
  );
}
