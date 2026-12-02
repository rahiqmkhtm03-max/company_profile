import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, UserCheck } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { siteConfig } from "@/config/site";
import { getPublishedNewsBySlug } from "@/lib/news-service";

export const dynamic = "force-dynamic";

interface NewsDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: NewsDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getPublishedNewsBySlug(slug);

  if (!article) {
    return {
      title: `Artikel Tidak Ditemukan | ${siteConfig.companyName}`,
    };
  }

  return {
    title: `${article.title} | ${siteConfig.companyName}`,
    description: article.excerpt,
  };
}

export default async function NewsDetailPage({ params }: NewsDetailPageProps) {
  const { slug } = await params;
  const article = await getPublishedNewsBySlug(slug);

  if (!article) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Navbar />
      <main id="main-content" className="w-full flex-1 pt-16 lg:pt-20">
        <article className="py-12 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <Link
              href="/berita"
              className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-container"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Semua Berita</span>
            </Link>

            <header className="space-y-4">
              <span className="inline-block rounded-full bg-secondary-fixed/70 px-3 py-1 text-xs font-semibold text-on-secondary-fixed">
                {article.category}
              </span>

              <h1 className="font-display text-3xl leading-[1.2] font-bold tracking-[-0.02em] text-on-background sm:text-[40px]">
                {article.title}
              </h1>

              <div className="flex flex-wrap items-center gap-5 pt-1 text-sm text-on-surface-variant">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span>{article.publishedAt}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <UserCheck className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span>{article.author}</span>
                </span>
              </div>
            </header>

            <div className="my-8 overflow-hidden rounded-xl border border-border-hairline bg-surface-container shadow-sm">
              <img
                src={article.thumbnailPath}
                alt={article.thumbnailAlt}
                width={1200}
                height={675}
                className="h-auto w-full object-cover"
              />
            </div>

            <div className="space-y-5 text-base leading-8 text-on-surface-variant sm:text-lg">
              <p className="font-medium text-on-background">{article.excerpt}</p>
              {article.content.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-12 rounded-xl border border-border-hairline bg-surface-subtle p-6 sm:p-8">
              <h2 className="font-display text-xl font-semibold text-on-background">
                Butuh konsultasi seputar topik ini?
              </h2>
              <p className="mt-2 text-[15px] leading-6 text-on-surface-variant">
                Tim konsultan {siteConfig.companyName} siap mendiskusikan
                arsitektur dan kebutuhan implementasi di perusahaan Anda.
              </p>
              <Link
                href="/#kontak"
                className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded bg-primary-container px-6 py-2.5 text-sm font-semibold text-on-primary transition-colors hover:bg-primary"
              >
                Jadwalkan Konsultasi
              </Link>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
