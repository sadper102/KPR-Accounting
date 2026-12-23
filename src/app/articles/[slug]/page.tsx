import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";
import ArticleBody from "@/components/ArticleBody";
import { formatThaiDate, getPublishedArticles, toBangkokIso } from "@/lib/articles";
import { SITE_CONFIG } from "@/lib/constants";

// Re-checks publish dates every hour, so scheduled articles appear without a deploy.
export const revalidate = 3600;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getPublishedArticles().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getPublishedArticles().find((a) => a.slug === slug);
  if (!article) return {};

  const { title, description } = article;
  const url = `/articles/${slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title,
      description,
      url,
      siteName: SITE_CONFIG.name,
      locale: "th_TH",
      publishedTime: toBangkokIso(article.publishDate),
      modifiedTime: toBangkokIso(article.updatedDate),
      images: ["/images/hero.png"],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/images/hero.png"],
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const articles = getPublishedArticles();
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();

  const related = article.related.flatMap((s) => articles.filter((a) => a.slug === s));
  const url = `${SITE_CONFIG.url}/articles/${slug}`;
  const organization = {
    "@type": "Organization",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    logo: { "@type": "ImageObject", url: `${SITE_CONFIG.url}/images/logo.png` },
  };
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: article.title,
      description: article.description,
      image: `${SITE_CONFIG.url}/images/hero.png`,
      datePublished: toBangkokIso(article.publishDate),
      dateModified: toBangkokIso(article.updatedDate),
      inLanguage: "th",
      mainEntityOfPage: url,
      author: organization,
      publisher: organization,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "หน้าแรก", item: SITE_CONFIG.url },
        { "@type": "ListItem", position: 2, name: "บทความ", item: `${SITE_CONFIG.url}/articles` },
        { "@type": "ListItem", position: 3, name: article.title, item: url },
      ],
    },
  ];

  return (
    <article className="bg-white" lang="th">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <header className="pt-36 sm:pt-40 lg:pt-44 pb-10 sm:pb-14 bg-[#0D2240] text-white border-b-2 border-[#C5A059]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 text-sm text-slate-300">
              <li>
                <Link href="/" className="flex items-center gap-1.5 hover:text-[#C5A059] transition-colors">
                  <Home className="w-3.5 h-3.5" />
                  <span>หน้าแรก</span>
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                <Link href="/articles" className="hover:text-[#C5A059] transition-colors">
                  บทความ
                </Link>
              </li>
            </ol>
          </nav>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-snug sm:leading-snug lg:leading-snug text-balance mb-5">
            {article.title}
          </h1>
          <p className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-slate-300">
            <span className="font-bold text-[#C5A059]">{article.category}</span>
            <time dateTime={article.publishDate}>{formatThaiDate(article.publishDate)}</time>
            <span>โดย {SITE_CONFIG.name}</span>
          </p>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <ArticleBody markdown={article.body} />

        {related.length > 0 && (
          <aside className="mt-12 pt-8 border-t border-[#E2E8F0]">
            <h2 className="text-xl font-bold mb-4">อ่านต่อ</h2>
            <ul className="space-y-3">
              {related.map((a) => (
                <li key={a.slug}>
                  <Link
                    href={`/articles/${a.slug}`}
                    className="font-medium text-[#0D2240] underline decoration-[#C5A059] underline-offset-4 hover:text-[#94670A]"
                  >
                    {a.title}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        )}
      </div>
    </article>
  );
}
