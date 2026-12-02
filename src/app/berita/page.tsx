import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Calendar } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { siteConfig } from "@/config/site";
import { getPublishedNews } from "@/lib/news-service";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: `Berita & Wawasan | ${siteConfig.companyName}`,
  description: siteConfig.news.subtitle,
};

export default async function NewsListPage() {
  const articles = await getPublishedNews();

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Navbar />
      <main id="main-content" className="w-full flex-1 pt-16 lg:pt-20">
        <section className="border-b border-border-hairline bg-surface-subtle py-14 sm:py-20">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <Link
              href="/#berita"
              className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-container"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Kembali ke Beranda</span>
            </Link>

            <div className="max-w-3xl space-y-3">
              <span className="inline-block rounded-full bg-secondary-fixed/60 px-3 py-1 text-xs font-semibold tracking-wider text-on-secondary-fixed uppercase">
                {siteConfig.news.badge}
              </span>
              <h1 className="font-display text-3xl font-bold tracking-[-0.02em] text-on-background sm:text-[40px]">
                {siteConfig.news.title}
              </h1>
              <p className="text-base leading-7 text-on-surface-variant sm:text-lg">
                {siteConfig.news.subtitle}
              </p>
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            {articles.length === 0 ? (
              <div className="rounded-xl border border-border-hairline bg-surface-card p-10 text-center">
                <p className="text-[15px] text-on-surface-variant">
                  Belum ada berita yang dipublikasikan saat ini.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {articles.map((article) => (
                  <article
                    key={article.id}
                    className="group flex flex-col overflow-hidden rounded-xl border border-border-hairline bg-surface-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="relative h-52 w-full overflow-hidden bg-surface-container">
                      <img
                        src={article.thumbnailPath}
                        alt={article.thumbnailAlt}
                        width={1200}
                        height={675}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-4 left-4 rounded bg-surface-card/95 px-3 py-1 text-xs font-semibold text-primary shadow-sm">
                        {article.category}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between space-y-4 p-6">
                      <div className="space-y-2.5">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-on-surface-variant">
                          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{article.publishedAt}</span>
                        </div>
                        <h2 className="font-display text-lg leading-6 font-semibold text-on-background transition-colors group-hover:text-primary">
                          <Link href={`/berita/${article.slug}`}>
                            {article.title}
                          </Link>
                        </h2>
                        <p className="text-[13px] leading-5 text-on-surface-variant">
                          {article.excerpt}
                        </p>
                      </div>

                      <div className="pt-2">
                        <Link
                          href={`/berita/${article.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
                        >
                          <span>Baca Selengkapnya</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
