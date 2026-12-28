import type { MetadataRoute } from "next";
import { getPublishedArticles } from "@/lib/articles";
import { SITE_CONFIG } from "@/lib/constants";

export const revalidate = 3600;

const PAGES = ["/", "/services", "/pricing", "/about", "/contact", "/workflow", "/articles", "/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...PAGES.map((page) => ({ url: `${SITE_CONFIG.url}${page}` })),
    ...getPublishedArticles().map((article) => ({
      url: `${SITE_CONFIG.url}/articles/${article.slug}`,
      lastModified: article.updatedDate,
    })),
  ];
}
