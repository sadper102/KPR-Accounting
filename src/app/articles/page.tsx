import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import CTASection from "@/components/CTASection";
import { formatThaiDate, getPublishedArticles } from "@/lib/articles";

// Re-checks publish dates every hour, so scheduled articles appear without a deploy.
export const revalidate = 3600;

const title = "บทความบัญชีและภาษีสำหรับเจ้าของธุรกิจ";
const description =
  "ความรู้เรื่องบัญชี ภาษี เงินเดือน และการจดทะเบียนบริษัท สำหรับเจ้าของกิจการ SME พร้อมตัวอย่างตัวเลขและแหล่งอ้างอิง จาก KPR ACCOUNTING";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/articles" },
};

export default function ArticlesPage() {
  const articles = getPublishedArticles();

  return (
    <div className="bg-[#F8FAFC]">
      <PageHeader
        badge="บทความ"
        title="บทความบัญชีและภาษี"
        titleHighlight="สำหรับเจ้าของธุรกิจ"
        description="เรื่องบัญชี ภาษี เงินเดือน และการจดทะเบียนที่เจ้าของกิจการต้องรู้ พร้อมตัวอย่างตัวเลขและแหล่งอ้างอิง"
        breadcrumbs={[{ label: "บทความ" }]}
      />

      <section className="py-12 sm:py-16">
        <ul className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          {articles.map((article) => (
            <li key={article.slug}>
              <Link
                href={`/articles/${article.slug}`}
                className="executive-card block rounded-2xl p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#475569] mb-2">
                  <span className="font-bold text-[#94670A]">{article.category}</span>
                  <time dateTime={article.publishDate}>
                    {formatThaiDate(article.publishDate)}
                  </time>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold leading-snug mb-2">
                  {article.title}
                </h2>
                <p className="text-[#334155] leading-relaxed">{article.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <CTASection />
    </div>
  );
}
