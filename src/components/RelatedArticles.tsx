"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { ArticleLink } from "@/lib/articles";

export default function RelatedArticles({ articles }: { articles: ArticleLink[] }) {
  const { t } = useLanguage();
  if (articles.length === 0) return null;

  return (
    <section className="py-20 bg-white border-t border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0D2240]">
            {t.articles.heading}
          </h2>
          <Link
            href="/articles"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#0D2240] hover:text-[#94670A] transition-colors"
          >
            {t.articles.viewAll} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <ul className="grid gap-5 md:grid-cols-3">
          {articles.map((article) => (
            <li key={article.slug} className="flex">
              <Link
                href={`/articles/${article.slug}`}
                className="executive-card block w-full rounded-2xl p-6"
              >
                <div className="text-sm font-bold text-[#94670A] mb-2">{article.category}</div>
                <h3 className="text-lg font-bold leading-snug mb-2">{article.title}</h3>
                <p className="text-sm text-[#334155] leading-relaxed">{article.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
