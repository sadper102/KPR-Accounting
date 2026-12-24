import React from "react";
import type { Metadata } from "next";
import ServicesPageContent from "@/components/pages/ServicesPageContent";
import { getArticleLinks, type ArticleLink } from "@/lib/articles";

export const revalidate = 3600;

const ARTICLES_BY_SERVICE: Record<string, string[]> = {
  accounting: ["change-accounting-firm", "financial-statement-deadline-2570"],
  taxation: ["withholding-tax-50-tawi", "vat-registration-1-8-million"],
  registration: ["sole-proprietor-vs-company", "after-company-registration"],
  audit: ["dormant-company-financial-statement"],
  payroll: ["payroll-deductions-2570"],
};

export const metadata: Metadata = {
  title: "บริการของเรา | รับทำบัญชี วางแผนภาษี จดทะเบียน ตรวจสอบบัญชี",
  description:
    "บริการด้านบัญชี ภาษีอากร ตรวจสอบบัญชี จดทะเบียนบริษัทครบวงจร โดยผู้สอบบัญชีรับอนุญาต (CPA) บริษัท เคพีอาร์ แอคเคาน์ติ้ง จำกัด",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  const articles: Record<string, ArticleLink[]> = {};
  for (const [service, slugs] of Object.entries(ARTICLES_BY_SERVICE)) {
    articles[service] = getArticleLinks(slugs);
  }

  return <ServicesPageContent articles={articles} />;
}
