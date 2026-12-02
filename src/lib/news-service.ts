import { dbList, isDatabaseConfigured } from "@/lib/apps-script";
import { dummyNewsArticles, type NewsArticle } from "@/data/news";
import type { NewsRecord } from "@/lib/types";

function formatIndonesianDate(isoOrText: string): string {
  if (!isoOrText) return "";
  const parsed = new Date(isoOrText);
  if (Number.isNaN(parsed.getTime())) {
    return isoOrText;
  }
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(parsed);
}

function recordToArticle(record: NewsRecord): NewsArticle {
  const paragraphs = String(record.content || "")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return {
    id: String(record.id),
    slug: String(record.slug),
    category: String(record.category || "Wawasan"),
    publishedAt: formatIndonesianDate(String(record.created_at || "")),
    title: String(record.title),
    excerpt: String(record.excerpt || ""),
    content: paragraphs.length > 0 ? paragraphs : [String(record.excerpt || "")],
    thumbnailPath: String(record.thumbnail_path || "/images/news-cloud.svg"),
    thumbnailAlt: String(record.title),
    author: "Tim Editorial Belways",
    status: String(record.status).toLowerCase() === "published" ? "published" : "draft",
  };
}

export async function getPublishedNews(): Promise<NewsArticle[]> {
  if (!isDatabaseConfigured()) {
    return dummyNewsArticles.filter((item) => item.status === "published");
  }

  try {
    const rows = await dbList<NewsRecord>("News");
    const published = rows
      .filter((r) => String(r.status).toLowerCase() === "published")
      .sort((a, b) =>
        String(b.created_at || "").localeCompare(String(a.created_at || ""))
      )
      .map(recordToArticle);

    return published;
  } catch {
    return dummyNewsArticles.filter((item) => item.status === "published");
  }
}

export async function getPublishedNewsBySlug(
  slug: string
): Promise<NewsArticle | null> {
  const list = await getPublishedNews();
  return list.find((item) => item.slug === slug) ?? null;
}
