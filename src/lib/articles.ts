import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export interface Article {
  slug: string;
  title: string;
  description: string;
  category: string;
  /** YYYY-MM-DD, Bangkok time. The article stays hidden until this day. */
  publishDate: string;
  /** YYYY-MM-DD. Falls back to publishDate. */
  updatedDate: string;
  related: string[];
  body: string;
}

export type ArticleLink = Pick<Article, "slug" | "title" | "description" | "category">;

const ARTICLES_DIR = path.join(process.cwd(), "content", "articles");
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function readArticle(fileName: string): Article {
  const slug = fileName.replace(/\.md$/, "");
  const { data, content } = matter(
    fs.readFileSync(path.join(ARTICLES_DIR, fileName), "utf8")
  );

  for (const key of ["title", "description", "category", "publishDate"]) {
    if (typeof data[key] !== "string" || !data[key]) {
      throw new Error(`content/articles/${fileName}: "${key}" must be quoted text`);
    }
  }
  const updatedDate = data.updatedDate ?? data.publishDate;
  if (!DATE_PATTERN.test(data.publishDate) || !DATE_PATTERN.test(updatedDate)) {
    throw new Error(`content/articles/${fileName}: dates must be "YYYY-MM-DD"`);
  }

  return {
    slug,
    title: data.title,
    description: data.description,
    category: data.category,
    publishDate: data.publishDate,
    updatedDate,
    related: data.related ?? [],
    body: content,
  };
}

/** Midnight in Bangkok, as ISO 8601. */
export function toBangkokIso(date: string): string {
  return `${date}T00:00:00+07:00`;
}

export function formatThaiDate(date: string): string {
  return new Date(toBangkokIso(date)).toLocaleDateString("th-TH", {
    dateStyle: "long",
    timeZone: "Asia/Bangkok",
  });
}

/** Articles whose publish date has arrived, newest first. */
export function getPublishedArticles(): Article[] {
  return fs
    .readdirSync(ARTICLES_DIR)
    .filter((fileName) => fileName.endsWith(".md"))
    .map(readArticle)
    .filter((a) => new Date(toBangkokIso(a.publishDate)).getTime() <= Date.now())
    .sort(
      (a, b) =>
        b.publishDate.localeCompare(a.publishDate) || a.slug.localeCompare(b.slug)
    );
}

/** Published articles among the given slugs, in the given order. */
export function getArticleLinks(slugs: string[]): ArticleLink[] {
  const published = getPublishedArticles();
  return slugs.flatMap((slug) => {
    const article = published.find((a) => a.slug === slug);
    if (!article) return [];
    const { title, description, category } = article;
    return [{ slug, title, description, category }];
  });
}
